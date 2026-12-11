'use client'

import { useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'
import Footer from '@/components/Footer'
import SnowfallLottie from '@/components/SnowfallLottie'
import { isFeestdagenPeriode, isJuridischePagina } from '@/lib/feestdagen'

export default function FeestdagenSiteChrome({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin')
  const inFeestdagen = !isAdmin && isFeestdagenPeriode()
  const juridisch = isJuridischePagina(pathname)
  // Op juridische pagina's: wel nav-feestdagenstyling, geen sneeuw/groene site-achtergrond
  const showSiteChrome = inFeestdagen && !juridisch

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('feestdagen', inFeestdagen)
    return () => {
      document.documentElement.classList.remove('feestdagen')
    }
  }, [inFeestdagen])

  return (
    <>
      {showSiteChrome && (
        <>
          <div
            className="pointer-events-none fixed inset-0 z-0 bg-[#143221]"
            aria-hidden="true"
          />
          <SnowfallLottie />
        </>
      )}
      <div className={showSiteChrome ? 'feestdagen' : undefined}>{children}</div>
      {!isAdmin && <Footer />}
    </>
  )
}
