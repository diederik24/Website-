'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import AfscheidManegeBanner from '@/components/AfscheidManegeBanner'
import KerstslingerBar from '@/components/KerstslingerBar'
import KerstBomenSectie from '@/components/KerstBomenSectie'

function isFeestdagenPeriode(date = new Date()) {
  const year = date.getFullYear()
  const start = new Date(year, 11, 1, 0, 0, 0, 0)
  const end = new Date(year, 11, 26, 23, 59, 59, 999)
  return date >= start && date <= end
}

export default function LessenPage() {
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

      <section className="relative z-30 py-16">
        {isFeestdagen && <KerstBomenSectie side="right" />}
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            className="space-y-5 rounded-2xl border border-stone-100 bg-white p-8 text-center shadow-xl md:p-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-gray-900">
              Lessen niet meer beschikbaar
            </h2>
            <p className="text-lg leading-relaxed text-gray-700">
              Wij hebben afscheid genomen van onze manegeactiviteiten. Het is daarom niet meer
              mogelijk om paardrijlessen te volgen of buitenritten te boeken.
            </p>
            <p className="font-semibold leading-relaxed text-emerald-800">
              Onze pensionstalling blijft gewoon bestaan.
            </p>
            <Link
              href="/pensionstalling"
              className="inline-flex items-center justify-center rounded-xl bg-[#b21911] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#8f140e]"
            >
              Bekijk pensionstalling
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
