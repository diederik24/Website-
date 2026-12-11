'use client'

import { isFeestdagenPeriode } from '@/lib/feestdagen'

type KerstBomenSectieProps = {
  side?: 'left' | 'right'
  className?: string
}

/** Kleine stilstaande bomen-SVG, een keer per sectie (scrollt mee). */
export default function KerstBomenSectie({
  side = 'right',
  className = '',
}: KerstBomenSectieProps) {
  if (!isFeestdagenPeriode()) return null

  return (
    <div
      className={`kerst-bomen-sectie kerst-bomen-sectie--${side} ${className}`.trim()}
      aria-hidden="true"
    />
  )
}
