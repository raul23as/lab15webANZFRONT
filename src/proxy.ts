import { NextRequest, NextResponse } from 'next/server';

const rolePages = {
  CUSTOMER: ['/', '/products'],
  ADMIN: ['/', '/products', '/admin'],
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('auth_token')?.value;
  const role = request.cookies.get('auth_role')?.value as keyof typeof rolePages | undefined;

  if (pathname === '/login' || pathname === '/register') {
    if (token && role) {
      return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
  }

  if (pathname.startsWith('/admin')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    if (role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  if (token && role && rolePages[role]) {
    const allowed = rolePages[role].some((page) => (
      pathname === page || (page === '/products' && pathname.startsWith('/products/'))
    ));

    if (!allowed) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/products/:path*', '/admin/:path*', '/login', '/register'],
};
