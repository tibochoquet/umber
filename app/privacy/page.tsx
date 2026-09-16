import type { Metadata } from "next";
import LegalPage from "../../components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Privacyverklaring — Umber",
  description:
    "Privacyverklaring van Umber: welke persoonsgegevens ik verwerk als je contact opneemt of we samenwerken, hoe lang ik ze bewaar en welke rechten je hebt.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacyverklaring"
      languageNote="This privacy statement is written in Dutch. The Dutch text is leading."
      metaLine="Laatst gewijzigd: 16 september 2026"
      lastUpdated="2026-09-16"
    >
      <section>
        <h2 className="text-xl sm:text-2xl">Wie ik ben</h2>
        <div className="mt-4 space-y-4">
          <p>Umber Studio is de handelsnaam waaronder ik werk.</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-ink-faint">
            <li>KVK: 99864819</li>
            <li>BTW-id: NL004426224B17</li>
            <li>E-mail: tibo.choquet@gmail.com</li>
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
              Belastingdienst dat voorschrijft.
            </li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">Delen met anderen</h2>
        <div className="mt-4 space-y-4">
          <p>
            Ik verkoop of verhuur je gegevens niet. Ik deel ze alleen met partijen die nodig zijn om mijn werk te
            doen: de hostingpartij van deze site, mijn e-mailprovider, en mijn boekhouding. Zij verwerken die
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
