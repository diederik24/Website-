import { cookies } from 'next/headers'
import { randomBytes } from 'crypto'
import bcrypt from 'bcryptjs'
import { query } from './mysql'

const SESSION_COOKIE = 'manege_admin_session'
const SESSION_DAYS = 7

export async function verifyAdminLogin(username: string, password: string) {
  const rows = await query<any[]>(
    'SELECT id, username, password_hash, naam FROM admin_users WHERE username = ? LIMIT 1',
    [username]
  )

  if (!rows.length) return null

  const user = rows[0]
  const ok = await bcrypt.compare(password, user.password_hash)
  if (!ok) return null

  return { id: user.id as number, username: user.username as string, naam: user.naam as string }
}

export async function createAdminSession(userId: number) {
  const token = randomBytes(32).toString('hex')
  const expires = new Date()
  expires.setDate(expires.getDate() + SESSION_DAYS)

  await query(
    'INSERT INTO admin_sessions (user_id, token, expires_at) VALUES (?, ?, ?)',
    [userId, token, expires]
  )

  return { token, expires }
}

export async function destroyAdminSession(token: string) {
  await query('DELETE FROM admin_sessions WHERE token = ?', [token])
}

export async function getAdminFromSession() {
  const cookieStore = cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (!token) return null

  const rows = await query<any[]>(
    `SELECT u.id, u.username, u.naam, s.token
     FROM admin_sessions s
     JOIN admin_users u ON u.id = s.user_id
     WHERE s.token = ? AND s.expires_at > NOW()
     LIMIT 1`,
    [token]
  )

  if (!rows.length) return null
  return { id: rows[0].id as number, username: rows[0].username as string, naam: rows[0].naam as string, token }
}

export function getSessionCookieName() {
  return SESSION_COOKIE
}

export async function requireAdmin() {
  const admin = await getAdminFromSession()
  if (!admin) {
    throw new Error('UNAUTHORIZED')
  }
  return admin
}
