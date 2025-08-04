import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // Allow access to auth routes, API routes, debug routes, and home page
  if (
    request.nextUrl.pathname.startsWith("/auth") ||
    request.nextUrl.pathname.startsWith("/api") ||
    request.nextUrl.pathname.startsWith("/debug") ||
    request.nextUrl.pathname === "/"
  ) {
    return NextResponse.next()
  }

  // For all other routes, check if user has session cookie
  const sessionCookie = request.cookies.get("session")

  if (!sessionCookie) {
    return NextResponse.redirect(new URL("/auth/signin", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
