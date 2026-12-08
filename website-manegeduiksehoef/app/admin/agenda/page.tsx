'use client'

import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Loader2, X } from 'lucide-react'
import {
  berekenAanmeldingOmzet,
  formatBuitenritOptieLabel,
  formatEuro,
  getBuitenritOptie,
} from '@/lib/buitenrit-opties'

type AgendaItem = {
  id: number
  datum: string
  status: 'open' | 'dicht' | 'vol'
  notitie?: string
  max_personen: number
  aangemelde_personen: number
}

type Aanmelding = {
  id: number
  naam: string
  email: string
  telefoon: string
  ervaring: string
  rit_optie: string
  aantal_personen: number
  rit_datum: string
  ervaring_details?: string
  opmerkingen?: string
  status: string
  created_at: string
  riders: { volgorde: number; lengte_cm: number; gewicht_kg: number }[]
}

type Status = 'open' | 'dicht' | 'vol'

const ERVARING_LABELS: Record<string, string> = {
  experienced: 'Ervaren',
  some: 'Enige ervaring',
  minimal: 'Weinig ervaring',
}

const MONTHS = [
  'Januari', 'Februari', 'Maart', 'April', 'Mei', 'Juni',
  'Juli', 'Augustus', 'September', 'Oktober', 'November', 'December',
]

const WEEKDAYS = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo']

function toDateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function isWeekend(year: number, month: number, day: number) {
  const dow = new Date(year, month, day).getDay()
  return dow === 0 || dow === 6
}

function isRitDatumVerleden(ritDatum: string) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(ritDatum + 'T12:00:00') < today
}

function isRitDatumVandaag(ritDatum: string) {
  const today = new Date()
  return (
    ritDatum ===
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  )
}

function ritMomentLabel(ritDatum: string, status: string) {
  if (status === 'geannuleerd') return 'Geannuleerd'
  if (isRitDatumVerleden(ritDatum)) return 'Gereden'
  if (isRitDatumVandaag(ritDatum)) return 'Vandaag'
  return 'Ingepland'
}

function formatRitDatum(ritDatum: string) {
  return new Date(ritDatum + 'T12:00:00').toLocaleDateString('nl-NL', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function AdminAgendaPage() {
  const today = new Date()
  const [month, setMonth] = useState(today.getMonth())
  const [year, setYear] = useState(today.getFullYear())
  const [agenda, setAgenda] = useState<AgendaItem[]>([])
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const [editStatus, setEditStatus] = useState<Status>('dicht')
  const [editNotitie, setEditNotitie] = useState('')
  const [aanmeldingen, setAanmeldingen] = useState<Aanmelding[]>([])
  const [loadingAanmeldingen, setLoadingAanmeldingen] = useState(false)
  const [detailAanmelding, setDetailAanmelding] = useState<Aanmelding | null>(null)
  const [klantHistorie, setKlantHistorie] = useState<Aanmelding[]>([])
  const [loadingHistorie, setLoadingHistorie] = useState(false)

  const agendaMap = useMemo(() => {
    return Object.fromEntries(agenda.map((item) => [item.datum, item]))
  }, [agenda])

  const selectedItem = selectedKey ? agendaMap[selectedKey] : undefined

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/admin/agenda')
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Laden mislukt')
      setAgenda(data.agenda || [])
      setCounts(data.counts || {})
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Laden mislukt')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  useEffect(() => {
    if (!selectedKey) return
    const item = agendaMap[selectedKey]
    setEditStatus(item?.status || 'dicht')
    setEditNotitie(item?.notitie || '')
  }, [selectedKey, agendaMap])

  useEffect(() => {
    if (!selectedKey) {
      setAanmeldingen([])
      return
    }

    let cancelled = false
    const loadAanmeldingen = async () => {
      setLoadingAanmeldingen(true)
      try {
        const res = await fetch(`/api/admin/aanmeldingen?datum=${selectedKey}`)
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Laden mislukt')
        if (!cancelled) setAanmeldingen(data.aanmeldingen || [])
      } catch {
        if (!cancelled) setAanmeldingen([])
      } finally {
        if (!cancelled) setLoadingAanmeldingen(false)
      }
    }

    loadAanmeldingen()
    return () => {
      cancelled = true
    }
  }, [selectedKey])

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDay = new Date(year, month, 1).getDay()
  const startOffset = firstDay === 0 ? 6 : firstDay - 1

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11)
      setYear((y) => y - 1)
    } else {
      setMonth((m) => m - 1)
    }
  }

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0)
      setYear((y) => y + 1)
    } else {
      setMonth((m) => m + 1)
    }
  }

  const openDay = (day: number) => {
    setSelectedKey(toDateKey(year, month, day))
  }

  const saveSelected = async () => {
    if (!selectedKey) return
    setSaving(true)
    try {
      const res = await fetch('/api/admin/agenda', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          datum: selectedKey,
          status: editStatus,
          notitie: editNotitie,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Opslaan mislukt')
      await load()
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Opslaan mislukt')
    } finally {
      setSaving(false)
    }
  }

  const removeSelected = async () => {
    if (!selectedItem) return
    if (!confirm('Status voor deze datum verwijderen?')) return
    const res = await fetch(`/api/admin/agenda?id=${selectedItem.id}`, { method: 'DELETE' })
    if (res.ok) {
      setSelectedKey(null)
      await load()
    }
  }

  const isWinterStop = (y: number, m: number, d: number) => {
    const date = new Date(y, m, d)
    const yearNum = date.getFullYear()
    // Winterstop: 19 oktober t/m 1 april
    const winterStart = new Date(yearNum, 9, 19)
    const winterEnd = new Date(yearNum + 1, 3, 1, 23, 59, 59, 999)
    if (date >= winterStart && date <= winterEnd) return true
    const prevWinterStart = new Date(yearNum - 1, 9, 19)
    const prevWinterEnd = new Date(yearNum, 3, 1, 23, 59, 59, 999)
    return date >= prevWinterStart && date <= prevWinterEnd
  }

  const dayStyle = (day: number) => {
    const key = toDateKey(year, month, day)
    const item = agendaMap[key]
    const weekend = isWeekend(year, month, day)
    const winter = isWinterStop(year, month, day)
    const isToday =
      day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
    const isSelected = selectedKey === key
    const personen = counts[key] || item?.aangemelde_personen || 0
    const isPast = new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate())

    // Zelfde kleuren als de websitekalender
    let bg = 'bg-gray-100 border-gray-200'
    let text = 'text-gray-400'
    let label = ''
    let extra = ''

    if (!weekend) {
      bg = 'bg-gray-100 border-gray-200'
      text = 'text-gray-400'
    } else if (isPast) {
      bg = 'bg-gray-200 border-gray-300'
      text = 'text-gray-500'
      label = 'Voorbij'
    } else if (winter) {
      bg = 'bg-blue-50 border-blue-200'
      text = 'text-blue-600'
      label = 'Winterstop'
    } else if (item?.status === 'dicht') {
      bg = 'bg-red-50 border-red-400 border-dashed'
      text = 'text-red-600'
      label = 'Dicht'
      extra = 'line-through'
    } else if (item?.status === 'vol') {
      bg = 'bg-red-50 border-red-400 border-dashed'
      text = 'text-red-600'
      label = 'Vol'
      extra = 'line-through'
    } else if (item?.status === 'open' || weekend) {
      bg = 'bg-white border-green-300 hover:bg-green-50'
      text = 'text-green-600'
      label = item?.status === 'open' ? 'Open' : 'Ritdag'
    }

    if (isSelected) {
      bg += ' ring-2 ring-pink-500'
    }

    return { bg, text, label, isToday, personen, weekend, extra }
  }

  const selectedPersonen = selectedKey
    ? counts[selectedKey] || selectedItem?.aangemelde_personen || 0
    : 0

  const isSelectedPast = selectedKey
    ? new Date(selectedKey + 'T12:00:00') < new Date(today.getFullYear(), today.getMonth(), today.getDate())
    : false

  const isSelectedToday = selectedKey
    ? selectedKey === toDateKey(today.getFullYear(), today.getMonth(), today.getDate())
    : false

  const dagLabel = isSelectedPast ? 'Gereden' : isSelectedToday ? 'Vandaag' : 'Ingepland'

  const dagLabelStyle = isSelectedPast
    ? 'bg-gray-100 text-gray-700 border-gray-200'
    : isSelectedToday
      ? 'bg-pink-100 text-pink-800 border-pink-200'
      : 'bg-green-100 text-green-800 border-green-200'

  const actieveAanmeldingen = aanmeldingen.filter((a) => a.status !== 'geannuleerd')
  const dagOmzet = actieveAanmeldingen.reduce(
    (sum, a) => sum + berekenAanmeldingOmzet(a.rit_optie, a.aantal_personen),
    0
  )

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      nieuw: 'bg-amber-100 text-amber-800',
      bevestigd: 'bg-green-100 text-green-800',
      geannuleerd: 'bg-red-100 text-red-800',
    }
    return map[status] || 'bg-gray-100 text-gray-700'
  }

  const ritMomentBadge = (ritDatum: string, status: string) => {
    const label = ritMomentLabel(ritDatum, status)
    const map: Record<string, string> = {
      Gereden: 'bg-gray-200 text-gray-800',
      Vandaag: 'bg-pink-100 text-pink-800',
      Ingepland: 'bg-green-100 text-green-800',
      Geannuleerd: 'bg-red-100 text-red-800',
    }
    return map[label] || 'bg-gray-100 text-gray-700'
  }

  const openDetail = async (aanmelding: Aanmelding) => {
    setDetailAanmelding(aanmelding)
    setKlantHistorie([])
    setLoadingHistorie(true)
    try {
      const res = await fetch(
        `/api/admin/aanmeldingen?email=${encodeURIComponent(aanmelding.email.toLowerCase())}`
      )
      const data = await res.json()
      if (res.ok) setKlantHistorie(data.aanmeldingen || [])
    } finally {
      setLoadingHistorie(false)
    }
  }

  const closeDetail = () => {
    setDetailAanmelding(null)
    setKlantHistorie([])
  }

  const updateAanmeldingStatus = async (id: number, status: string) => {
    const res = await fetch('/api/admin/aanmeldingen', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    })
    if (!res.ok) return

    setAanmeldingen((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))
    setDetailAanmelding((prev) => (prev?.id === id ? { ...prev, status } : prev))
    setKlantHistorie((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))
    await load()
  }

  const klantStats = useMemo(() => {
    if (!detailAanmelding) return null
    const actief = klantHistorie.filter((a) => a.status !== 'geannuleerd')
    const gereden = actief.filter((a) => isRitDatumVerleden(a.rit_datum))
    const ingepland = actief.filter((a) => !isRitDatumVerleden(a.rit_datum))
    const omzet = actief.reduce(
      (sum, a) => sum + berekenAanmeldingOmzet(a.rit_optie, a.aantal_personen),
      0
    )
    return {
      totaal: klantHistorie.length,
      gereden: gereden.length,
      ingepland: ingepland.length,
      omzet,
    }
  }, [detailAanmelding, klantHistorie])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Agenda</h1>
        <p className="text-gray-600">
          Klik op een dag om aanmeldingen te bekijken en de status in te stellen. Weekenddagen zijn ritdagen.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 text-sm">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-green-700 border-2 border-green-300">
          <span className="w-2.5 h-2.5 rounded-full bg-green-500" /> Open / ritdag
        </span>
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 text-red-700 border-2 border-red-400 border-dashed">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Dicht
        </span>
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 text-amber-800 border-2 border-amber-400">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Vol
        </span>
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 border-2 border-blue-200">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-400" /> Winterstop
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-pink-600" />
        </div>
      ) : error ? (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded-xl p-4">{error}</div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_480px] gap-6">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b bg-gradient-to-r from-pink-50 to-white">
              <button
                onClick={prevMonth}
                className="p-2 rounded-lg hover:bg-white border border-transparent hover:border-gray-200 transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-bold text-gray-900">
                {MONTHS[month]} {year}
              </h2>
              <button
                onClick={nextMonth}
                className="p-2 rounded-lg hover:bg-white border border-transparent hover:border-gray-200 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-px bg-gray-200 border-b">
              {WEEKDAYS.map((day) => (
                <div key={day} className="bg-gray-50 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-px bg-gray-200 p-px">
              {Array.from({ length: startOffset }).map((_, i) => (
                <div key={`empty-${i}`} className="bg-gray-50 min-h-[96px]" />
              ))}

              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1
                const style = dayStyle(day)
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => openDay(day)}
                    className={`min-h-[96px] p-2 text-left border-2 transition ${style.bg}`}
                  >
                    <div className="flex items-start justify-between gap-1">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-bold ${style.text} ${style.extra} ${
                          style.isToday ? 'bg-pink-600 text-white no-underline' : ''
                        }`}
                      >
                        {day}
                      </span>
                      {style.personen > 0 && (
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/80 text-gray-700 border border-gray-200">
                          {style.personen}p
                        </span>
                      )}
                    </div>
                    {style.label && (
                      <div className={`mt-2 text-[11px] font-semibold ${style.text}`}>
                        {style.label}
                      </div>
                    )}
                    {agendaMap[toDateKey(year, month, day)]?.notitie && (
                      <div className="mt-1 text-[10px] text-gray-500 line-clamp-2">
                        {agendaMap[toDateKey(year, month, day)]?.notitie}
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 h-fit xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto sticky top-24">
            {!selectedKey ? (
              <div className="text-center py-10 text-gray-500">
                <p className="font-medium text-gray-700 mb-1">Selecteer een dag</p>
                <p className="text-sm">Klik in de kalender om aanmeldingen en status te bekijken.</p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-gray-900">
                        {new Date(selectedKey + 'T12:00:00').toLocaleDateString('nl-NL', {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </h3>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${dagLabelStyle}`}>
                        {dagLabel}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {selectedPersonen} perso{selectedPersonen === 1 ? 'on' : 'nen'} · {formatEuro(dagOmzet)} omzet
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedKey(null)}
                    className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">
                    Aanmeldingen ({aanmeldingen.length})
                  </h4>
                  {loadingAanmeldingen ? (
                    <div className="flex justify-center py-6">
                      <Loader2 className="w-5 h-5 animate-spin text-pink-600" />
                    </div>
                  ) : aanmeldingen.length === 0 ? (
                    <p className="text-sm text-gray-500 bg-gray-50 border border-gray-200 rounded-xl p-4">
                      Geen aanmeldingen voor deze dag.
                    </p>
                  ) : (
                    <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                      {aanmeldingen.map((a) => {
                        const optie = getBuitenritOptie(a.rit_optie)
                        const omzet =
                          a.status === 'geannuleerd'
                            ? 0
                            : berekenAanmeldingOmzet(a.rit_optie, a.aantal_personen)
                        const gereden = isSelectedPast && a.status !== 'geannuleerd'

                        return (
                          <button
                            key={a.id}
                            type="button"
                            onClick={() => openDetail(a)}
                            className={`relative w-full text-left border rounded-xl p-3 pr-14 text-sm transition hover:ring-2 hover:ring-pink-300 cursor-pointer ${
                              a.status === 'geannuleerd'
                                ? 'bg-red-50/50 border-red-200 opacity-75'
                                : 'bg-gray-50 border-gray-200 hover:bg-white'
                            }`}
                          >
                            <span className="absolute top-3 right-3 inline-flex items-center justify-center min-w-[2.25rem] h-8 px-2 rounded-lg bg-pink-600 text-white text-xs font-bold shadow-sm">
                              {a.aantal_personen}p
                            </span>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="font-bold text-gray-900">{a.naam}</span>
                              <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${statusBadge(a.status)}`}>
                                {a.status}
                              </span>
                              {gereden && (
                                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-gray-200 text-gray-700">
                                  Gereden
                                </span>
                              )}
                            </div>
                            <p className="text-gray-600">{a.email} · {a.telefoon}</p>
                            <p className="text-gray-800 mt-1">
                              {optie ? formatBuitenritOptieLabel(optie) : a.rit_optie} ·{' '}
                              {ERVARING_LABELS[a.ervaring] || a.ervaring}
                            </p>
                            <p className="font-semibold text-green-700 mt-0.5">{formatEuro(omzet)}</p>
                            {a.riders?.length > 0 && (
                              <p className="text-gray-700 mt-1">
                                <span className="font-medium">Ruiters:</span>{' '}
                                {a.riders
                                  .map((r) => `#${r.volgorde}: ${r.lengte_cm} cm / ${r.gewicht_kg} kg`)
                                  .join(' · ')}
                              </p>
                            )}
                            {a.ervaring_details && (
                              <p className="text-gray-700 mt-1">
                                <span className="font-medium">Ervaring:</span> {a.ervaring_details}
                              </p>
                            )}
                            {a.opmerkingen && (
                              <p className="text-gray-600 mt-1">
                                <span className="font-medium">Opmerking:</span> {a.opmerkingen}
                              </p>
                            )}
                            <p className="text-[10px] text-gray-400 mt-1">Aangemeld: {a.created_at}</p>
                            <p className="text-[10px] text-pink-600 font-medium mt-2">Klik voor volledig overzicht</p>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div className="border-t pt-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Agenda-instelling</h4>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                  <div className="grid grid-cols-3 gap-2">
                    {([
                      { value: 'open', label: 'Open', className: 'border-green-300 bg-white text-green-700' },
                      { value: 'vol', label: 'Vol', className: 'border-red-400 border-dashed bg-red-50 text-red-700' },
                      { value: 'dicht', label: 'Dicht', className: 'border-red-400 border-dashed bg-red-50 text-red-700' },
                    ] as const).map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setEditStatus(option.value)}
                        className={`px-3 py-2 rounded-xl border-2 text-sm font-semibold transition ${
                          editStatus === option.value
                            ? option.className
                            : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Notitie</label>
                  <input
                    type="text"
                    value={editNotitie}
                    onChange={(e) => setEditNotitie(e.target.value)}
                    placeholder="bijv. Vol / feestdag / onderhoud"
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  />
                </div>

                <button
                  type="button"
                  onClick={saveSelected}
                  disabled={saving}
                  className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2.5 rounded-xl disabled:opacity-70"
                >
                  {saving ? 'Opslaan...' : 'Opslaan'}
                </button>

                {selectedItem && (
                  <button
                    type="button"
                    onClick={removeSelected}
                    className="w-full text-sm text-red-600 hover:text-red-700 py-2"
                  >
                    Status verwijderen
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {detailAanmelding && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50"
          onClick={closeDetail}
        >
          <div
            className="bg-white w-full sm:max-w-4xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b bg-white px-5 py-4 rounded-t-2xl">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{detailAanmelding.naam}</h2>
                <p className="text-sm text-gray-600 mt-0.5">
                  Rit op {formatRitDatum(detailAanmelding.rit_datum)}
                </p>
              </div>
              <button
                type="button"
                onClick={closeDetail}
                className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Klantgegevens</h3>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-500">Naam</dt>
                      <dd className="font-medium text-gray-900 text-right">{detailAanmelding.naam}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-500">E-mail</dt>
                      <dd className="font-medium text-gray-900 text-right break-all">{detailAanmelding.email}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-500">Telefoon</dt>
                      <dd className="font-medium text-gray-900">{detailAanmelding.telefoon}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-500">Ervaring</dt>
                      <dd className="font-medium text-gray-900">
                        {ERVARING_LABELS[detailAanmelding.ervaring] || detailAanmelding.ervaring}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-500">Aangemeld op</dt>
                      <dd className="font-medium text-gray-900">{detailAanmelding.created_at}</dd>
                    </div>
                  </dl>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Deze rit</h3>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-500">Datum</dt>
                      <dd className="font-medium text-gray-900">{formatRitDatum(detailAanmelding.rit_datum)}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-500">Type</dt>
                      <dd className="font-medium text-gray-900 text-right">
                        {getBuitenritOptie(detailAanmelding.rit_optie)
                          ? formatBuitenritOptieLabel(getBuitenritOptie(detailAanmelding.rit_optie)!)
                          : detailAanmelding.rit_optie}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-500">Personen</dt>
                      <dd className="font-medium text-gray-900">{detailAanmelding.aantal_personen}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-gray-500">Omzet</dt>
                      <dd className="font-semibold text-green-700">
                        {formatEuro(
                          detailAanmelding.status === 'geannuleerd'
                            ? 0
                            : berekenAanmeldingOmzet(
                                detailAanmelding.rit_optie,
                                detailAanmelding.aantal_personen
                              )
                        )}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 items-center">
                      <dt className="text-gray-500">Status</dt>
                      <dd className="flex flex-wrap gap-1.5 justify-end">
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusBadge(detailAanmelding.status)}`}>
                          {detailAanmelding.status}
                        </span>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded-full ${ritMomentBadge(
                            detailAanmelding.rit_datum,
                            detailAanmelding.status
                          )}`}
                        >
                          {ritMomentLabel(detailAanmelding.rit_datum, detailAanmelding.status)}
                        </span>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {detailAanmelding.riders?.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Ruiters</h3>
                  <div className="overflow-x-auto border border-gray-200 rounded-xl">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50 text-left text-gray-600">
                        <tr>
                          <th className="px-4 py-2 font-semibold">#</th>
                          <th className="px-4 py-2 font-semibold">Lengte</th>
                          <th className="px-4 py-2 font-semibold">Gewicht</th>
                        </tr>
                      </thead>
                      <tbody>
                        {detailAanmelding.riders.map((r) => (
                          <tr key={r.volgorde} className="border-t border-gray-100">
                            <td className="px-4 py-2">{r.volgorde}</td>
                            <td className="px-4 py-2">{r.lengte_cm} cm</td>
                            <td className="px-4 py-2">{r.gewicht_kg} kg</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {detailAanmelding.ervaring_details && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Ervaring details</h3>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap bg-gray-50 border border-gray-200 rounded-xl p-4">
                    {detailAanmelding.ervaring_details}
                  </p>
                </div>
              )}

              {detailAanmelding.opmerkingen && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Opmerkingen</h3>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap bg-amber-50 border border-amber-200 rounded-xl p-4">
                    {detailAanmelding.opmerkingen}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => updateAanmeldingStatus(detailAanmelding.id, 'bevestigd')}
                  className="px-3 py-1.5 text-sm rounded-lg bg-green-50 text-green-700 border border-green-200 hover:bg-green-100"
                >
                  Bevestigen
                </button>
                <button
                  type="button"
                  onClick={() => updateAanmeldingStatus(detailAanmelding.id, 'nieuw')}
                  className="px-3 py-1.5 text-sm rounded-lg bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100"
                >
                  Nieuw
                </button>
                <button
                  type="button"
                  onClick={() => updateAanmeldingStatus(detailAanmelding.id, 'geannuleerd')}
                  className="px-3 py-1.5 text-sm rounded-lg bg-red-50 text-red-700 border border-red-200 hover:bg-red-100"
                >
                  Annuleren
                </button>
              </div>

              <div className="border-t pt-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <h3 className="text-base font-bold text-gray-900">Ritgeschiedenis klant</h3>
                  {klantStats && (
                    <p className="text-sm text-gray-600">
                      {klantStats.totaal} ritten · {klantStats.gereden} gereden · {klantStats.ingepland} ingepland ·{' '}
                      {formatEuro(klantStats.omzet)} totaal
                    </p>
                  )}
                </div>

                {loadingHistorie ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-pink-600" />
                  </div>
                ) : klantHistorie.length === 0 ? (
                  <p className="text-sm text-gray-500">Geen andere ritten gevonden.</p>
                ) : (
                  <div className="overflow-x-auto border border-gray-200 rounded-xl">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50 text-left text-gray-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Datum</th>
                          <th className="px-4 py-3 font-semibold">Personen</th>
                          <th className="px-4 py-3 font-semibold">Rit</th>
                          <th className="px-4 py-3 font-semibold">Omzet</th>
                          <th className="px-4 py-3 font-semibold">Aanmelding</th>
                          <th className="px-4 py-3 font-semibold">Moment</th>
                        </tr>
                      </thead>
                      <tbody>
                        {klantHistorie.map((rit) => {
                          const optie = getBuitenritOptie(rit.rit_optie)
                          const omzet =
                            rit.status === 'geannuleerd'
                              ? 0
                              : berekenAanmeldingOmzet(rit.rit_optie, rit.aantal_personen)
                          const isCurrent = rit.id === detailAanmelding.id

                          return (
                            <tr
                              key={rit.id}
                              className={`border-t border-gray-100 ${isCurrent ? 'bg-pink-50' : ''}`}
                            >
                              <td className="px-4 py-3 font-medium text-gray-900">
                                {formatRitDatum(rit.rit_datum)}
                              </td>
                              <td className="px-4 py-3">{rit.aantal_personen}</td>
                              <td className="px-4 py-3">
                                {optie ? formatBuitenritOptieLabel(optie) : rit.rit_optie}
                              </td>
                              <td className="px-4 py-3 font-medium text-green-700">{formatEuro(omzet)}</td>
                              <td className="px-4 py-3">
                                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusBadge(rit.status)}`}>
                                  {rit.status}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className={`text-xs font-semibold px-2 py-1 rounded-full ${ritMomentBadge(
                                    rit.rit_datum,
                                    rit.status
                                  )}`}
                                >
                                  {ritMomentLabel(rit.rit_datum, rit.status)}
                                </span>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
