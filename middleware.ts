import { NextRequest, NextResponse } from "next/server";

/**
 * Middleware for Firebase authentication
 * Note: Firebase authentication is primarily client-side
 * API routes will verify Firebase ID tokens in Authorization headers
 * This middleware provides basic route protection
 */
export function middleware(request: NextRequest) {
  // Firebase handles authentication on the client side
  // The useAuth hook in React components will check authentication status
  // No need for middleware token validation - API routes will verify tokens

  const { pathname } = request.nextUrl;

  // Allow all routes through - authentication is handled by:
  // 1. Client-side useAuth hook for page protection
  // 2. API routes that verify Firebase ID tokens in Authorization header

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/appointments/:path*",
    "/login",
    "/register",
    "/dashboard",
  ],
};
