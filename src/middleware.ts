import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const user = request.cookies.get('user')?.value;
  
  const { pathname } = request.nextUrl;

  // Protected routes that require authentication
  const protectedRoutes = ['/booking', '/orders', '/reviews/write'];
  const adminRoutes = ['/admin'];
  const hotelAdminRoutes = ['/hotel-admin'];

  // Check if route is protected
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  const isAdminRoute = adminRoutes.some(route => pathname.startsWith(route));
  const isHotelAdminRoute = hotelAdminRoutes.some(route => pathname.startsWith(route));

  // Redirect to login if accessing protected route without token
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Check admin access
  if (isAdminRoute && (!token || !user)) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (isAdminRoute && user) {
    const userData = JSON.parse(user);
    if (userData.role !== 'super_admin') {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // Check hotel admin access
  if (isHotelAdminRoute && (!token || !user)) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (isHotelAdminRoute && user) {
    const userData = JSON.parse(user);
    if (userData.role !== 'hotel_admin') {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // Redirect authenticated users away from auth pages
  if ((pathname === '/login' || pathname === '/register') && token) {
    return NextResponse.redirect(new URL('/', request.url));
  }
  
  // Allow access to login/register pages when not authenticated
  if ((pathname === '/login' || pathname === '/register') && !token) {
    return NextResponse.next();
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
    '/login',
    '/register',
  ],
};