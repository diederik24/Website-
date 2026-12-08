'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function shouldShowFeestdagenBanner(date = new Date()) {
  return date.getMonth() === 11
}

export default function FeestdagenBanner() {
  if (!shouldShowFeestdagenBanner()) return null

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 py-5 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_55%)]" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -left-8 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-white/30 blur-2xl" />
        <div className="absolute -right-8 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-white/30 blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 px-6 text-center sm:flex-row sm:gap-4">
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Sparkles className="h-5 w-5 text-pink-100" />
          <p className="text-lg font-bold tracking-wide md:text-xl">
            Fijne feestdagen
          </p>
          <Sparkles className="h-5 w-5 text-pink-100" />
        </motion.div>
        <span className="hidden h-4 w-px bg-white/40 sm:block" aria-hidden="true" />
        <motion.p
          className="text-sm text-white/90 md:text-base"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Warme groet van het team van Manege Duikse Hoef
        </motion.p>
      </div>
    </section>
  )
}
