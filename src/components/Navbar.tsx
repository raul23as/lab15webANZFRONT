'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { useSyncExternalStore } from 'react';
import { clearSession, getSessionSnapshot, subscribeToSessionChanges } from '@/lib/auth';
import { AuthSession } from '@/types/auth';

export default function Navbar() {
  const router = useRouter();
  const sessionSnapshot = useSyncExternalStore(
    subscribeToSessionChanges,
    getSessionSnapshot,
    () => null,
  );
  const user = useMemo(() => {
    if (!sessionSnapshot) return null;

    try {
      return (JSON.parse(sessionSnapshot) as AuthSession).user;
    } catch {
      return null;
    }
  }, [sessionSnapshot]);

  const handleLogout = () => {
    clearSession();
    router.push('/login');
    router.refresh();
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-xl font-semibold text-gray-900">
            ProductStore
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              Products
            </Link>
            {user?.role === 'ADMIN' && (
              <Link href="/admin" className="text-gray-600 hover:text-gray-900 transition-colors">
                Admin
              </Link>
            )}
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Salir
              </button>
            ) : (
              <Link href="/login" className="text-gray-600 hover:text-gray-900 transition-colors">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
