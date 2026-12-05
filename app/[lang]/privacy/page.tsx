import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LegalPage from "../../../components/ui/LegalPage";
import { SITE_URL } from "../../../lib/site-url";

export const metadata: Metadata = {
  title: "Privacyverklaring — Umber",
  description:
    "Privacyverklaring van Umber: welke persoonsgegevens ik verwerk als je contact opneemt of we samenwerken, hoe lang ik ze bewaar en welke rechten je hebt.",
  // Alleen in het Nederlands, dus één canonical en geen hreflang:
  // de Engelse kant stuurt hierheen door.
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  // De juridische tekst bestaat alleen in het Nederlands en is leidend;
  // een vertaling ernaast zou onduidelijk maken welke geldt.
  if (lang !== "nl") redirect("/privacy");

  return (
    <LegalPage
      title="Privacyverklaring"
      languageNote="This privacy statement is written in Dutch. The Dutch text is leading."
      metaLine="Laatst gewijzigd: 19 november 2026"
      lastUpdated="2026-11-19"
    >
      <section>
        <h2 className="text-xl sm:text-2xl">Wie ik ben</h2>
        <div className="mt-4 space-y-4">
          <p>Umber Studio is de handelsnaam waaronder ik werk.</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-ink-faint">
            <li>KVK: 99864819</li>
            <li>BTW-id: NL004426224B17</li>
            <li>E-mail: tibo@umberstudio.nl</li>
            <li>Adres: Zwembadweg 29, 5491 TE Sint-Oedenrode</li>
          </ul>
          <p>Ik ben verwerkingsverantwoordelijke voor de gegevens die hieronder beschreven staan.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">Wanneer ik gegevens verwerk</h2>
        <div className="mt-4 space-y-4">
          <p>
            Deze website heeft geen contactformulier, geen account, geen nieuwsbrief en geen webshop. Je kunt de
            site volledig bekijken zonder iets achter te laten.
          </p>
          <p>
            Ik verwerk pas persoonsgegevens op het moment dat je zelf contact opneemt, via e-mail of telefoon, of
            wanneer we samen aan een opdracht werken.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">Welke gegevens en waarom</h2>
        <div className="mt-4 space-y-4">
          <p>
            <strong className="text-ink">Als je contact opneemt.</strong> Wat je zelf in je bericht zet: doorgaans
            je naam, e-mailadres of telefoonnummer, je bedrijfsnaam en wat je vraag of project inhoudt. Ik gebruik
            dat om je vraag te beantwoorden en, als het tot een opdracht komt, om die uit te voeren. Grondslag: het
            uitvoeren van een overeenkomst of de stappen daaraan voorafgaand.
          </p>
          <p>
            <strong className="text-ink">Als we samenwerken.</strong> De gegevens die nodig zijn om te factureren
            en de opdracht uit te voeren: bedrijfsgegevens, factuuradres, KVK- en btw-nummer, en de inhoud van onze
            correspondentie. Grondslag: uitvoering van de overeenkomst en een wettelijke administratieplicht.
          </p>
          <p>E-mail gaat rechtstreeks naar mijn eigen mailbox. Er zit geen formulierdienst of tussenpartij tussen.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">Hosting en technische logs</h2>
        <div className="mt-4 space-y-4">
          <p>
            De website draait bij Vercel. Zoals elke webserver legt Vercel technische gegevens vast over verzoeken
            aan de site, waaronder IP-adres, opgevraagde pagina, tijdstip en browsertype. Dat is nodig om de site
            te kunnen leveren en beveiligen. Vercel treedt daarbij op als verwerker.
          </p>
          <p>Grondslag: gerechtvaardigd belang bij een werkende en beveiligde website.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">Statistieken</h2>
        <div className="mt-4 space-y-4">
          <p>
            Ik gebruik Vercel Analytics om te zien hoeveel mensen de site bezoeken en welke pagina&apos;s ze
            bekijken. Deze statistieken zijn cookieloos en worden geaggregeerd: er worden geen profielen opgebouwd
            en bezoeken zijn niet herleidbaar tot een individuele persoon.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">Cookies</h2>
        <div className="mt-4 space-y-4">
          <p>
            Deze site plaatst geen cookies en gebruikt geen lokale opslag in je browser. Er zijn geen trackers,
            geen advertentienetwerken en geen social media-pixels. Daarom is er ook geen cookiemelding.
          </p>
          <p>Lettertypen en video&apos;s worden vanaf mijn eigen server geladen, niet vanaf een externe dienst.</p>
        </div>
      </section>


      <section>
        <h2 className="text-xl sm:text-2xl">Als je een boek koopt in de shop</h2>
        <div className="mt-4 space-y-4">
          <p>
            Koop je een digitaal product via umberstudio.nl/shop, dan worden er drie partijen ingeschakeld. Welke
            gegevens daarbij horen en waarom, staat hieronder.
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-ink-faint">
            <li>
              <strong className="text-ink">Stripe</strong> handelt de betaling af. Je vult je e-mailadres en je
              betaalgegevens in bij Stripe, niet bij mij. Ik zie je naam, je e-mailadres, het bedrag en of de
              betaling is gelukt. Je rekeningnummer, pincode en kaartnummer krijg ik niet te zien. Stripe is
              zelfstandig verwerkingsverantwoordelijke voor de betaling; hun verklaring staat op stripe.com/privacy.
              Grondslag: uitvoering van de koopovereenkomst.
            </li>
            <li>
              <strong className="text-ink">Resend</strong> verstuurt de mail met je downloadlink en, als je dat
              invult, een tweede mail naar het adres van degene die het boek cadeau krijgt. Daarvoor is alleen
              het e-mailadres nodig. Grondslag: uitvoering van de koopovereenkomst.
            </li>
            <li>
              <strong className="text-ink">Vercel Blob</strong> bewaart het bestand zelf en een kleine notitie per
              bestelling: het Stripe-sessienummer, het e-mailadres, het bedrag en de datum. Die notitie is nodig
              om te voorkomen dat je hetzelfde boek twee keer toegestuurd krijgt, en om je later een nieuwe link te
              kunnen sturen.
            </li>
          </ul>
          <p>
            Het e-mailadres van de koper kan klein in de voettekst van het geleverde PDF-bestand staan. Dat is
            bedoeld om doorverspreiden te ontmoedigen en staat alleen in jouw eigen exemplaar.
          </p>
          <p>
            Vul je bij het afrekenen een tweede e-mailadres in om het boek cadeau te doen, vraag die persoon daar
            dan even toestemming voor. Ik gebruik dat adres alleen om het boek te sturen, en voor niets anders.
          </p>
          <p>
            Ik gebruik je e-mailadres na de aankoop niet om je nieuwsbrieven of reclame te sturen. Je krijgt alleen
            mail over je eigen bestelling.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">Hoe lang ik gegevens bewaar</h2>
        <div className="mt-4 space-y-4">
          <ul className="list-disc space-y-2 pl-5 marker:text-ink-faint">
            <li>
              <strong className="text-ink">Correspondentie die niet tot een opdracht leidt:</strong> tot twee jaar
              na het laatste contact.
            </li>
            <li>
              <strong className="text-ink">Correspondentie rond een opdracht:</strong> tot twee jaar na afronding
              van de opdracht.
            </li>
            <li>
              <strong className="text-ink">Facturen en administratie:</strong> zeven jaar, omdat de
              Belastingdienst dat voorschrijft. Dit geldt ook voor de verkoop van een boek.
            </li>
            <li>
              <strong className="text-ink">De notitie per bestelling in de shop:</strong> zolang je downloadlink
              geldig is en daarna nog tot een jaar na je aankoop, zodat ik je kan helpen als je het bestand
              kwijt bent.
            </li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">Delen met anderen</h2>
        <div className="mt-4 space-y-4">
          <p>
            Ik verkoop of verhuur je gegevens niet. Ik deel ze alleen met partijen die nodig zijn om mijn werk te
            doen: de hostingpartij van deze site, mijn e-mailprovider, mijn boekhouding, en bij een aankoop in de
            shop ook Stripe, Resend en Vercel Blob zoals hierboven beschreven. Zij verwerken die
            gegevens in mijn opdracht en mogen ze niet voor eigen doeleinden gebruiken.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">Beveiliging</h2>
        <div className="mt-4 space-y-4">
          <p>
            Ik neem redelijke maatregelen om je gegevens te beschermen, waaronder versleuteld verkeer naar deze
            website en tweestapsverificatie op de accounts waar jouw gegevens staan.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">Je rechten</h2>
        <div className="mt-4 space-y-4">
          <p>
            Je mag me vragen welke gegevens ik van je heb, ze laten corrigeren of laten verwijderen, en bezwaar
            maken tegen de verwerking. Stuur daarvoor een mail naar het adres bovenaan deze pagina. Ik reageer
            binnen vier weken.
          </p>
          <p>
            Ben je het oneens met hoe ik met je gegevens omga, dan kun je een klacht indienen bij de Autoriteit
            Persoonsgegevens.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">Wijzigingen</h2>
        <div className="mt-4 space-y-4">
          <p>
            Als deze site verandert en er andere gegevens verwerkt worden, pas ik deze verklaring aan en wijzig ik
            de datum bovenaan.
          </p>
        </div>
      </section>
    </LegalPage>
  );
}
