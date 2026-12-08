import { NextRequest, NextResponse } from 'next/server'
import {
  verifyAdminLogin,
  createAdminSession,
  destroyAdminSession,
  getAdminFromSession,
  getSessionCookieName,
} from '@/lib/admin-auth'

export async function GET() {
  const admin = await getAdminFromSession()
  if (!admin) {
    return NextResponse.json({ authenticated: false }, { status: 401 })
  }
  return NextResponse.json({
    authenticated: true,
    user: { id: admin.id, username: admin.username, naam: admin.naam },
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const username = String(body.username || '').trim()
    const password = String(body.password || '')

    if (!username || !password) {
      return NextResponse.json({ error: 'Vul gebruikersnaam en wachtwoord in.' }, { status: 400 })
    }

    const user = await verifyAdminLogin(username, password)
    if (!user) {
      return NextResponse.json({ error: 'Ongeldige inloggegevens.' }, { status: 401 })
    }

    const session = await createAdminSession(user.id)
    const response = NextResponse.json({
      success: true,
      user: { id: user.id, username: user.username, naam: user.naam },
    })

    response.cookies.set(getSessionCookieName(), session.token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      expires: session.expires,
    })

    return response
  } catch (error) {
    console.error('Admin login error:', error)
    return NextResponse.json({ error: 'Inloggen mislukt.' }, { status: 500 })
  }
}

export async function DELETE() {
  const admin = await getAdminFromSession()
  if (admin?.token) {
    await destroyAdminSession(admin.token)
  }

  const response = NextResponse.json({ success: true })
  response.cookies.set(getSessionCookieName(), '', {
    httpOnly: true,
    path: '/',
    expires: new Date(0),
  })
  return response
}
