import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const SESSION_COOKIE = 'manege_admin_session'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isProtectedAdmin =
    pathname === '/admin' ||
    pathname.startsWith('/admin/buitenritten') ||
    pathname.startsWith('/admin/klanten') ||
    pathname.startsWith('/admin/agenda')

  const isLogin = pathname === '/admin/login'

  if (isProtectedAdmin) {
    const token = request.cookies.get(SESSION_COOKIE)?.value
    if (!token) {
      const url = request.nextUrl.clone()
      url.pathname = '/admin/login'
      url.searchParams.set('next', pathname)
      return NextResponse.redirect(url)
    }
  }

  if (isLogin) {
    const token = request.cookies.get(SESSION_COOKIE)?.value
    if (token) {
      const url = request.nextUrl.clone()
      url.pathname = '/admin/buitenritten'
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin',
    '/admin/login',
    '/admin/buitenritten/:path*',
    '/admin/klanten/:path*',
    '/admin/agenda/:path*',
  ],
}
