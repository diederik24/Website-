import { NextRequest, NextResponse } from 'next/server'
import { getAdminFromSession } from '@/lib/admin-auth'
import { query } from '@/lib/mysql'
import { syncAgendaCapacityForDatum } from '@/lib/buitenrit-db'

export async function GET(request: NextRequest) {
  const admin = await getAdminFromSession()
  if (!admin) {
    return NextResponse.json({ error: 'Niet ingelogd.' }, { status: 401 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const datum = searchParams.get('datum')
    const email = searchParams.get('email')?.trim().toLowerCase()

    let sql = `
      SELECT a.*,
        DATE_FORMAT(a.rit_datum, '%Y-%m-%d') AS rit_datum,
        DATE_FORMAT(a.created_at, '%Y-%m-%d %H:%i') AS created_at
      FROM buitenrit_aanmeldingen a
    `
    const params: any[] = []
    const conditions: string[] = []

    if (datum) {
      conditions.push('a.rit_datum = ?')
      params.push(datum)
    }

    if (email) {
      conditions.push('LOWER(a.email) = ?')
      params.push(email)
    }

    if (conditions.length > 0) {
      sql += ` WHERE ${conditions.join(' AND ')}`
    }

    sql += email && !datum
      ? ' ORDER BY a.rit_datum DESC, a.created_at DESC'
      : ' ORDER BY a.rit_datum DESC, a.created_at DESC'

    const rows = await query<any[]>(sql, params)

    const withRiders = await Promise.all(
      rows.map(async (row) => {
        const riders = await query<any[]>(
          `SELECT id, volgorde, lengte_cm, gewicht_kg
           FROM buitenrit_ruiters
           WHERE aanmelding_id = ?
           ORDER BY volgorde ASC`,
          [row.id]
        )
        return { ...row, riders }
      })
    )

    return NextResponse.json({ aanmeldingen: withRiders })
  } catch (error) {
    console.error('Admin aanmeldingen error:', error)
    return NextResponse.json({ error: 'Kon aanmeldingen niet laden.' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  const admin = await getAdminFromSession()
  if (!admin) {
    return NextResponse.json({ error: 'Niet ingelogd.' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const id = Number(body.id)
    const status = String(body.status || '')

    if (!id || !['nieuw', 'bevestigd', 'geannuleerd'].includes(status)) {
      return NextResponse.json({ error: 'Ongeldige status.' }, { status: 400 })
    }

    const rows = await query<any[]>(
      `SELECT DATE_FORMAT(rit_datum, '%Y-%m-%d') AS rit_datum FROM buitenrit_aanmeldingen WHERE id = ?`,
      [id]
    )

    await query('UPDATE buitenrit_aanmeldingen SET status = ? WHERE id = ?', [status, id])

    const ritDatum = rows[0]?.rit_datum
    if (ritDatum) {
      await syncAgendaCapacityForDatum(String(ritDatum))
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Admin aanmelding update error:', error)
    return NextResponse.json({ error: 'Bijwerken mislukt.' }, { status: 500 })
  }
}
