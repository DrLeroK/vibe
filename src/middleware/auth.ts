import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtDecode } from 'jwt-decode';

interface TokenPayload {
  userId: string;
  email: string;
  username: string;
  role: 'USER' | 'MODERATOR' | 'ADMIN';
  exp: number;
}

export function middleware(request: NextRequest) {
  const token = request.cookies.get('vibe-token')?.value;

  // Public routes (no auth required)
  const publicRoutes = ['/login', '/register'];
  const isPublicRoute = publicRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  );

  // Auth routes (require auth)
  const authRoutes = ['/user', '/moderator', '/admin'];
  const isAuthRoute = authRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  );

  // If no token and trying to access auth route
  if (!token && isAuthRoute) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If has token and trying to access public route
  if (token && isPublicRoute) {
    try {
      const decoded = jwtDecode<TokenPayload>(token);
      const userRole = decoded.role;

      // Redirect to appropriate dashboard based on role
      const redirectMap = {
        ADMIN: '/admin',
        MODERATOR: '/moderator',
        USER: '/user/feed',
      };

      const redirectPath = redirectMap[userRole] || '/user/feed';
      return NextResponse.redirect(new URL(redirectPath, request.url));
    } catch {
      // Invalid token, clear it and continue to public route
      const response = NextResponse.next();
      response.cookies.delete('vibe-token');
      return response;
    }
  }

  // Role-based access control for protected routes
  if (token && isAuthRoute) {
    try {
      const decoded = jwtDecode<TokenPayload>(token);
      const userRole = decoded.role;

      // Admin routes
      if (request.nextUrl.pathname.startsWith('/admin') && userRole !== 'ADMIN') {
        return NextResponse.redirect(new URL('/user/feed', request.url));
      }

      // Moderator routes
      if (request.nextUrl.pathname.startsWith('/moderator') && !['ADMIN', 'MODERATOR'].includes(userRole)) {
        return NextResponse.redirect(new URL('/user/feed', request.url));
      }

      // User routes - accessible by everyone
      // Check if user is banned (you can add additional logic here)
    } catch {
      // Invalid token, redirect to login
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
