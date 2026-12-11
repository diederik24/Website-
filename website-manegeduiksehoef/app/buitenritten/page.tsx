'use client'

import AfscheidManegeBanner from '@/components/AfscheidManegeBanner'
import KerstslingerBar from '@/components/KerstslingerBar'

function isFeestdagenPeriode(date = new Date()) {
  const year = date.getFullYear()
  const start = new Date(year, 11, 1, 0, 0, 0, 0)
  const end = new Date(year, 11, 26, 23, 59, 59, 999)
  return date >= start && date <= end
}

export default function BuitenrittenPage() {
  const isFeestdagen = isFeestdagenPeriode()

  return (
    <div
      className={`min-h-screen pt-28 ${isFeestdagen ? 'bg-transparent' : 'bg-white'}`}
    >
      {isFeestdagen && (
        <div className="relative z-40 h-0 overflow-visible">
          <KerstslingerBar placement="top" withBomen={false} />
        </div>
      )}

      <AfscheidManegeBanner />
    </div>
  )
}
