'use client'

import { useEffect, useState } from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'

const SNOW_SRC =
  'https://lottie.host/505753c1-116c-4035-8aca-763ca53bb242/Txs237sAK2.json'

/** Portrait Lottie: schaal uniform (cover), nooit stretchen */
function columnCountForWidth(width: number) {
  if (width < 640) return 2
  if (width < 1024) return 3
  return 5
}

export default function SnowfallLottie() {
  const [columns, setColumns] = useState(2)

  useEffect(() => {
    const update = () => setColumns(columnCountForWidth(window.innerWidth))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 flex overflow-hidden"
      aria-hidden="true"
    >
      {Array.from({ length: columns }, (_, i) => (
        <div key={`${columns}-${i}`} className="snowfall-col relative h-full min-w-0 flex-1 overflow-hidden">
          <div className="snowfall-col-inner absolute left-1/2 top-1/2 h-full w-auto min-w-full -translate-x-1/2 -translate-y-1/2">
            <DotLottieReact
              src={SNOW_SRC}
              loop
              autoplay
              speed={0.4}
              style={{
                height: '100%',
                width: 'auto',
                aspectRatio: '9 / 16',
                maxWidth: 'none',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
