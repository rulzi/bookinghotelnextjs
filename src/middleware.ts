import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Protected routes that require authentication
  if (pathname.startsWith('/booking') || 
      pathname.startsWith('/orders') || 
      pathname.startsWith('/reviews/write')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Admin routes
  if (pathname.startsWith('/admin') || pathname.startsWith('/hotel-admin')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/booking/:path*',
    '/orders/:path*', 
    '/reviews/:path*',
    '/admin/:path*',
    '/hotel-admin/:path*',
  ],
};