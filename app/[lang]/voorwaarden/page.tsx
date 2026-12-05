import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LegalPage from "../../../components/ui/LegalPage";
import { SITE_URL } from "../../../lib/site-url";

export const metadata: Metadata = {
  title: "Algemene voorwaarden — Umber",
  description:
    "Algemene voorwaarden van Umber voor offertes, opdrachten en de samenwerking met opdrachtgevers.",
  // Alleen in het Nederlands, dus één canonical en geen hreflang:
  // de Engelse kant stuurt hierheen door.
  alternates: { canonical: `${SITE_URL}/voorwaarden` },
};

export default async function VoorwaardenPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  // De juridische tekst bestaat alleen in het Nederlands en is leidend;
  // een vertaling ernaast zou onduidelijk maken welke geldt.
  if (lang !== "nl") redirect("/voorwaarden");

  return (
    <LegalPage
      title="Algemene voorwaarden"
      languageNote="These terms are written in Dutch. The Dutch text is leading."
      metaLine="Versie 1.1, geldig vanaf 19 november 2026"
      lastUpdated="2026-11-19"
    >
      <section>
        <h2 className="text-xl sm:text-2xl">1. Wie ik ben en waar dit over gaat</h2>
        <div className="mt-4 space-y-4">
          <p>
            Umber Studio, gevestigd aan de Zwembadweg 29 te Sint-Oedenrode, KVK 99864819, BTW-id
            NL004426224B17, hierna &quot;ik&quot; of &quot;Umber&quot;. &quot;Je&quot; of &quot;klant&quot; is
            de partij die mij een opdracht geeft.
          </p>
          <p>
            Deze voorwaarden gelden voor elke offerte, opdracht en overeenkomst, tenzij we schriftelijk iets
            anders afspreken. Koop je een digitaal product in de shop, dan gelden de artikelen 1 en 14 tot en
            met 18, waarbij artikel 18 voorgaat als het iets anders regelt. Afwijkingen gelden alleen als ik ze per mail heb bevestigd. Eigen
            inkoopvoorwaarden van de klant wijs ik hierbij van de hand.
          </p>
          <p>Deze voorwaarden zijn geschreven voor zakelijke opdrachtgevers.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">2. Offerte en opdracht</h2>
        <div className="mt-4 space-y-4">
          <p>Offertes zijn dertig dagen geldig en vrijblijvend tot je ze accepteert.</p>
          <p>
            De opdracht komt tot stand zodra je de offerte per mail bevestigt. In de offerte staat wat ik lever,
            tegen welke prijs, en binnen welke indicatieve termijn.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">3. Prijzen</h2>
        <div className="mt-4 space-y-4">
          <p>Alle prijzen zijn exclusief btw, tenzij anders vermeld.</p>
          <p>Prijzen op de website zijn richtprijzen. De prijs in de offerte geldt.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">4. Betaling</h2>
        <div className="mt-4 space-y-4">
          <ul className="list-disc space-y-2 pl-5 marker:text-ink-faint">
            <li>50% van het offertebedrag betaal je vooraf. Ik begin met werken zodra die betaling binnen is.</li>
            <li>Het restant betaal je bij oplevering.</li>
            <li>Betaaltermijn: veertien dagen na factuurdatum.</li>
          </ul>
          <p>
            Betaal je niet op tijd, dan mag ik het werk opschorten en ben je de wettelijke handelsrente
            verschuldigd. Buitengerechtelijke incassokosten komen voor jouw rekening.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">5. Uitvoering en planning</h2>
        <div className="mt-4 space-y-4">
          <p>
            Ik voer de opdracht naar beste kunnen uit. Genoemde doorlooptijden zijn indicatief en gaan in vanaf
            het moment dat de aanbetaling binnen is én ik alle materialen heb die ik nodig heb. Ze zijn geen
            fatale termijnen.
          </p>
          <p>Ik mag onderdelen door derden laten uitvoeren. Ik blijf je aanspreekpunt.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">6. Wat ik van jou nodig heb</h2>
        <div className="mt-4 space-y-4">
          <p>
            Je levert op tijd aan wat nodig is: teksten, beeldmateriaal, merkrichtlijnen, producttoegang, en
            feedback binnen een redelijke termijn. Loopt dat vertraging op, dan schuift de planning mee.
          </p>
          <p>
            Je staat ervoor in dat materiaal dat je aanlevert gebruikt mag worden en geen rechten van anderen
            schendt. Ontstaat daarover toch een claim, dan draag jij die.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">7. Feedback en revisies</h2>
        <div className="mt-4 space-y-4">
          <p>
            Bij elke opdracht horen twee feedbackrondes, tenzij de offerte iets anders vermeldt. Een ronde is
            één gebundelde set opmerkingen.
          </p>
          <p>Verdere aanpassingen offreer ik apart, tegen mijn dan geldende uurtarief.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">8. Meerwerk</h2>
        <div className="mt-4 space-y-4">
          <p>
            Werk dat buiten de afgesproken opdracht valt, offreer ik vooraf. Ik begin er pas aan als je die
            offerte per mail hebt bevestigd. Onder meerwerk valt onder andere: extra deliverables, een
            koerswijziging in het concept nadat een richting is goedgekeurd, en aanpassingen die voortkomen uit
            gewijzigde wensen van jouw kant.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">9. Oplevering</h2>
        <div className="mt-4 space-y-4">
          <p>
            Ik lever op zoals in de offerte beschreven. Je hebt tien werkdagen om te controleren of het klopt
            met wat is afgesproken. Hoor ik binnen die termijn niets, dan geldt het werk als geaccepteerd.
          </p>
          <p>Bij websites betekent oplevering: live en werkend op het afgesproken domein.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">10. Rechten op het werk</h2>
        <div className="mt-4 space-y-4">
          <p>
            De rechten op het opgeleverde werk gaan naar jou over zodra je alles hebt betaald. Tot dat moment
            blijven ze bij mij.
          </p>
          <p>
            Voor websites geldt hetzelfde voor de broncode: die krijg je bij de laatste betaling, en je kunt er
            daarna vrij mee verder, met of zonder mij.
          </p>
          <p>
            Twee dingen blijven van mij: de bouwblokken, componenten en werkwijzen die ik zelf heb ontwikkeld en
            breder gebruik, en de licenties op software van derden. Voor die bouwblokken krijg je een
            onbeperkt gebruiksrecht binnen het opgeleverde werk. Je mag ze niet los doorverkopen of als eigen
            product aanbieden.
          </p>
          <p>Concepten, schetsen en versies die niet zijn opgeleverd blijven van mij.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">11. Gebruik van AI</h2>
        <div className="mt-4 space-y-4">
          <p>
            Ik gebruik generatieve AI-tools bij het maken van beeld, video, tekst en code. Op puur machinaal
            gegenereerd materiaal rust naar huidig Nederlands recht mogelijk geen auteursrecht. Dat betekent dat
            ik voor dat deel niet kan garanderen dat je anderen kunt verbieden vergelijkbaar materiaal te
            gebruiken.
          </p>
          <p>
            Ik zorg er wel voor dat wat ik oplever geen herkenbare inbreuk maakt op werk of merken van anderen,
            en ik vertel je welke onderdelen op deze manier tot stand zijn gekomen als je daarnaar vraagt.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">12. Portfolio</h2>
        <div className="mt-4 space-y-4">
          <p>
            Ik mag het werk dat ik voor je maak tonen in mijn portfolio, op deze website en op sociale media,
            inclusief je bedrijfsnaam en logo.
          </p>
          <p>Daarbij geldt:</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-ink-faint">
            <li>Werk dat nog niet openbaar is, toon ik pas na livegang of publicatie.</li>
            <li>Cijfers over jouw bedrijf publiceer ik alleen als je die vrijgeeft.</li>
            <li>Wil je dit niet, laat het dan weten voordat de opdracht start, dan leg ik dat vast in de offerte.</li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">13. Annulering</h2>
        <div className="mt-4 space-y-4">
          <p>
            Zeg je de opdracht af nadat die is bevestigd, dan blijft de aanbetaling staan als vergoeding voor
            gereserveerde tijd. Is er op dat moment al meer werk verricht dan de aanbetaling dekt, dan
            factureer ik het meerdere naar rato.
          </p>
          <p>
            Ik mag de opdracht beëindigen als je ondanks herinnering niet betaalt, of als de samenwerking
            redelijkerwijs niet voortgezet kan worden. Werk dat tot dan is verricht, factureer ik.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">14. Aansprakelijkheid</h2>
        <div className="mt-4 space-y-4">
          <p>
            Mijn aansprakelijkheid is beperkt tot het bedrag dat voor de betreffende opdracht is gefactureerd,
            met een maximum van 5.000 euro per gebeurtenis.
          </p>
          <p>
            Ik ben niet aansprakelijk voor gevolgschade, waaronder gederfde omzet, gemiste besparingen,
            reputatieschade of verlies van gegevens.
          </p>
          <p>Deze beperkingen gelden niet bij opzet of bewuste roekeloosheid van mijn kant.</p>
          <p>Klachten meld je binnen dertig dagen nadat je het probleem hebt ontdekt.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">15. Overmacht</h2>
        <div className="mt-4 space-y-4">
          <p>
            Kan ik door omstandigheden buiten mijn invloed niet leveren, dan schuift de verplichting op zolang
            die situatie duurt. Duurt het langer dan zestig dagen, dan mogen we allebei de overeenkomst
            beëindigen, waarbij verricht werk wordt afgerekend.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">16. Vertrouwelijkheid</h2>
        <div className="mt-4 space-y-4">
          <p>
            Wat je me vertelt over je bedrijf houd ik voor me, ook na afloop van de opdracht. Dit geldt niet
            voor informatie die al openbaar is, en niet voor het tonen van het werk zelf zoals beschreven in
            artikel 12.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">17. Recht en geschillen</h2>
        <div className="mt-4 space-y-4">
          <p>Op deze voorwaarden en op elke overeenkomst is Nederlands recht van toepassing.</p>
          <p>
            Komen we er samen niet uit, dan leggen we het geschil voor aan de bevoegde rechter in het
            arrondissement Oost-Brabant.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl">18. Digitale producten in de shop</h2>
        <div className="mt-4 space-y-4">
          <p>
            Dit artikel gaat over de boeken en andere digitale bestanden die je koopt via umberstudio.nl/shop.
            Koop je als consument, dan heb je de rechten die hieronder staan; die rechten kunnen niet door de
            andere artikelen worden beperkt.
          </p>
          <p>
            <strong>Prijs en betaling.</strong> De prijs die bij het product staat is de totaalprijs in euro&apos;s,
            inclusief btw. Er komen geen verzend- of andere kosten bij. Je betaalt via Stripe, met iDEAL of je
            kaart. Ik ontvang je rekeningnummer en kaartgegevens niet.
          </p>
          <p>
            <strong>Levering.</strong> Je krijgt direct na je betaling een e-mail met een downloadlink. Die link
            blijft zestig dagen werken. Ben je hem kwijt, dan vraag je via de pagina &quot;Link kwijt?&quot; een
            nieuwe aan met het e-mailadres waarmee je hebt besteld. Komt de mail niet aan, mail me dan; ik stuur
            het bestand met de hand.
          </p>
          <p>
            <strong>Herroepingsrecht en het afstand doen daarvan.</strong> Bij een digitaal product dat je meteen
            krijgt geldt een uitzondering op het wettelijke herroepingsrecht van veertien dagen. Daarom vink je
            bij het afrekenen aan dat je het product direct wilt ontvangen en dat je daarmee je herroepingsrecht
            verliest. Zonder dat vinkje kun je niet afrekenen. Vink je het aan en is het bestand geleverd, dan
            kun je de koop niet meer herroepen.
          </p>
          <p>
            <strong>Wat je met het bestand mag doen.</strong> Je koopt één exemplaar voor jezelf, of om cadeau te
            geven aan één persoon. Je mag het uitprinten en op je eigen apparaten zetten zo vaak je wilt. Je mag
            het niet doorverkopen, openbaar maken of verspreiden, en niet uploaden naar een plek waar anderen
            het kunnen downloaden.
          </p>
          <p>
            <strong>Geen advies op maat.</strong> De boeken leggen uit en geven voorbeelden. Ze zijn geen
            financieel, juridisch of medisch advies. Apps van derden, zoals Gemini of ChatGPT, veranderen
            bovendien snel; ik kan niet garanderen dat elke knop er morgen nog hetzelfde uitziet.
          </p>
          <p>
            <strong>Klacht of probleem.</strong> Werkt iets niet, mail dan naar tibo@umberstudio.nl. Ik reageer
            binnen twee werkdagen. Komen we er samen niet uit, dan kun je als consument ook terecht bij de
            Europese geschillencommissie via ec.europa.eu/consumers/odr.
          </p>
        </div>
      </section>
    </LegalPage>
  );
}
