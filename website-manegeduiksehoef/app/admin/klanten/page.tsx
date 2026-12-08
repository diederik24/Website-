'use client'

import { useEffect, useState } from 'react'
import { Euro, Loader2, Mail, Phone, Users } from 'lucide-react'
import { formatEuro } from '@/lib/buitenrit-opties'

type Klant = {
  email: string
  naam: string
  telefoon: string
  aantal_aanmeldingen: number
  omzet: number
  eerste_rit: string
  laatste_rit: string
  laatst_aangemeld: string
}

export default function AdminKlantenPage() {
  const [klanten, setKlanten] = useState<Klant[]>([])
  const [totaleOmzet, setTotaleOmzet] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/admin/klanten')
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Laden mislukt')
        setKlanten(data.klanten || [])
        setTotaleOmzet(Number(data.totaleOmzet) || 0)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Laden mislukt')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const filtered = klanten.filter((k) => {
    const q = search.toLowerCase()
    return (
      k.naam?.toLowerCase().includes(q) ||
      k.email?.toLowerCase().includes(q) ||
      k.telefoon?.toLowerCase().includes(q)
    )
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Klantenlijst</h1>
        <p className="text-gray-600">Unieke klanten met omzet per klant (geannuleerd telt niet mee)</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
        <div className="bg-white rounded-xl border p-4 flex items-center gap-3">
          <Users className="w-8 h-8 text-pink-600" />
          <div>
            <div className="text-2xl font-bold">{klanten.length}</div>
            <div className="text-sm text-gray-600">unieke klanten</div>
          </div>
        </div>
        <div className="bg-white rounded-xl border p-4 flex items-center gap-3">
          <Euro className="w-8 h-8 text-green-600" />
          <div>
            <div className="text-2xl font-bold">{formatEuro(totaleOmzet)}</div>
            <div className="text-sm text-gray-600">totale omzet</div>
          </div>
        </div>
      </div>

      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Zoek op naam, e-mail of telefoon..."
        className="w-full max-w-md px-4 py-2.5 border border-gray-300 rounded-lg"
      />

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-pink-600" />
        </div>
      ) : error ? (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded-xl p-4">{error}</div>
      ) : (
        <div className="bg-white border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Naam</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Contact</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Aanmeldingen</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Omzet</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Eerste rit</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Laatste rit</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((k) => (
                  <tr key={k.email} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{k.naam}</td>
                    <td className="px-4 py-3 text-gray-700">
                      <div className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5" /> {k.email}
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <Phone className="w-3.5 h-3.5" /> {k.telefoon}
                      </div>
                    </td>
                    <td className="px-4 py-3">{k.aantal_aanmeldingen}</td>
                    <td className="px-4 py-3 font-semibold text-green-700">{formatEuro(Number(k.omzet) || 0)}</td>
                    <td className="px-4 py-3">{k.eerste_rit}</td>
                    <td className="px-4 py-3">{k.laatste_rit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="p-8 text-center text-gray-600">Geen klanten gevonden.</div>
          )}
        </div>
      )}
    </div>
  )
}
