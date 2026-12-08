'use client'

import { useEffect, useState } from 'react'
import { Calendar, Euro, Loader2, RefreshCw, Users } from 'lucide-react'
import { berekenAanmeldingOmzet, formatBuitenritOptieLabel, formatEuro, getBuitenritOptie } from '@/lib/buitenrit-opties'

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

export default function AdminBuitenrittenPage() {
  const [aanmeldingen, setAanmeldingen] = useState<Aanmelding[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filterDatum, setFilterDatum] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const url = filterDatum
        ? `/api/admin/aanmeldingen?datum=${filterDatum}`
        : '/api/admin/aanmeldingen'
      const res = await fetch(url)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Laden mislukt')
      setAanmeldingen(data.aanmeldingen || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Laden mislukt')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [filterDatum])

  const updateStatus = async (id: number, status: string) => {
    const res = await fetch('/api/admin/aanmeldingen', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    })
    if (res.ok) load()
  }

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      nieuw: 'bg-amber-100 text-amber-800',
      bevestigd: 'bg-green-100 text-green-800',
      geannuleerd: 'bg-red-100 text-red-800',
    }
    return map[status] || 'bg-gray-100 text-gray-700'
  }

  const totaleOmzet = aanmeldingen
    .filter((a) => a.status !== 'geannuleerd')
    .reduce((sum, a) => sum + berekenAanmeldingOmzet(a.rit_optie, a.aantal_personen), 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Buitenrit reserveringen</h1>
          <p className="text-gray-600">Alle aanmeldingen uit de database</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="date"
            value={filterDatum}
            onChange={(e) => setFilterDatum(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg"
          />
          {filterDatum && (
            <button onClick={() => setFilterDatum('')} className="text-sm text-pink-600 hover:underline">
              Wis filter
            </button>
          )}
          <button
            onClick={load}
            className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <RefreshCw className="w-4 h-4" />
            Vernieuwen
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border p-4 flex items-center gap-3">
          <Users className="w-8 h-8 text-pink-600" />
          <div>
            <div className="text-2xl font-bold">{aanmeldingen.length}</div>
            <div className="text-sm text-gray-600">aanmeldingen</div>
          </div>
        </div>
        <div className="bg-white rounded-xl border p-4 flex items-center gap-3">
          <Calendar className="w-8 h-8 text-green-600" />
          <div>
            <div className="text-2xl font-bold">
              {aanmeldingen.reduce((sum, a) => sum + Number(a.aantal_personen || 0), 0)}
            </div>
            <div className="text-sm text-gray-600">personen totaal</div>
          </div>
        </div>
        <div className="bg-white rounded-xl border p-4 flex items-center gap-3">
          <Euro className="w-8 h-8 text-emerald-600" />
          <div>
            <div className="text-2xl font-bold">{formatEuro(totaleOmzet)}</div>
            <div className="text-sm text-gray-600">totale omzet</div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-pink-600" />
        </div>
      ) : error ? (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded-xl p-4">{error}</div>
      ) : aanmeldingen.length === 0 ? (
        <div className="bg-white border rounded-xl p-8 text-center text-gray-600">
          Nog geen aanmeldingen gevonden.
        </div>
      ) : (
        <div className="space-y-4">
          {aanmeldingen.map((a) => {
            const optie = getBuitenritOptie(a.rit_optie)
            const omzet = a.status === 'geannuleerd' ? 0 : berekenAanmeldingOmzet(a.rit_optie, a.aantal_personen)
            return (
              <div key={a.id} className="bg-white border rounded-xl p-5 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{a.naam}</h3>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusBadge(a.status)}`}>
                        {a.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {a.email} · {a.telefoon}
                    </p>
                    <p className="text-sm text-gray-800 mt-2">
                      <strong>Datum:</strong> {a.rit_datum} · <strong>Personen:</strong> {a.aantal_personen}
                    </p>
                    <p className="text-sm text-gray-800">
                      <strong>Rit:</strong>{' '}
                      {optie ? formatBuitenritOptieLabel(optie) : a.rit_optie} ({a.ervaring})
                    </p>
                    <p className="text-sm font-semibold text-green-700 mt-1">
                      Omzet: {formatEuro(omzet)}
                      {optie ? ` (${optie.prijsLabel} × ${a.aantal_personen})` : ''}
                    </p>
                    {a.riders?.length > 0 && (
                      <p className="text-sm text-gray-700 mt-2">
                        <strong>Ruiters:</strong>{' '}
                        {a.riders
                          .map((r) => `#${r.volgorde}: ${r.lengte_cm} cm / ${r.gewicht_kg} kg`)
                          .join(' · ')}
                      </p>
                    )}
                    {a.opmerkingen && (
                      <p className="text-sm text-gray-600 mt-2">
                        <strong>Opmerking:</strong> {a.opmerkingen}
                      </p>
                    )}
                    <p className="text-xs text-gray-400 mt-2">Aangemeld: {a.created_at}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => updateStatus(a.id, 'bevestigd')}
                      className="px-3 py-1.5 text-sm rounded-lg bg-green-50 text-green-700 border border-green-200 hover:bg-green-100"
                    >
                      Bevestigen
                    </button>
                    <button
                      onClick={() => updateStatus(a.id, 'nieuw')}
                      className="px-3 py-1.5 text-sm rounded-lg bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100"
                    >
                      Nieuw
                    </button>
                    <button
                      onClick={() => updateStatus(a.id, 'geannuleerd')}
                      className="px-3 py-1.5 text-sm rounded-lg bg-red-50 text-red-700 border border-red-200 hover:bg-red-100"
                    >
                      Annuleren
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
