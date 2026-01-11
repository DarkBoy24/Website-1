import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const { pathname } = request.nextUrl;

  // Public routes that don't require authentication
  const publicRoutes = [
    '/',
    '/login',
    '/register',
    '/forgot-password',
    '/products',
    '/api/auth',
    '/api/products',
    '/api/categories',
    '/api/search',
  ];

  // Check if the current path starts with any public route
  const isPublicRoute = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`) || pathname.startsWith('/api/auth')
  );

  // Admin-only routes
  const adminRoutes = ['/admin'];
  const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route));

  // Seller-only routes
  const sellerRoutes = ['/seller'];
  const isSellerRoute = sellerRoutes.some((route) => pathname.startsWith(route));

  // Protected routes that require authentication
  const protectedRoutes = ['/account', '/cart', '/checkout', '/orders', '/wishlist'];
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));

  // API routes that require authentication
  const protectedApiRoutes = ['/api/cart', '/api/orders', '/api/wishlist', '/api/payments'];
  const isProtectedApiRoute = protectedApiRoutes.some((route) => pathname.startsWith(route));

  // If the route is public, allow access
  if (isPublicRoute && !isAdminRoute && !isSellerRoute) {
    return NextResponse.next();
  }

  // If no token and trying to access protected route
  if (!token) {
    if (isProtectedApiRoute) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (isProtectedRoute || isAdminRoute || isSellerRoute) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Check admin access
  if (isAdminRoute && token?.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Check seller access
  if (isSellerRoute && token?.role !== 'SELLER' && token?.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/seller/register', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public|images|icons).*)',
  ],
};
