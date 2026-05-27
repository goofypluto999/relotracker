import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(req: NextRequest) {
  const isLoginPage = req.nextUrl.pathname === "/login"
  const isSetupPage = req.nextUrl.pathname === "/setup"
  const authCookie = req.cookies.get("rt-auth")
  const isAuthenticated = authCookie?.value === "authenticated"

  if (!isAuthenticated && !isLoginPage) {
    const url = req.nextUrl.clone()
    url.pathname = "/login"
    return NextResponse.redirect(url)
  }

  if (isAuthenticated && isLoginPage) {
    const url = req.nextUrl.clone()
    url.pathname = "/"
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
}
