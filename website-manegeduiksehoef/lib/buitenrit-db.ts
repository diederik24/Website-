import { query } from './mysql'
import type { BuitenritSignupData } from './buitenrit-email'

export const MAX_PERSONEN_PER_DAG = 6
export const AUTO_VOL_NOTITIE_PREFIX = '[auto]'

function toMysqlDate(year: number, monthIndex: number, day: number) {
  const m = String(monthIndex + 1).padStart(2, '0')
  const d = String(day).padStart(2, '0')
  return `${year}-${m}-${d}`
}

export async function saveBuitenritAanmelding(formData: BuitenritSignupData) {
  const ritDatum = toMysqlDate(
    formData.selectedDate.year,
    formData.selectedDate.month,
    formData.selectedDate.day
  )

  const result = await query<any>(
    `INSERT INTO buitenrit_aanmeldingen
      (naam, email, telefoon, ervaring, rit_optie, aantal_personen, rit_datum, ervaring_details, opmerkingen, ruiters_json, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'nieuw')`,
    [
      formData.name,
      formData.email,
      formData.phone,
      formData.experience,
      formData.ritOption,
      parseInt(formData.persons, 10),
      ritDatum,
      formData.experienceDetails || null,
      formData.notes || null,
      JSON.stringify(formData.riders),
    ]
  )

  const aanmeldingId = result.insertId as number

  for (let i = 0; i < formData.riders.length; i++) {
    const rider = formData.riders[i]
    await query(
      `INSERT INTO buitenrit_ruiters (aanmelding_id, volgorde, lengte_cm, gewicht_kg)
       VALUES (?, ?, ?, ?)`,
      [aanmeldingId, i + 1, parseFloat(rider.lengte), parseFloat(rider.gewicht)]
    )
  }

  return aanmeldingId
}

export function getTodayDateKey() {
  const today = new Date()
  const y = today.getFullYear()
  const m = String(today.getMonth() + 1).padStart(2, '0')
  const d = String(today.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function isDatumVanafVandaag(datum: string) {
  return datum >= getTodayDateKey()
}

export async function getAangemeldePersonenForDatum(datum: string) {
  const rows = await query<any[]>(
    `SELECT COALESCE(SUM(aantal_personen), 0) AS personen
     FROM buitenrit_aanmeldingen
     WHERE rit_datum = ? AND status != 'geannuleerd'`,
    [datum]
  )
  return Number(rows[0]?.personen) || 0
}

export async function getAgendaRowForDatum(datum: string) {
  const rows = await query<any[]>(
    `SELECT status, notitie FROM buitenrit_agenda WHERE datum = ?`,
    [datum]
  )
  return rows[0] as { status: string; notitie: string | null } | undefined
}

export async function checkSignupCapacity(datum: string, extraPersonen: number) {
  if (!isDatumVanafVandaag(datum)) {
    return { ok: true as const }
  }

  const agenda = await getAgendaRowForDatum(datum)
  if (agenda?.status === 'dicht') {
    return { ok: false as const, error: 'Deze dag is niet beschikbaar voor aanmeldingen.' }
  }
  if (agenda?.status === 'vol') {
    return { ok: false as const, error: 'Deze dag is vol. Er zijn al 6 personen ingepland.' }
  }

  const huidig = await getAangemeldePersonenForDatum(datum)
  if (huidig + extraPersonen > MAX_PERSONEN_PER_DAG) {
    const resterend = Math.max(0, MAX_PERSONEN_PER_DAG - huidig)
    if (resterend <= 0) {
      return {
        ok: false as const,
        error: 'Deze dag is vol. Er zijn al 6 personen ingepland.',
      }
    }
    return {
      ok: false as const,
      error: `Er ${resterend === 1 ? 'is nog 1 plek' : `zijn nog ${resterend} plekken`} vrij op deze dag (maximaal 6 personen).`,
    }
  }

  return { ok: true as const, huidig, resterend: MAX_PERSONEN_PER_DAG - huidig - extraPersonen }
}

export async function syncAgendaCapacityForDatum(datum: string) {
  if (!isDatumVanafVandaag(datum)) return

  const personen = await getAangemeldePersonenForDatum(datum)
  const agenda = await getAgendaRowForDatum(datum)
  const autoNotitie = `${AUTO_VOL_NOTITIE_PREFIX} ${personen}/${MAX_PERSONEN_PER_DAG} personen`

  if (agenda?.status === 'dicht') return

  if (personen >= MAX_PERSONEN_PER_DAG) {
    await query(
      `INSERT INTO buitenrit_agenda (datum, status, notitie, max_personen)
       VALUES (?, 'vol', ?, ?)
       ON DUPLICATE KEY UPDATE
         status = CASE WHEN buitenrit_agenda.status = 'dicht' THEN 'dicht' ELSE 'vol' END,
         notitie = CASE WHEN buitenrit_agenda.status = 'dicht' THEN buitenrit_agenda.notitie ELSE ? END,
         max_personen = VALUES(max_personen)`,
      [datum, autoNotitie, MAX_PERSONEN_PER_DAG, autoNotitie]
    )
    return
  }

  if (
    agenda?.status === 'vol' &&
    agenda.notitie?.startsWith(AUTO_VOL_NOTITIE_PREFIX)
  ) {
    await query(`UPDATE buitenrit_agenda SET status = 'open', notitie = NULL WHERE datum = ?`, [datum])
  }
}

export async function syncFutureAgendaCapacity() {
  const today = getTodayDateKey()
  const rows = await query<any[]>(
    `SELECT DISTINCT DATE_FORMAT(rit_datum, '%Y-%m-%d') AS datum
     FROM buitenrit_aanmeldingen
     WHERE rit_datum >= ? AND status != 'geannuleerd'`,
    [today]
  )

  for (const row of rows) {
    await syncAgendaCapacityForDatum(row.datum)
  }
}

export async function getAgendaStatuses() {
  return query<any[]>(
    `SELECT id, DATE_FORMAT(datum, '%Y-%m-%d') AS datum, status, notitie, max_personen
     FROM buitenrit_agenda
     ORDER BY datum ASC`
  )
}

export async function getBlockedOrFullDates() {
  return query<any[]>(
    `SELECT DATE_FORMAT(datum, '%Y-%m-%d') AS datum, status
     FROM buitenrit_agenda
     WHERE status IN ('dicht', 'vol')`
  )
}
