'use client';

import { AuthSession, AuthUser } from '@/types/auth';

const SESSION_KEY = 'marketplace_session';
const SESSION_EVENT = 'marketplace-session-change';

const cookieOptions = 'path=/; max-age=86400; samesite=lax';

function notifySessionChange() {
  window.dispatchEvent(new Event(SESSION_EVENT));
}

export function subscribeToSessionChanges(callback: () => void) {
  window.addEventListener(SESSION_EVENT, callback);
  window.addEventListener('storage', callback);

  return () => {
    window.removeEventListener(SESSION_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

export function saveSession(session: AuthSession) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  document.cookie = `auth_token=${session.token}; ${cookieOptions}`;
  document.cookie = `auth_role=${session.user.role}; ${cookieOptions}`;
  notifySessionChange();
}

export function getSession(): AuthSession | null {
  const value = getSessionSnapshot();
  if (!value) return null;

  try {
    return JSON.parse(value) as AuthSession;
  } catch {
    clearSession();
    return null;
  }
}

export function getSessionSnapshot() {
  if (typeof window === 'undefined') return null;

  return localStorage.getItem(SESSION_KEY);
}

export function getCurrentUser(): AuthUser | null {
  return getSession()?.user ?? null;
}

export function getAuthToken(): string | null {
  return getSession()?.token ?? null;
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  document.cookie = 'auth_token=; path=/; max-age=0';
  document.cookie = 'auth_role=; path=/; max-age=0';
  notifySessionChange();
}
