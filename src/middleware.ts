import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Get the pathname of the request (e.g. /, /dashboard, /login)
  const path = request.nextUrl.pathname;
  const searchParams = request.nextUrl.searchParams;

  // Define public paths that don't require authentication
  const isPublicPath = path === '/' || path === '/login' || path === '/signup' || path === '/about' || path === '/features' || path === '/pricing';

  // Get the token from the request (support demo cookie)
  const token = request.cookies.get('supabase-auth-token')?.value || '';
  const demoCookie = request.cookies.get('greenledger_demo')?.value || '';
  const demoQuery = searchParams.get('demo') || '';

  // If the path is public and there's no token, allow access
  if (isPublicPath && !token && !demoCookie && !demoQuery) {
    return NextResponse.next();
  }

  // Only redirect to dashboard if user has a real auth token (not demo)
  if (isPublicPath && token && !demoCookie && !demoQuery) {
    return NextResponse.redirect(new URL('/dashboard', request.nextUrl));
  }

  // If the path is not public and there's no token or demo flag, redirect to login
  if (!isPublicPath && !token && !demoCookie && !demoQuery) {
    return NextResponse.redirect(new URL('/login', request.nextUrl));
  }

  // If the path is admin and user is not admin, redirect to dashboard
  if (path.startsWith('/dashboard/admin') && token) {
    // In a real app, you would check the user's role from the token
    // For now, we'll allow access (you should implement proper role checking)
    return NextResponse.next();
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
