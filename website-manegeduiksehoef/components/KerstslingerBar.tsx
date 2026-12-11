'use client'

import KerstBomenSectie from '@/components/KerstBomenSectie'
import { isFeestdagenPeriode } from '@/lib/feestdagen'

type KerstslingerBarProps = {
  /** 'bottom' = hangt onder een hero; 'top' = boven een sectie */
  placement?: 'bottom' | 'top'
  className?: string
  /** SVG-silhouet met onderkant in het midden van de slinger */
  withAchtergrond?: boolean
  /** Kleine bomen in dezelfde sectie (alleen als parent een echte sectie is) */
  withBomen?: boolean
  bomenSide?: 'left' | 'right'
}

export default function KerstslingerBar({
  placement = 'bottom',
  className = '',
  withAchtergrond = true,
  withBomen = true,
  bomenSide = 'right',
}: KerstslingerBarProps) {
  if (!isFeestdagenPeriode()) return null

  const position =
    placement === 'bottom'
      ? 'absolute bottom-0 left-0 z-40 w-full translate-y-[42%]'
      : 'absolute left-0 top-0 z-40 w-full -translate-y-[42%]'

  return (
    <>
      {withBomen && <KerstBomenSectie side={bomenSide} />}
      <div
        className={`pointer-events-none ${position} ${className}`}
        aria-hidden="true"
      >
        {withAchtergrond && (
          <div className="kerst-sectie-achtergrond" />
        )}
        <div className="kerstslinger relative w-full" />
      </div>
    </>
  )
}
