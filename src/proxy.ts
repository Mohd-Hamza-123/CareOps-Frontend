import { env } from './env'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  
  const token = request.cookies.get('session-token')?.value

  if (!token) {
    return NextResponse.next()
  }

  try {
    const res = await fetch(`${env.BASE_URL}/me`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    const data = await res.json()
    if (data?.success) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  } catch (error) {

    console.error('Proxy fetch error:', error instanceof Error ? error.message : error)
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard"],
}