/**
 * De Nederlandse tekst bij de cases in deze map.
 *
 * De Engelse bestanden blijven de bron: daar staan de feiten, de bronnen
 * en de verantwoording in de commentaren, en daar hangt ook de
 * TODO-controle van index.ts aan. Hier staat alleen de vertaling.
 *
 * Alt-teksten hangen aan de bestandsnaam van het beeld, niet aan de
 * volgorde in de galerij, zodat herschikken de vertaling niet verschuift.
 * Ontbreekt er een, dan blijft de Engelse alt-tekst staan: liever Engels
 * dan geen beschrijving.
 *
 * Niet vertaald: de titels. Dat zijn merk- en projectnamen.
 */
export interface CaseCopy {
  summary: string;
  metaDescription?: string;
  role: string[];
  context: string;
  approach: string;
  outcome: string;
  /** Per bestandsnaam van het galerijbeeld, zonder map en zonder extensie. */
  alts: Record<string, string>;
}

export const casesNl: Record<string, CaseCopy> = {
  "between-real-and-made": {
    summary:
      "Een CMD-afstudeeronderzoek naar hoe generatieve AI verandert hoe mensen muziek ervaren, waarderen en bespreken, gebouwd als een deelnemerservaring in vier delen.",
    role: [
      "Onderzoeksopzet",
      "AI-gegenereerde film",
      "Interactie- en toolontwerp",
      "UX-onderzoek en testen",
      "Webdesign en -development",
    ],
    context:
      "Een CMD-afstudeeronderzoek met de vraag hoe de opkomst van generatieve AI de herkenning, waardering en structurele positie van muziek- en audiovisuele makers beïnvloedt, en wat dat betekent voor hoe we beeld en geluid als “menselijk” ervaren. In plaats van alleen een geschreven scriptie heeft het onderzoek de vorm van een meeslepende deelnemerservaring in vier delen: kijk naar een AI-gegenereerde korte film van 2:40 (bewust getoond zonder enig signaal van de kunstmatige herkomst), beantwoord daarover vier vragen in een interactieve gesprekstool, ontvang een van vijf luisteraarsprofielen, en bespreek de film en de tool met anderen met dat profiel als startpunt.",
    approach:
      "De film (2:40, 1080p, gemaakt met Nano Banana 2 en Kling 3.0) is het eerste bedrijf: hij bouwt betrokkenheid op voordat de vraag naar echtheid ook maar gesteld wordt. Pas na afloop van de sessie wordt de AI-herkomst onthuld, wat zorgvuldige nabespreking vroeg. De tool en de vijf luisteraarsprofielen (De Scepticus, De Twijfelaar, De Pragmaticus, De Optimist, De Cynicus) maken van die onthulling een gestructureerd gesprek in plaats van één oordeel. De site zelf, inclusief de interactieve tool en de profielkaarten, is ontworpen en gebouwd om die ervaring van begin tot eind te dragen. Het volledige onderzoeks-, ontwerp- en ontwikkelproces van 147 pagina's is apart gedocumenteerd.",
    outcome:
      "Getest met 12 deelnemers in een informele setting: er kwamen 5 onderscheiden profielen uit, en de film zelf kostte ruim 40 bijgestelde prompts. Wat opviel in die sessies: context bepaalt de waarneming sterker dan de inhoud zelf; de emotionele reactie kwam meestal vóór het rationele oordeel; de profielkaarten werden het vaakst genoemd door deelnemers; het moment van onthulling beïnvloedt het verhaal dat mensen er daarna over vertellen aanzienlijk; en de scène in de jazzbar riep de sterkste reacties en de langste gesprekken op. Vervolgwerk dat daaruit volgde: een sessie weken later om te zien of het standpunt van een deelnemer standhoudt of verschuift, testen met een bredere groep dan 18- tot 30-jarigen met interesse in design en muziek, en deelnemers in een volgende versie zelf een profiel laten kiezen.",
    alts: {
      "still-club-crowd":
        "Still uit de film: een figuur op de rug gezien in een volle club, telefoons omhoog richting de dj-booth.",
      "still-train":
        "Still uit de film: een forens in een nachttrein met koptelefoon op, scrollend op een telefoon.",
      "still-jazz-bar": "Still uit de film: een live trio speelt voor een volle zaal in een warm verlichte jazzbar.",
      "still-guitar":
        "Still uit de film: close-up van handen op een akoestische gitaar, podiumlicht erachter.",
      "tool-scepticus":
        "Gesprekstool, kaart 1: De Scepticus, een stelling over AI en muziek met drie vragen voor de groep.",
      "tool-twijfelaar": "Gesprekstool, kaart 2: De Twijfelaar, het onbesliste standpunt, met drie eigen vragen.",
      "tool-pragmaticus":
        "Gesprekstool, kaart 3: De Pragmaticus, het situationele standpunt, rond de vraag waar de grens ligt.",
      "tool-cynicus":
        "Gesprekstool, kaart 5: De Cynicus, het hypocrisiestandpunt, met de vraag wat echtheid waard is.",
      "title-optimist": "Titelkaart van De Optimist, over het verloopbeeld van het project.",
      "cover-1920": "Homepage van betweenrealandmade.nl, de site die de ervaring draagt.",
    },
  },

  "daily-pet-goods": {
    summary:
      "Een eigen webshop voor hoogwaardige dierenbenodigdheden, gebouwd als tweede kanaal naast bol.com, voor meer grip op prijzen en acties.",
    role: ["Design", "Development", "Content"],
    context:
      "Een eigen webshop voor hoogwaardige dierenbenodigdheden (verhoogde voerbakken, hondenmanden, reisaccessoires en seizoensartikelen als koelmatten en zwembadjes voor hond en kat), gebouwd naast de bestaande aanwezigheid van het merk op bol.com, om een direct verkoopkanaal te openen met meer grip op klantervaring, prijzen, kortingen en acties dan een marktplaats toelaat.",
    approach:
      "Gebouwd als een volledige webshop met een echte winkelwagen en afrekenen, categorie- en productpagina's, en Nederlandse productteksten en blogs door de hele site, zodat er exclusieve deals en campagnes rechtstreeks aan klanten aangeboden kunnen worden op een manier die via bol.com niet kan.",
    outcome:
      "Het project ging uiteindelijk net zo goed over het verdienmodel als over het ontwerp: de site is niet alleen een plek om producten te verkopen, maar een manier om een directere band met klanten op te bouwen en ruimte te maken voor herhaalaankopen. Met meer tijd is de volgende stap de conversiestrategie verder uitwerken: gerichte acties, e-mailmarketing, persoonlijke aanbiedingen.",
    alts: {
      "living-room-bed":
        "Campagnebeeld: een golden retriever slaapt in de grijze fluwelen Sambo-mand in een zonnige woonkamer, met een tweede hond op een bankmand erachter.",
      "site-screenshot-1920":
        "Homepage van de webshop van Daily Pet Goods: een golden retriever en een kat delen een mand in een zonnige woonkamer, naast de kop “Dagelijkse essentials waar ze dol op zijn.”",
      "shop-1920":
        "Shoppagina, “Alles voor jouw huisdier”: het hele assortiment op een rij over een woonkamerscène met een slapende kat naast een bankmand.",
      "screen-category-dogs":
        "De hondencategorie, “Eten wordt een ritueel”, met bovenaan een langharige teckel naast een voerstation.",
      "screen-category-cats":
        "De kattencategorie: een Britse korthaar opgerold op een bankmand in een lichte kamer, met de collectie eronder.",
      "range-flatlay":
        "Het assortiment uitgestald op een dressoir: een mand, een reistas, bakken, een riem, borstels en speelgoed, gestyled als één flatlay.",
      "feeding-stations-range":
        "De drie maten voerstations op een rij op een houten vloer, met een langharige teckel ernaast.",
      "product-1920":
        "Productfoto van de Hondenmand Sambo, een grijze fluwelen hondenmand met zwarte metalen poten, op een witte achtergrond.",
      "bowl-size-system":
        "Maatbeeld: een kat, een cockerspaniël en een golden retriever elk achter de bakgrootte die bij ze hoort, met 0,5 l, 1 l en 2 l erbij.",
      "station-size-system":
        "Maatbeeld: een chihuahua, een teckel en een golden retriever elk bij het voerstation dat bij ze past, met de afmetingen eronder.",
      "wooden-bowl-kibble":
        "Productfoto van de mangohouten bak met roestvrijstalen binnenbak, gevuld met brokken, op een witte achtergrond.",
      "screen-mobile-home": "De homepage op een telefoon: de hero, de categorietegels en het begin van het assortiment.",
      "screen-mobile-shop": "De shop op een telefoon: het productraster met prijzen, één kolom breed.",
      "screen-blog":
        "De blog, “Tips & gidsen over huisdierverzorging”, met de verzorgingsgidsen waar de productpagina's naar verwijzen.",
      "garden-pool":
        "Campagnebeeld: een teckel ligt op een blauwe koelmat naast het opvouwbare zwembadje in een zonnige tuin.",
      "pomeranian-bowl":
        "Sfeerbeeld: een crèmekleurige keeshond eet uit de mangohouten bak op een keukenvloer.",
      "donut-bed-retriever":
        "Productfoto van de donkerblauwe donutmand met een golden retriever opgerold in slaap.",
      "car-seat-protector":
        "De achterbankbeschermer over de achterbank van een auto, met een langharige teckel erop.",
      "living-room-sofa-bed":
        "Campagnebeeld: de bankmand en een voerstation in een lichte woonkamer, met een slapende kat op de vloer ernaast.",
      "steel-bowl-detail": "Detailopname van de roestvrijstalen binnenbak, dichtbij genoeg om de geborstelde afwerking te zien.",
      "velvet-fabric-detail": "Detailopname van de grijze fluwelen bekleding en de gestikte naad van de Sambo-mand.",
      "cooling-mat-cat": "Productfoto van de blauwe koelmat met een Britse korthaar erop.",
    },
  },

  "magic-halloween-props": {
    summary:
      "Een nichewebshop voor hoogwaardige halloween-animatronics (zombies, heksen, clowns en meer), geïmporteerd en op voorraad in Nederland.",
    metaDescription:
      "Een nichewebshop voor hoogwaardige halloween-animatronics (zombies, heksen, clowns en meer), geïmporteerd en op voorraad in Nederland voor spookhuizen.",
    role: ["Design", "Development"],
    context:
      "Een webshop voor All Season Toys (Slegers import vof), een Nederlands bedrijf dat hoogwaardige animatronics verkoopt voor Halloween, spookhuizen, escaperooms en professionele decors. Geen algemene halloweenwinkel, maar opgebouwd rond één duidelijke niche (animatronics) voor klanten die al weten wat ze zoeken.",
    approach:
      "Een catalogus waarin het product voorop staat, opgebouwd rond categorieën als zombies, heksen, monsters en skeletten, met voorraad in Nederland en heldere, directe prijzen als kern van het verhaal: geen tussenhandel, fysieke voorraad, persoonlijk contact. Omdat de producten zo visueel zijn, combineert de site een opzwepende halloweensfeer met duidelijke productinformatie en makkelijke navigatie.",
    outcome:
      "Het project onderstreepte de waarde van scherp positioneren: een gerichte winkelervaring voor een specifieke niche in plaats van een algemene halloweenwinkel willen zijn. Met meer tijd zou de commerciële kant verder gaan: sterkere productdemonstraties, seizoenscampagnes, tijdelijke acties en content die speciaal rond het halloweenkoopseizoen is opgebouwd.",
    alts: {
      "cover-1920":
        "Homepage van Magic Halloween Props: een hoofdloze ruiter en twee gehulde figuren, uitgelicht tegen een nachtelijk kerkhof.",
      "prop-ghost-girl": "Animatronic: een spookmeisje in een gescheurd hemdjurkje, armen gespreid.",
      "prop-pumpkin-reaper": "Animatronic: een gehulde figuur met een uitgesneden, verlichte pompoen als hoofd.",
      "prop-evil-clown":
        "Animatronic: een boze clown met narrenkraag in harlekijnpak, met twee poppen in zijn handen.",
      "shop-1920": "De pagina “Horror Collectie”: de animatronics op een rij tegen het kerkhofdecor, met prijzen.",
      "hero-collection":
        "Collectiebeeld van de site: een wolvenmeisje, een terreurclown, een non en een opspringende pompoen samen opgesteld op een kerkhof voor een spookhuis.",
      "hero-riding-dead":
        "Sectiebeeld: de Riding Dead, een hoofdloze ruiter op een skeletpaard in een mistig bos.",
      "hero-soul-reaper":
        "Beeld bij de premium animatronics: de Soul Reaper, een gehulde figuur met een open boek, uitgelicht in een donker bos.",
      "prop-crypt-creeper": "Animatronic: een gekapte grafkruiper in gedrapeerd jute.",
      "prop-butcher": "Animatronic: een slagerszombie in een bebloed schort met een hakmes.",
      "prop-reaper": "Animatronic: een magere hein met een verlicht schedelgezicht en een houten staf.",
      "prop-crow-cage": "Animatronic: een verlichte ijzeren vogelkooi met een kraai erin.",
      "prop-mummy": "Animatronic: een mummie in vergeeld linnen, armen geheven.",
      "product-1920": "Productpagina van Magic Halloween Props, met één animatronic en zijn specificaties.",
      "screen-mobile-home": "De homepage op een telefoon.",
    },
  },

  "saveur-savoir": {
    summary:
      "Een webshop die Franse producten naar Nederlandse klanten brengt, met een uitgesproken Franse identiteit en toch een vertrouwde manier van winkelen.",
    role: ["Design", "Development"],
    context:
      "Een site gebouwd rond een liefde voor de Franse taal en cultuur: Franse recepten (met een traditionele versie en een versie met in Nederland verkrijgbare ingrediënten), vertaal- en ondertitelwerk tussen Frans en Nederlands, Franse coaching en les, een blog, en een kleine webshop op Shopify voor Franse ingrediënten en producten. Eén plek waar de producten hun Franse identiteit houden en toch toegankelijk blijven voor Nederlandse klanten.",
    approach:
      "Opgebouwd rond vier onderdelen (diensten, recepten, shop en blog), met recepten die zowel authentiek werken als met in Nederland verkrijgbare vervangers, en een shop die daarmee kan meegroeien. De spanning die er doorheen loopt: de Franse identiteit vooropzetten zonder dat zoeken en afrekenen vreemd gaan aanvoelen.",
    outcome:
      "Het project ging net zo goed over het balanceren van merk, verhaal en gebruiksgemak als over de shop zelf. Met meer tijd is de volgende stap de marketing- en contentstrategie verder uitwerken: meer leunen op de herkomst en de echtheid van de producten, met verhalen en gerichte campagnes, om het merk te versterken en klanten terug te laten komen.",
    alts: {
      "landscape-vosges": "Campagnebeeld: een breed dal met beboste heuvels en weiland in het oosten van Frankrijk.",
      "cover-1920":
        "Homepage van Saveur & Savoir: een Franse tafel met brood, kaas en wijn naast de kop “Elke dag een vleugje Frankrijk bij u thuis.”",
      "shop-1920": "Shoppagina van Saveur & Savoir, met het Franse assortiment en de prijzen.",
      "screen-services": "De dienstenpagina, “Voor een snufje Frankrijk in uw keuken”, naast de shop.",
      "screen-recipes": "Het receptenoverzicht, waar elk gerecht doorlinkt naar de ingrediënten die de shop voert.",
      "recipe-tian": "Receptfoto: een Provençaalse tian van gesneden tomaat en courgette in een aardewerken schaal.",
      "recipe-ratatouille": "Receptfoto: ratatouille in een keramieken pot op een houten tafel.",
      "recipe-stuffed-tomatoes": "Receptfoto: gevulde tomaten uit de oven in een lage schaal, met kruiden erover.",
      "recipe-quiche": "Receptfoto: een punt quiche lorraine met aangemaakte groene salade.",
      "recipe-courgette-soup": "Receptfoto: courgettesoep afgemaakt met room en gerookte zalm, met brood ernaast.",
      "recipe-pain-perdu": "Receptfoto: pain perdu bestrooid met suiker en belegd met aardbeien en blauwe bessen.",
      "cheese-board": "Productfoto: twee aangesneden Franse kazen op een bord, met een broodmand erachter.",
      "product-1920": "Productpagina van Saveur & Savoir, met één artikel, de omschrijving en de prijs.",
      "screen-mobile-home": "De homepage op een telefoon.",
    },
  },
};
