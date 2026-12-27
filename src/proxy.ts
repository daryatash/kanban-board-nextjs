import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const userId = request.cookies.get('userId')?.value

  if (!userId && (request.nextUrl.pathname.startsWith('/boards') || request.nextUrl.pathname.startsWith('/board'))) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/boards/:path*', '/board/:path*'],
}