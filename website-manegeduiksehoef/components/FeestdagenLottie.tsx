'use client'

import { DotLottieReact } from '@lottiefiles/dotlottie-react'

const LOTTIE_SRC =
  'https://lottie.host/459bdaf8-3910-4f62-8189-e71e12d0fc3d/Ve4EJH4Aoo.json'

type FeestdagenLottieProps = {
  className?: string
}

export default function FeestdagenLottie({ className = '' }: FeestdagenLottieProps) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <DotLottieReact src={LOTTIE_SRC} loop autoplay style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
