import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacyverklaring | Manege Duikse Hoef',
  description:
    'Privacyverklaring van Manege Duikse Hoef volgens de AVG. Informatie over verwerking van persoonsgegevens.',
}

export default function PrivacyPage() {
  const jaar = new Date().getFullYear()

  return (
    <div className="min-h-screen bg-white pb-20 pt-32 text-gray-800">
      <article className="mx-auto max-w-3xl px-6">
        <h1 className="mb-2 text-3xl font-bold text-gray-900 md:text-4xl">
          Privacyverklaring
        </h1>
        <p className="mb-10 text-sm text-gray-500">
          Manege Duikse Hoef · Laatst bijgewerkt: {jaar}
        </p>

        <div className="space-y-8 leading-relaxed text-gray-700">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">1. Wie zijn wij?</h2>
            <p>
              Manege Duikse Hoef, Duiksehoef 6, 5175 PG Loon op Zand
              (&ldquo;wij&rdquo;), is verwerkingsverantwoordelijke in de zin van de
              Algemene Verordening Gegevensbescherming (AVG) voor de verwerking van
              persoonsgegevens via deze website en in het kader van onze diensten.
            </p>
            <p>
              E-mail:{' '}
              <a href="mailto:info@manegeduiksehoef.nl" className="text-[#143221] underline">
                info@manegeduiksehoef.nl
              </a>
              <br />
              Telefoon:{' '}
              <a href="tel:+31683013509" className="text-[#143221] underline">
                +31 6 83 01 35 09
              </a>
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              2. Welke persoonsgegevens verwerken wij?
            </h2>
            <p>Afhankelijk van uw contact met ons kunnen wij verwerken:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Naam en contactgegevens (e-mailadres, telefoonnummer, adres)</li>
              <li>Inhoud van berichten via contactformulier, e-mail of telefoon</li>
              <li>
                Gegevens die nodig zijn voor pensionstalling of andere diensten
                (indien van toepassing)
              </li>
              <li>
                Technische gegevens bij websitebezoek (zoals IP-adres, browsertype),
                voor zover nodig voor beveiliging, hosting of analyse
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              3. Doeleinden en grondslagen
            </h2>
            <p>Wij verwerken persoonsgegevens voor:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                het beantwoorden van vragen en aanvragen (toestemming of
                gerechtvaardigd belang);
              </li>
              <li>
                het uitvoeren van overeenkomsten, zoals pensionstalling
                (overeenkomst);
              </li>
              <li>
                het veilig en goed laten functioneren van de website
                (gerechtvaardigd belang);
              </li>
              <li>het naleven van wettelijke verplichtingen (wettelijke plicht).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">4. Bewaartermijn</h2>
            <p>
              Persoonsgegevens worden niet langer bewaard dan noodzakelijk voor het
              doel waarvoor zij zijn verzameld, of zolang de wet dat voorschrijft.
              Contactberichten bewaren wij doorgaans tot de afhandeling is afgerond,
              plus een redelijke nazorgperiode. Administratieve gegevens voor diensten
              bewaren wij conform wettelijke bewaartermijnen.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">5. Delen met derden</h2>
            <p>
              Wij verkopen uw gegevens niet. Gegevens kunnen worden gedeeld met
              verwerkers die ons ondersteunen (bijvoorbeeld hosting of e-mail), uitsluitend
              voor hun taak. Met hen maken wij afspraken over geheimhouding en
              beveiliging. Gegevens kunnen ook worden gedeeld indien dat wettelijk
              verplicht is.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">6. Beveiliging</h2>
            <p>
              Wij treffen passende technische en organisatorische maatregelen om
              persoonsgegevens te beschermen tegen verlies of onrechtmatige verwerking.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">7. Uw rechten</h2>
            <p>Op grond van de AVG heeft u onder meer recht op:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>inzage in uw persoonsgegevens;</li>
              <li>rectificatie of verwijdering;</li>
              <li>beperking van de verwerking;</li>
              <li>bezwaar tegen verwerking;</li>
              <li>dataportabiliteit, waar van toepassing;</li>
              <li>intrekking van toestemming, indien verwerking daarop berust.</li>
            </ul>
            <p>
              U kunt een verzoek indienen via{' '}
              <a href="mailto:info@manegeduiksehoef.nl" className="text-[#143221] underline">
                info@manegeduiksehoef.nl
              </a>
              . Bent u het niet eens met onze afhandeling, dan kunt u een klacht
              indienen bij de Autoriteit Persoonsgegevens (
              <a
                href="https://www.autoriteitpersoonsgegevens.nl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#143221] underline"
              >
                autoriteitpersoonsgegevens.nl
              </a>
              ).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">8. Cookies</h2>
            <p>
              Informatie over cookies staat in ons{' '}
              <Link href="/cookies" className="text-[#143221] underline">
                cookiebeleid
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">9. Wijzigingen</h2>
            <p>
              Deze privacyverklaring kan worden aangepast. De actuele versie staat op
              deze pagina.
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm text-gray-500">
          <Link href="/cookies" className="underline hover:text-gray-800">
            Cookiebeleid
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
