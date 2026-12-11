import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Algemene voorwaarden | Manege Duikse Hoef',
  description:
    'Algemene voorwaarden van Manege Duikse Hoef voor websitegebruik en diensten.',
}

export default function AlgemeneVoorwaardenPage() {
  const jaar = new Date().getFullYear()

  return (
    <div className="min-h-screen bg-white pb-20 pt-32 text-gray-800">
      <article className="mx-auto max-w-3xl px-6">
        <h1 className="mb-2 text-3xl font-bold text-gray-900 md:text-4xl">
          Algemene voorwaarden
        </h1>
        <p className="mb-10 text-sm text-gray-500">
          Manege Duikse Hoef · Laatst bijgewerkt: {jaar}
        </p>

        <div className="space-y-8 leading-relaxed text-gray-700">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">1. Algemeen</h2>
            <p>
              Deze voorwaarden zijn van toepassing op het gebruik van de website
              manegeduiksehoef.nl en op diensten van Manege Duikse Hoef (Duiksehoef 6,
              5175 PG Loon op Zand), tenzij schriftelijk anders is overeengekomen.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              2. Informatie op de website
            </h2>
            <p>
              Wij streven naar juiste en actuele informatie. Prijzen, beschikbaarheid
              en overige gegevens kunnen wijzigen. Aan de inhoud van de website kunnen
              geen rechten worden ontleend, tenzij schriftelijk bevestigd.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">3. Diensten</h2>
            <p>
              Voor pensionstalling en overige diensten gelden aparte afspraken. Een
              overeenkomst komt tot stand nadat wij uw aanvraag schriftelijk of per
              e-mail hebben bevestigd. Huisregels, veiligheidseisen en tarieven maken
              deel uit van die overeenkomst.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">4. Veiligheid</h2>
            <p>
              Omgaan met paarden brengt risico&apos;s met zich mee. Bezoekers en klanten
              dienen instructies van ons personeel op te volgen en zich te houden aan
              de huisregels op het terrein.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">5. Aansprakelijkheid</h2>
            <p>
              Voor zover de wet dat toelaat, zijn wij niet aansprakelijk voor schade die
              voortvloeit uit het gebruik van de website of uit omstandigheden buiten
              onze redelijke controle. Voor diensten op locatie gelden de overeenkomst
              en het toepasselijke recht.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              6. Intellectueel eigendom
            </h2>
            <p>
              Teksten, foto&apos;s en overige content op deze website zijn eigendom van
              Manege Duikse Hoef of van de rechtmatige rechthebbenden. Overname zonder
              voorafgaande toestemming is niet toegestaan.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">7. Privacy</h2>
            <p>
              De verwerking van persoonsgegevens is beschreven in onze{' '}
              <Link href="/privacy" className="text-[#143221] underline">
                privacyverklaring
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">8. Toepasselijk recht</h2>
            <p>
              Op deze voorwaarden is Nederlands recht van toepassing. Geschillen worden
              voorgelegd aan de bevoegde rechter in Nederland.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">9. Contact</h2>
            <p>
              Vragen? Mail{' '}
              <a href="mailto:info@manegeduiksehoef.nl" className="text-[#143221] underline">
                info@manegeduiksehoef.nl
              </a>{' '}
              of bel{' '}
              <a href="tel:+31683013509" className="text-[#143221] underline">
                +31 6 83 01 35 09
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
          <Link href="/cookies" className="underline hover:text-gray-800">
            Cookiebeleid
          </Link>
        </p>
      </article>
    </div>
  )
}
