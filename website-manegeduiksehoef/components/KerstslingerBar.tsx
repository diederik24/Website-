'use client'

type KerstslingerBarProps = {
  /** 'bottom' = hangt onder een hero; 'top' = boven een sectie */
  placement?: 'bottom' | 'top'
  className?: string
  /** SVG-silhouet met onderkant in het midden van de slinger */
  withAchtergrond?: boolean
}

function isFeestdagenPeriode(date = new Date()) {
  const year = date.getFullYear()
  const start = new Date(year, 11, 1, 0, 0, 0, 0)
  const end = new Date(year, 11, 26, 23, 59, 59, 999)
  return date >= start && date <= end
}

export default function KerstslingerBar({
  placement = 'bottom',
  className = '',
  withAchtergrond = true,
}: KerstslingerBarProps) {
  if (!isFeestdagenPeriode()) return null

  const position =
    placement === 'bottom'
      ? 'absolute bottom-0 left-0 z-40 w-full translate-y-[42%]'
      : 'absolute left-0 top-0 z-40 w-full -translate-y-[42%]'

  return (
    <div
      className={`pointer-events-none ${position} ${className}`}
      aria-hidden="true"
    >
      {withAchtergrond && (
        <div className="kerst-sectie-achtergrond" />
      )}
      <div className="kerstslinger relative w-full" />
    </div>
  )
}
