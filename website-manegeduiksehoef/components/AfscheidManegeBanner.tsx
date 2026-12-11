'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import FeestdagenLottie from '@/components/FeestdagenLottie'
import KerstBomenSectie from '@/components/KerstBomenSectie'

type AfscheidManegeBannerProps = {
  compact?: boolean
}

/** Vaste plek t.o.v. de foto (schaalt mee met elke fotomaat) */
const KERSTMUTS_POS = {
  left: '12.5%',
  top: '34.1%',
  size: '34%',
  rotate: -26,
} as const

function isFeestdagenPeriode(date = new Date()) {
  const year = date.getFullYear()
  const start = new Date(year, 11, 1, 0, 0, 0, 0)
  const end = new Date(year, 11, 26, 23, 59, 59, 999)
  return date >= start && date <= end
}

export default function AfscheidManegeBanner({ compact = false }: AfscheidManegeBannerProps) {
  const showKerstmuts = isFeestdagenPeriode()

  return (
    <section
      className={`relative z-30 overflow-hidden ${
        showKerstmuts ? 'bg-transparent' : 'bg-[#143221]'
      } ${compact ? 'py-12' : 'py-16 md:py-20'}`}
    >
      {showKerstmuts && <KerstBomenSectie side="left" />}
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="grid lg:grid-cols-2 lg:items-stretch">
            {/* Foto vult de hele kolom */}
            <div className="relative min-h-[320px] overflow-hidden bg-pink-100 sm:min-h-[420px] lg:min-h-full">
              <Image
                src="/foto-574.jpg"
                alt="Manege Duikse Hoef"
                fill
                className="object-cover object-[28%_32%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {/* Zelfde lichte blauw/zwarte overlay als de feestdagen-hero */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-900/25 via-blue-950/15 to-slate-900/30"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-blue-950/10"
                aria-hidden="true"
              />
              {/* Kerstmuts vast op het hoofd — percentages t.o.v. deze fotocontainer */}
              {showKerstmuts && (
                <div
                  className="pointer-events-none absolute z-20 aspect-square drop-shadow-md"
                  style={{
                    left: KERSTMUTS_POS.left,
                    top: KERSTMUTS_POS.top,
                    width: KERSTMUTS_POS.size,
                    transform: `scaleX(-1) rotate(${KERSTMUTS_POS.rotate}deg)`,
                    transformOrigin: 'center center',
                  }}
                  aria-hidden="true"
                >
                  <FeestdagenLottie className="h-full w-full" />
                </div>
              )}
            </div>

            {/* Tekst */}
            <div className="flex flex-col justify-center p-8 md:p-10 lg:p-12">
              <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-700">
                <Heart className="h-4 w-4 fill-pink-500 text-pink-500" />
                Belangrijke mededeling
              </div>

              <h2 className="mb-5 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
                Een nieuw hoofdstuk voor{' '}
                <span className="text-pink-600">Manege Duiksehoef</span>
              </h2>

              <div className="space-y-4 text-base leading-relaxed text-gray-600 md:text-lg">
                <p>
                  Met veel liefde en dankbaarheid kijken wij terug op de mooie tijd waarin we onze
                  passie voor paarden met jullie hebben mogen delen.
                </p>
                <p>
                  Wij hebben afscheid genomen van onze manegeactiviteiten. Het is daarom niet meer
                  mogelijk om buitenritten te boeken of paardrijlessen te volgen.
                </p>
                <p className="rounded-xl border border-pink-100 bg-pink-50 px-4 py-3 font-semibold text-pink-700">
                  Onze pensionstalling blijft gewoon bestaan.
                </p>
                <p>
                  Zoals altijd staan het welzijn en geluk van de paarden bij ons voorop.
                </p>
                <p>
                  Wij willen iedereen hartelijk bedanken voor het vertrouwen, de gezelligheid en alle
                  prachtige herinneringen die we samen hebben mogen maken.
                </p>
                <p>
                  Lieve groet,
                  <br />
                  <span className="font-semibold text-gray-900">Team Manege Duiksehoef</span>
                </p>
              </div>

              <div className="mt-8">
                <Link href="/pensionstalling">
                  <motion.button
                    className="rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-3.5 text-base font-bold text-white shadow-lg transition-all duration-300 hover:from-pink-600 hover:to-rose-600 hover:shadow-xl"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Bekijk pensionstalling
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
