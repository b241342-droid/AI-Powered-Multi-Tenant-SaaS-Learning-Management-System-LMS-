import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Map out the protected paths
const protectedPaths = ['/admin', '/student', '/instructor'];

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  
  // 1. Identify if route falls under protection domains
  const isProtectedPath = protectedPaths.some(p => path.startsWith(p));

  // 2. Extract Token
  // To allow Edge middleware to function, the Token must be tracked inside an HTTP Cookie
  const token = req.cookies.get('token')?.value;

  if (isProtectedPath && !token) {
    // Prevent flicker: Redirect unauthorized sessions to the login component strictly in the Edge lifecycle
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // 3. Multi-Tenant Subdomain Parsing (Optional future improvement):
  // You can read the `req.headers.get("host")` here to inject tenant isolation into the headers as it passes further into server components

  return NextResponse.next();
}

// Specify the paths for the middleware to intercept aggressively
export const config = {
  matcher: ['/admin/:path*', '/student/:path*', '/instructor/:path*'],
};
