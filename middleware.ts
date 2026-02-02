import { type NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Routes that require profile completion
  const protectedRoutes = [
    "/dashboard",
    "/admin",
    "/dashboard/my-equipment",
    "/dashboard/bookings",
    "/dashboard/profile",
  ]

  // Routes that don't require authentication
  const publicRoutes = ["/", "/login", "/signup", "/onboarding"]

  // Check if the current route is protected
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))

  // If it's a protected route, the auth context will handle the redirect
  // This middleware is a placeholder for future enhancements

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
