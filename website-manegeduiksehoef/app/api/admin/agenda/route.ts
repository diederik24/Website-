import { NextRequest, NextResponse } from 'next/server'
import { getAdminFromSession } from '@/lib/admin-auth'
import { query } from '@/lib/mysql'
import { getAgendaStatuses, syncFutureAgendaCapacity } from '@/lib/buitenrit-db'

export async function GET() {
  const admin = await getAdminFromSession()
  if (!admin) {
    return NextResponse.json({ error: 'Niet ingelogd.' }, { status: 401 })
  }

  try {
    await syncFutureAgendaCapacity()
    const agenda = await getAgendaStatuses()

    const counts = await query<any[]>(
      `SELECT DATE_FORMAT(rit_datum, '%Y-%m-%d') AS datum, SUM(aantal_personen) AS personen
       FROM buitenrit_aanmeldingen
       WHERE status != 'geannuleerd'
       GROUP BY rit_datum`
    )

    const countMap = Object.fromEntries(counts.map((c) => [c.datum, Number(c.personen)]))

    const enriched = agenda.map((item) => ({
      ...item,
      aangemelde_personen: countMap[item.datum] || 0,
    }))

    return NextResponse.json({ agenda: enriched, counts: countMap })
  } catch (error) {
    console.error('Admin agenda error:', error)
    return NextResponse.json({ error: 'Kon agenda niet laden.' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const admin = await getAdminFromSession()
  if (!admin) {
    return NextResponse.json({ error: 'Niet ingelogd.' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const datum = String(body.datum || '').trim()
    const status = String(body.status || 'open')
    const notitie = body.notitie ? String(body.notitie).trim() : null
    const maxPersonen = Number(body.max_personen || 6)

    if (!/^\d{4}-\d{2}-\d{2}$/.test(datum)) {
      return NextResponse.json({ error: 'Ongeldige datum.' }, { status: 400 })
    }

    if (!['open', 'dicht', 'vol'].includes(status)) {
      return NextResponse.json({ error: 'Ongeldige status.' }, { status: 400 })
    }

    await query(
      `INSERT INTO buitenrit_agenda (datum, status, notitie, max_personen)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         status = VALUES(status),
         notitie = VALUES(notitie),
         max_personen = VALUES(max_personen)`,
      [datum, status, notitie, maxPersonen]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Admin agenda create error:', error)
    return NextResponse.json({ error: 'Opslaan mislukt.' }, { status: 500 })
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
    const notitie = body.notitie !== undefined ? String(body.notitie || '').trim() || null : undefined

    if (!id || !['open', 'dicht', 'vol'].includes(status)) {
      return NextResponse.json({ error: 'Ongeldige gegevens.' }, { status: 400 })
    }

    if (notitie !== undefined) {
      await query('UPDATE buitenrit_agenda SET status = ?, notitie = ? WHERE id = ?', [status, notitie, id])
    } else {
      await query('UPDATE buitenrit_agenda SET status = ? WHERE id = ?', [status, id])
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Admin agenda update error:', error)
    return NextResponse.json({ error: 'Bijwerken mislukt.' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  const admin = await getAdminFromSession()
  if (!admin) {
    return NextResponse.json({ error: 'Niet ingelogd.' }, { status: 401 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const id = Number(searchParams.get('id'))
    if (!id) {
      return NextResponse.json({ error: 'Geen id opgegeven.' }, { status: 400 })
    }

    await query('DELETE FROM buitenrit_agenda WHERE id = ?', [id])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Admin agenda delete error:', error)
    return NextResponse.json({ error: 'Verwijderen mislukt.' }, { status: 500 })
  }
}
