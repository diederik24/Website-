import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cookiebeleid | Manege Duikse Hoef',
  description:
    'Cookiebeleid van Manege Duikse Hoef. Informatie over cookies volgens de Nederlandse privacy- en cookiewetgeving.',
}

export default function CookiesPage() {
  const jaar = new Date().getFullYear()

  return (
    <div className="min-h-screen bg-white pb-20 pt-32 text-gray-800">
      <article className="mx-auto max-w-3xl px-6">
        <h1 className="mb-2 text-3xl font-bold text-gray-900 md:text-4xl">
          Cookiebeleid
        </h1>
        <p className="mb-10 text-sm text-gray-500">
          Manege Duikse Hoef · Laatst bijgewerkt: {jaar}
        </p>

        <div className="space-y-8 leading-relaxed text-gray-700">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">1. Wat zijn cookies?</h2>
            <p>
              Cookies zijn kleine tekstbestanden die bij een bezoek aan een website op
              uw apparaat worden geplaatst. Op grond van de Telecommunicatiewet en de
              AVG informeren wij u hierover en vragen wij waar nodig toestemming.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              2. Welke cookies gebruiken wij?
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-gray-900">Noodzakelijke cookies</strong> —
                vereist voor de werking van de website en eventuele beveiligde
                functionaliteit (zoals een beheerderssessie). Deze cookies zijn
                noodzakelijk en vereisen geen toestemming.
              </li>
              <li>
                <strong className="text-gray-900">Analytische cookies</strong> — als
                Google Analytics of een vergelijkbare dienst is ingeschakeld, gebruiken
                wij deze om het gebruik van de website te meten. Voor niet-anonieme of
                niet-privacyvriendelijke analyse vragen wij toestemming, of passen wij
                privacyvriendelijke instellingen toe.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">3. Cookies beheren</h2>
            <p>
              U kunt cookies verwijderen of blokkeren via de instellingen van uw
              browser. Het weigeren van noodzakelijke cookies kan ertoe leiden dat
              delen van de website niet goed werken.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">4. Meer informatie</h2>
            <p>
              Over de verwerking van persoonsgegevens leest u meer in onze{' '}
              <Link href="/privacy" className="text-[#143221] underline">
                privacyverklaring
              </Link>
              . Vragen? Mail{' '}
              <a href="mailto:info@manegeduiksehoef.nl" className="text-[#143221] underline">
                info@manegeduiksehoef.nl
              </a>
              .
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm text-gray-500">
          <Link href="/privacy" className="underline hover:text-gray-800">
            Privacyverklaring
          </Link>
          {' · '}
          <Link href="/algemene-voorwaarden" className="underline hover:text-gray-800">
            Algemene voorwaarden
          </Link>
        </p>
      </article>
    </div>
  )
}
