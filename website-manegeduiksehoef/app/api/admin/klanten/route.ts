import { NextResponse } from 'next/server'
import { getAdminFromSession } from '@/lib/admin-auth'
import { query } from '@/lib/mysql'
import { berekenAanmeldingOmzet } from '@/lib/buitenrit-opties'

export async function GET() {
  const admin = await getAdminFromSession()
  if (!admin) {
    return NextResponse.json({ error: 'Niet ingelogd.' }, { status: 401 })
  }

  try {
    const rows = await query<any[]>(
      `SELECT
         email,
         naam,
         telefoon,
         rit_optie,
         aantal_personen,
         status,
         DATE_FORMAT(rit_datum, '%Y-%m-%d') AS rit_datum,
         DATE_FORMAT(created_at, '%Y-%m-%d %H:%i') AS created_at
       FROM buitenrit_aanmeldingen
       ORDER BY created_at DESC`
    )

    const byEmail = new Map<string, any>()

    for (const row of rows) {
      const email = row.email
      const omzet =
        row.status === 'geannuleerd'
          ? 0
          : berekenAanmeldingOmzet(row.rit_optie, row.aantal_personen)

      if (!byEmail.has(email)) {
        byEmail.set(email, {
          email,
          naam: row.naam,
          telefoon: row.telefoon,
          aantal_aanmeldingen: 0,
          omzet: 0,
          eerste_rit: row.rit_datum,
          laatste_rit: row.rit_datum,
          laatst_aangemeld: row.created_at,
        })
      }

      const klant = byEmail.get(email)
      klant.aantal_aanmeldingen += 1
      klant.omzet += omzet
      if (row.rit_datum < klant.eerste_rit) klant.eerste_rit = row.rit_datum
      if (row.rit_datum > klant.laatste_rit) klant.laatste_rit = row.rit_datum
      if (row.created_at > klant.laatst_aangemeld) {
        klant.laatst_aangemeld = row.created_at
        klant.naam = row.naam
        klant.telefoon = row.telefoon
      }
    }

    const klanten = Array.from(byEmail.values())
      .map((k) => ({ ...k, omzet: Math.round(k.omzet * 100) / 100 }))
      .sort((a, b) => (a.laatst_aangemeld < b.laatst_aangemeld ? 1 : -1))

    const totaleOmzet = Math.round(
      klanten.reduce((sum, k) => sum + Number(k.omzet || 0), 0) * 100
    ) / 100

    return NextResponse.json({ klanten, totaleOmzet })
  } catch (error) {
    console.error('Admin klanten error:', error)
    return NextResponse.json({ error: 'Kon klanten niet laden.' }, { status: 500 })
  }
}
