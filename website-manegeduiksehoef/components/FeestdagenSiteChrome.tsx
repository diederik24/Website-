'use client'

import { useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'
import Footer from '@/components/Footer'
import SnowfallLottie from '@/components/SnowfallLottie'

function isFeestdagenPeriode(date = new Date()) {
  const year = date.getFullYear()
  const start = new Date(year, 11, 1, 0, 0, 0, 0)
  const end = new Date(year, 11, 26, 23, 59, 59, 999)
  return date >= start && date <= end
}

export default function FeestdagenSiteChrome({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin')
  const festive = !isAdmin && isFeestdagenPeriode()

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('feestdagen', festive)
    return () => {
      document.documentElement.classList.remove('feestdagen')
    }
  }, [festive])

  return (
    <>
      {festive && (
        <>
          {/* Groen achter de sneeuw; SVG-silhouet zit bij elke kerstslinger */}
          <div
            className="pointer-events-none fixed inset-0 z-0 bg-[#143221]"
            aria-hidden="true"
          />
          {/* Sneeuw vóór groen, achter content */}
          <SnowfallLottie />
        </>
      )}
      {/* Geen z-10 wrapper: hero kan onder sneeuw, content erboven */}
      <div className={festive ? 'feestdagen' : undefined}>{children}</div>
      {!isAdmin && <Footer />}
    </>
  )
}
