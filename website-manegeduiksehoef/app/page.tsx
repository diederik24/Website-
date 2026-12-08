'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import VacationNotice from '@/components/VacationNotice'
import GoogleReviews from '@/components/GoogleReviews'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Phone, Mail, MapPin, Clock, Instagram, Facebook, Users, Shield, Award, Heart, Star, Sparkles, Zap, Crown, Gem, Flower2, Sun, Moon, Calendar, Camera } from 'lucide-react'
import AfscheidManegeBanner from '@/components/AfscheidManegeBanner'
import FeestdagenBanner from '@/components/FeestdagenBanner'
import KerstslingerBar from '@/components/KerstslingerBar'

// Animated Counter Component
function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / duration, 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isInView, end, duration])

  return <span ref={ref}>{count}</span>
}

export default function Home() {
  // Feesthero t/m 26 december (inclusief), daarna weer origineel
  const today = new Date()
  const year = today.getFullYear()
  const festiveEnd = new Date(year, 11, 26, 23, 59, 59, 999)
  const festiveStart = new Date(year, 11, 1, 0, 0, 0, 0)
  const isFeestdagenHero = today >= festiveStart && today <= festiveEnd

  return (
    <>
      <VacationNotice />
      {/* Hero: feestdagen t/m 26 dec volledig zichtbaar (16:9), daarna origineel */}
      {isFeestdagenHero ? (
        <>
          <div className="relative">
            {/* z-0: sneeuw valt over de foto; logo zit erboven (z-30) */}
            <section className="relative z-0 w-full overflow-hidden bg-transparent pt-[7rem]">
              <div className="relative overflow-hidden">
                <Image
                  src="/hero-feestdagen.jpg"
                  alt="Fijne feestdagen Manege Duikse Hoef"
                  width={3840}
                  height={2160}
                  className="-mt-[15%] block h-auto w-full"
                  sizes="100vw"
                  priority
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  onContextMenu={(e) => e.preventDefault()}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-900/25 via-blue-950/15 to-slate-900/30"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-blue-950/10"
                  aria-hidden="true"
                />
              </div>
            </section>

            {/* Logo alleen vanaf tablet/desktop; niet op mobile */}
            <div className="pointer-events-none absolute inset-0 z-30 hidden items-start justify-center pt-[min(26vh,11rem)] md:flex md:pt-[9.5rem]">
              <motion.div
                className="px-6"
                initial={{ opacity: 0, scale: 0.85, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.9, ease: 'easeOut' }}
              >
                <motion.div
                  className="hero-logo-kerst h-[200px] w-[200px] drop-shadow-2xl sm:h-[260px] sm:w-[260px] md:h-[320px] md:w-[320px] lg:h-[360px] lg:w-[360px]"
                  style={{
                    WebkitMaskImage: 'url(/footer-logo.png)',
                    WebkitMaskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center',
                    maskImage: 'url(/footer-logo.png)',
                    maskSize: 'contain',
                    maskRepeat: 'no-repeat',
                    maskPosition: 'center',
                  }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  role="img"
                  aria-label="Manege Duikse Hoef"
                />
              </motion.div>
            </div>
          </div>
          <div className="relative z-40 h-0 overflow-visible">
            <div
              className="kerstslinger pointer-events-none absolute left-0 top-0 w-full -translate-y-[58%]"
              aria-hidden="true"
            />
          </div>
        </>
      ) : (
        <section className="hero-banner relative flex min-h-[70vh] items-center justify-center overflow-hidden">
          {/* Pink Gradient Overlay */}
          <div className="absolute inset-0 z-10 bg-gradient-to-br from-pink-500/40 via-rose-500/50 to-pink-600/40"></div>
          <div className="absolute inset-0 z-15 bg-gradient-to-t from-pink-900/20 via-transparent to-transparent"></div>
          
          {/* Logo Overlay */}
          <div className="absolute inset-0 z-20 flex items-center justify-center">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
            >
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 1, -1, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Image
                  src="/logo.png"
                  alt="Manege Duikse Hoef"
                  width={400}
                  height={160}
                  className="mx-auto filter drop-shadow-2xl brightness-0 invert"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  onContextMenu={(e) => e.preventDefault()}
                />
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {!isFeestdagenHero && <FeestdagenBanner />}
      <AfscheidManegeBanner />

      {/* Photo Gallery & Private Lesson Planner Section */}
      <section
        className={`relative py-20 ${
          isFeestdagenHero
            ? 'z-30 overflow-visible bg-transparent'
            : 'overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
        }`}
      >
        {isFeestdagenHero && <KerstslingerBar placement="top" />}
        {/* Background Elements */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute h-2 w-2 rounded-full opacity-40 ${
                isFeestdagenHero ? 'bg-white/25' : 'bg-blue-300'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 5 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-3 mb-6"
              animate={{ rotate: [0, 3, -3, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <Camera
                className={`h-10 w-10 ${isFeestdagenHero ? 'text-white' : 'text-blue-600'}`}
              />
              <h2
                className={`text-4xl font-bold md:text-5xl ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-900'
                }`}
              >
                Onze{' '}
                <span className={isFeestdagenHero ? 'text-white' : 'text-blue-600'}>
                  Manege
                </span>{' '}
                in Beeld
              </h2>
              <Star
                className={`h-10 w-10 ${isFeestdagenHero ? 'text-white' : 'text-blue-600'}`}
              />
            </motion.div>
            <p
              className={`mx-auto max-w-3xl text-xl ${
                isFeestdagenHero ? 'text-white' : 'text-gray-600'
              }`}
            >
              Bekijk onze prachtige faciliteiten en ontdek waarom zoveel paardenliefhebbers voor ons kiezen
            </p>
          </motion.div>

          {/* Photo Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {/* Photo 1 - Manege in Beeld */}
            <motion.div
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src="/google-photos/google-photo-3.jpg"
                  alt="Manege Duikse Hoef - Prachtige faciliteiten"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">Onze Kantine</h3>
                  <p className="text-sm">Gezelligheid in onze kantine met uitzicht op onze binnenrijbak</p>
                </div>
              </div>
            </motion.div>

            {/* Photo 2 - Paarden in de Wei */}
            <motion.div
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src="/google-photos/Mooie foto.png"
                  alt="Paarden in de wei bij Manege Duikse Hoef"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">Weidegang</h3>
                  <p className="text-sm">De paarden genieten van de weidegang in het weideseizoen</p>
                </div>
              </div>
            </motion.div>

            {/* Photo 3 - Binnenbak */}
            <motion.div
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src="/google-photos/Binnenbak.jpg"
                  alt="Binnenbak van Manege Duikse Hoef"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">Onze Binnenbak</h3>
                  <p className="text-sm">20 x 40 meter - overdekte rijbak voor alle weersomstandigheden</p>
                </div>
              </div>
            </motion.div>

            {/* Photo 4 - Buitenbak */}
            <motion.div
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src="/google-photos/google-photo-4.jpg"
                  alt="Buitenbak van Manege Duikse Hoef"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">Onze Buitenbak</h3>
                  <p className="text-sm">20 x 60 meter - altijd goed te rijden, het hele jaar door. 's Avonds verlicht.</p>
                </div>
              </div>
            </motion.div>

            {/* Photo 5 - Stallen */}
            <motion.div
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src="/google-photos/stallen.jpg"
                  alt="Moderne stallen van Manege Duikse Hoef"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">Stallen</h3>
                  <p className="text-sm">Ruime boxen van 3x3 meter met goede ventilatie</p>
                </div>
              </div>
            </motion.div>

            {/* Photo 6 - Ovaalbaan */}
            <motion.div
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src="/google-photos/Ovaalbaan fotos.jpg"
                  alt="Ovaalbaan van Manege Duikse Hoef"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">Onze Ovaalbaan</h3>
                  <p className="text-sm">Speciale baan voor IJslandse paarden - perfect voor tölt en telgang training</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Floating Elements Section */}
      <section
        className={`relative py-20 ${
          isFeestdagenHero
            ? 'z-30 overflow-visible bg-transparent'
            : 'overflow-hidden bg-gradient-to-br from-pink-50 to-white'
        }`}
      >
        {isFeestdagenHero && <KerstslingerBar placement="top" />}
        {/* Floating Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            className={`absolute left-10 top-20 h-20 w-20 rounded-full opacity-20 ${
              isFeestdagenHero ? 'bg-white' : 'bg-pink-200'
            }`}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className={`absolute right-20 top-40 h-16 w-16 rounded-full opacity-30 ${
              isFeestdagenHero ? 'bg-white' : 'bg-pink-300'
            }`}
            animate={{
              y: [0, 15, 0],
              x: [0, -15, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
          <motion.div
            className={`absolute bottom-20 left-1/4 h-12 w-12 rounded-full opacity-25 ${
              isFeestdagenHero ? 'bg-white' : 'bg-pink-400'
            }`}
            animate={{
              y: [0, -25, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className={`mb-6 text-4xl font-bold md:text-5xl ${
                isFeestdagenHero ? 'text-white' : 'text-gray-900'
              }`}
            >
              Waarom Kiezen voor
              <span className={isFeestdagenHero ? 'text-white' : 'text-pink-600'}>
                {' '}
                Manege Duikse Hoef?
              </span>
            </h2>
            <p
              className={`mx-auto max-w-3xl text-xl ${
                isFeestdagenHero ? 'text-white' : 'text-gray-600'
              }`}
            >
              Ontdek wat ons tot een bijzondere manege maakt met onze unieke aanpak en passie voor paarden
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <motion.div
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10 }}
            >
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Heart className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Passie & Liefde
              </h3>
              <p className="text-gray-600 text-center">
                Onze paarden worden behandeld met de grootste liefde en zorg. Elke dag opnieuw.
              </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Award className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Professionele Begeleiding
              </h3>
              <p className="text-gray-600 text-center">
                Ervaren instructeurs die je helpen groeien in je ruitercarrière.
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -10 }}
            >
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Users className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Gemeenschap
              </h3>
              <p className="text-gray-600 text-center">
                Word onderdeel van onze warme ruiterfamilie en maak vrienden voor het leven.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Paardrijlessen Sectie */}
      <section
        className={`relative py-20 ${
          isFeestdagenHero
            ? 'z-30 overflow-visible bg-transparent'
            : 'overflow-hidden bg-white'
        }`}
      >
        {isFeestdagenHero && <KerstslingerBar placement="top" />}
        {/* Background Elements */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute h-2 w-2 rounded-full opacity-40 ${
                isFeestdagenHero ? 'bg-white' : 'bg-emerald-300'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, Math.random() * 10 - 5, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="mb-6 inline-flex items-center gap-3"
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <Heart className={`h-10 w-10 ${isFeestdagenHero ? 'text-white' : 'text-pink-600'}`} />
              <h2
                className={`text-4xl font-bold md:text-5xl ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-900'
                }`}
              >
                <span className={isFeestdagenHero ? 'text-white' : 'text-pink-600'}>
                  Paardrijlessen
                </span>
              </h2>
              <Users className={`h-10 w-10 ${isFeestdagenHero ? 'text-white' : 'text-pink-600'}`} />
            </motion.div>
            <p
              className={`mx-auto max-w-3xl text-xl ${
                isFeestdagenHero ? 'text-white' : 'text-gray-600'
              }`}
            >
              Wij hebben afscheid genomen van onze manegeactiviteiten. Lessen en buitenritten
              zijn niet meer mogelijk. Onze pensionstalling blijft gewoon bestaan.
            </p>
          </motion.div>

          <div className="mx-auto max-w-xl text-center">
            <motion.div
              className="rounded-2xl bg-white p-6 shadow-xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Users className="mx-auto mb-4 h-10 w-10 text-pink-600" />
              <h3 className="mb-3 text-xl font-bold text-gray-900">Lessen & buitenritten</h3>
              <p className="mb-6 text-sm text-gray-600">
                Lessen volgen en buitenritten boeken is niet meer mogelijk. Bedankt voor alle
                mooie jaren samen.
              </p>
              <Link href="/pensionstalling">
                <motion.button
                  className="btn-kersttrui-alt rounded-xl px-8 py-4 text-lg font-bold"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Bekijk pensionstalling</span>
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section
        className={`relative py-16 ${
          isFeestdagenHero
            ? 'z-30 overflow-visible bg-transparent'
            : 'bg-gray-50'
        }`}
      >
        {isFeestdagenHero && <KerstslingerBar placement="top" />}
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2
              className={`mb-4 text-3xl font-bold ${
                isFeestdagenHero ? 'text-white' : 'text-gray-900'
              }`}
            >
              Manege Duikse Hoef in Cijfers
            </h2>
            <p
              className={`text-lg ${isFeestdagenHero ? 'text-white' : 'text-gray-600'}`}
            >
              Ontdek wat ons tot een bijzondere manege maakt
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Jaren Ervaring */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div
                className={`mb-2 text-4xl font-bold md:text-5xl ${
                  isFeestdagenHero ? 'text-white' : 'text-pink-600'
                }`}
              >
                <AnimatedCounter end={20} />+
              </div>
              <div
                className={`font-medium ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-600'
                }`}
              >
                Jaren Ervaring
              </div>
            </motion.div>

            {/* Tevreden Ruiters */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div
                className={`mb-2 text-4xl font-bold md:text-5xl ${
                  isFeestdagenHero ? 'text-white' : 'text-pink-600'
                }`}
              >
                <AnimatedCounter end={100} />+
              </div>
              <div
                className={`font-medium ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-600'
                }`}
              >
                Tevreden Ruiters
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Grid - Onze Diensten */}
      <section
        className={`relative py-20 ${
          isFeestdagenHero
            ? 'z-30 overflow-visible bg-transparent'
            : 'bg-white'
        }`}
      >
        {isFeestdagenHero && <KerstslingerBar placement="top" />}
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
            {/* Lessen */}
            <motion.div
              className="group flex h-full flex-col text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative mb-6">
                <div className="h-64 w-full overflow-hidden rounded-2xl transition-all duration-300 group-hover:shadow-xl">
                  <Image
                    src="/1020@2x.jpg"
                    alt="Manege Duikse Hoef - Paardrijlessen"
                    fill
                    className="object-cover"
                  />
                </div>
                <motion.div
                  className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart className="h-5 w-5 text-white" />
                </motion.div>
              </div>
              <h3
                className={`mb-4 text-2xl font-bold ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-900'
                }`}
              >
                Lessen
              </h3>
              <p
                className={`mb-6 flex-grow ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-600'
                }`}
              >
                Lessen volgen is niet meer mogelijk. Lees hier meer over ons nieuwe hoofdstuk.
              </p>
              <Link href="/lessen" className="mt-auto">
                <motion.button
                  className="w-full rounded-xl bg-gradient-to-r from-stone-500 to-stone-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:from-stone-600 hover:to-stone-700 hover:shadow-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Niet meer mogelijk
                </motion.button>
              </Link>
            </motion.div>

            {/* Pensionstalling — midden */}
            <motion.div
              className="group flex h-full flex-col text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative mb-6">
                <div className="h-64 w-full overflow-hidden rounded-2xl transition-all duration-300 group-hover:shadow-xl">
                  <Image
                    src="/pensionstalling-bg.jpg"
                    alt="Manege Duikse Hoef - Pensionstalling"
                    fill
                    className="object-cover"
                  />
                </div>
                <motion.div
                  className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-orange-500"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  <Shield className="h-5 w-5 text-white" />
                </motion.div>
              </div>
              <h3
                className={`mb-4 text-2xl font-bold ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-900'
                }`}
              >
                Pensionstalling
              </h3>
              <p
                className={`mb-6 flex-grow ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-600'
                }`}
              >
                Half pension voor je paard met moderne faciliteiten
              </p>
              <Link href="/pensionstalling" className="mt-auto">
                <motion.button
                  className="btn-kersttrui w-full rounded-xl px-6 py-3 font-semibold"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Bekijk meer</span>
                </motion.button>
              </Link>
            </motion.div>

            {/* Buitenritten */}
            <motion.div
              className="group flex h-full flex-col text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative mb-6">
                <div className="h-64 w-full overflow-hidden rounded-2xl transition-all duration-300 group-hover:shadow-xl">
                  <Image
                    src="/buitenrit-nature.jpg"
                    alt="Manege Duikse Hoef - Buitenritten"
                    fill
                    className="object-cover"
                  />
                </div>
                <motion.div
                  className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-green-500"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  <Users className="h-5 w-5 text-white" />
                </motion.div>
              </div>
              <h3
                className={`mb-4 text-2xl font-bold ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-900'
                }`}
              >
                Buitenritten
              </h3>
              <p
                className={`mb-6 flex-grow ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-600'
                }`}
              >
                Buitenritten boeken is niet meer mogelijk. Bedankt voor alle mooie ritten samen.
              </p>
              <Link href="/buitenritten" className="mt-auto">
                <motion.button
                  className="w-full rounded-xl bg-gradient-to-r from-stone-500 to-stone-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:from-stone-600 hover:to-stone-700 hover:shadow-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Niet meer mogelijk
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Uitgebreide Faciliteiten Sectie */}
      <section
        className={`relative py-20 ${
          isFeestdagenHero
            ? 'z-30 overflow-visible bg-transparent'
            : 'overflow-hidden bg-white'
        }`}
      >
        {isFeestdagenHero && <KerstslingerBar placement="top" />}
        {/* Background Elements */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute h-3 w-3 rounded-full opacity-30 ${
                isFeestdagenHero ? 'bg-white' : 'bg-emerald-300'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -25, 0],
                x: [0, Math.random() * 15 - 7.5, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="mb-6 inline-flex items-center gap-3"
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <Shield className={`h-10 w-10 ${isFeestdagenHero ? 'text-white' : 'text-pink-600'}`} />
              <h2
                className={`text-4xl font-bold md:text-5xl ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-900'
                }`}
              >
                Onze{' '}
                <span className={isFeestdagenHero ? 'text-white' : 'text-pink-600'}>
                  Top Faciliteiten
                </span>
              </h2>
              <Award className={`h-10 w-10 ${isFeestdagenHero ? 'text-white' : 'text-pink-600'}`} />
            </motion.div>
            <p
              className={`mx-auto max-w-3xl text-xl ${
                isFeestdagenHero ? 'text-white' : 'text-gray-600'
              }`}
            >
              Alles wat je paard nodig heeft op één prachtige locatie in Loon op Zand
            </p>
          </motion.div>

          {/* Facilities Grid */}
          <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Binnenbak */}
            <motion.div
              className="rounded-2xl bg-white p-6 shadow-xl transition-all duration-500 hover:shadow-2xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">🏟️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Binnenbak</h3>
              <p className="text-gray-600 text-sm">20 x 40 meter met fijne bodem - perfect voor alle weersomstandigheden</p>
            </motion.div>

            {/* Buitenbak */}
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">🌞</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Buitenbak</h3>
              <p className="text-gray-600 text-sm">20 x 60 meter - altijd goed te rijden, het hele jaar door</p>
            </motion.div>

            {/* Longeercirkel */}
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">⭕</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Longeercirkel</h3>
              <p className="text-gray-600 text-sm">Ruime longeercirkel, gedraineerd en met houten omheining</p>
            </motion.div>

            {/* Stallen */}
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Stallen</h3>
              <p className="text-gray-600 text-sm">3 x 3 meter, licht en goed geventileerd voor optimaal comfort</p>
            </motion.div>

            {/* Zadelkamer */}
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-4xl">🔐</div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Beveiligd door</span>
                  <div className="w-20 h-8 bg-blue-600 rounded flex items-center justify-center">
                    <span className="text-xs font-bold text-white text-center">BLICON SECURITY</span>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Zadelkamer</h3>
              <p className="text-gray-600 text-sm">Afgesloten en beveiligde zadelkamer met ruime, persoonlijke zadelkast en meldkamerbeveiliging</p>
            </motion.div>

            {/* Paddocks */}
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Paddocks</h3>
              <p className="text-gray-600 text-sm">Veilige paddocks, goed omheind, met hooi op de paddock</p>
            </motion.div>

            {/* Weidegang */}
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Weidegang</h3>
              <p className="text-gray-600 text-sm">Zomer weidegang, in de winter dagelijks paddock in groepsverband</p>
            </motion.div>

            {/* Afspuitplaatsen */}
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">🚿</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Afspuitplaatsen</h3>
              <p className="text-gray-600 text-sm">2 afspuitplaatsen én een solarium voor optimale verzorging</p>
            </motion.div>

            {/* Boslocatie */}
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">🌲</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Boslocatie</h3>
              <p className="text-sm text-gray-600 text-sm">Direct aan het bos - je stapt zó op voor een heerlijke buitenrit</p>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Google Reviews Carousel Section */}
      <section
        className={`relative py-20 ${
          isFeestdagenHero
            ? 'z-30 overflow-visible bg-transparent'
            : 'overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50'
        }`}
      >
        {isFeestdagenHero && <KerstslingerBar placement="top" />}
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-3 mb-6"
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <Star
                className={`h-10 w-10 ${isFeestdagenHero ? 'text-white' : 'text-blue-600'}`}
              />
              <h2
                className={`text-4xl font-bold md:text-5xl ${
                  isFeestdagenHero ? 'text-white' : 'text-gray-900'
                }`}
              >
                Wat Onze{' '}
                <span className={isFeestdagenHero ? 'text-white' : 'text-blue-600'}>
                  Ruiters
                </span>{' '}
                Zeggen
              </h2>
              <Star
                className={`h-10 w-10 ${isFeestdagenHero ? 'text-white' : 'text-blue-600'}`}
              />
            </motion.div>
            <p
              className={`mx-auto max-w-3xl text-xl ${
                isFeestdagenHero ? 'text-white' : 'text-gray-600'
              }`}
            >
              Echte verhalen van echte mensen - lees onze Google Reviews
            </p>
          </motion.div>

          {/* Scrolling Reviews Container */}
          <div className="relative">
            {/* Gradient Overlays - alleen aan de zijkanten */}
            <div
              className={`pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-32 bg-gradient-to-r to-transparent ${
                isFeestdagenHero ? 'from-[#143221]' : 'from-gray-50'
              }`}
            />
            <div
              className={`pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-32 bg-gradient-to-l to-transparent ${
                isFeestdagenHero ? 'from-[#143221]' : 'from-gray-50'
              }`}
            />
            
            {/* Google Reviews Endless Scroll */}
            <GoogleReviews 
              placeId={process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID || ""}
              apiKey={process.env.NEXT_PUBLIC_GOOGLE_API_KEY || ""}
            />
          </div>

        </div>
      </section>

    </>
  )
}