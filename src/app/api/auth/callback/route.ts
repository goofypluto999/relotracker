import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const body = await request.json()
  const { password } = body

  const validPassword = process.env.RELO_PASSWORD || "changeme"

  if (password !== validPassword) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 })
  }

  const response = NextResponse.json({ success: true })
  response.cookies.set("rt-auth", "authenticated", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 90,
    path: "/",
  })

  return response
}
