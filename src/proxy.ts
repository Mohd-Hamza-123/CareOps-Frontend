import { env } from './env'
import { NextResponse, NextRequest } from 'next/server'


export async function proxy(request: NextRequest) {

  const pathname = request.nextUrl.pathname;
  const token = request.cookies.get('session-token')?.value
  // console.log("token", token)
  // console.log("pathname : ", pathname)

  if (!token) {
    if (pathname === "/") {
      return NextResponse.next()
    }
    return NextResponse.redirect(new URL("/login", request.url))
  }

  try {

    const res = await fetch(`${env.BASE_URL}/users/me`, {
      headers: {
        cookie: `session-token=${token}`
      }
    })
    console.log("response.ok = ", res.ok)

    if (!res.ok) {
      return NextResponse.redirect(new URL('/login', request.url))
    }

    const data = await res.json();

    if (pathname === "/") {
      return NextResponse.redirect(new URL("/workspaces", request.url))
    }

    return NextResponse.next()

  } catch (error) {
    console.error('Proxy fetch error:', error instanceof Error ? error.message : error)
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

export const config = {
  matcher: ["/", "/dashboard", "/workspaces"],
}