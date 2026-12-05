import type { StudiesSection } from "../types";

/**
 * De Nederlandse tekst bij lib/data/studies.ts.
 *
 * Dat bestand wordt gegenereerd uit scripts/umber-studies.json en zegt
 * zelf "niet met de hand bewerken", dus de vertaling staat ernaast in
 * plaats van erin. Draai je de generator opnieuw, dan blijft dit bestand
 * staan; nieuwe of gewijzigde Engelse tekst valt dan vanzelf terug op het
 * Engels tot hij hier ook is bijgewerkt.
 *
 * Wat niet vertaald wordt: de merknamen (dat zíjn de merken), de
 * kleurcodes, de bestandsnamen en de beeld-id's. Bijschriften hangen aan
 * die id's, zodat een herschikking van de galerij de vertaling niet
 * verschuift.
 */
export interface StudyCopy {
  subsector: string;
  oneLiner: string;
  brief: string;
  positioning: string;
  tone: string[];
  visualLanguage: string;
  approach: string;
  deliverables: string[];
  /** Per beeld-id. Ontbreekt een id, dan blijft het Engelse bijschrift staan. */
  captions: Record<string, string>;
  /** Alleen de vier studies met een schakelaar; op volgorde van de bron. */
  specialLabels?: string[];
  /** Het losse label boven een voor/na-schakelaar. */
  specialLabel?: string;
}

export const studiesSectionNl: Omit<StudiesSection, "year"> = {
  title: "Studies",
  homeHeading: "Vierentwintig merken, één manier van werken.",
  intro:
    "Merken die ik zelf bedacht heb om te laten zien hoe AI-productcontent eruitziet als hij gemaakt is om te verkopen. Elk merk kreeg een briefing, een identiteit en een volledige set beelden en film, op dezelfde manier gemaakt als ik voor klanten werk.",
  studyLabel: "Umber Study",
  studyNote:
    "Een Umber Study: een merk dat Umber zelf bedacht heeft om de werkwijze te laten zien. Beeld en film gemaakt met AI.",
  role: "Concept, art direction, AI-beeld, motion",
  tools: "Nano Banana 2, Kling 3.0",
  cta: {
    heading: "Dit ook voor jouw merk?",
    body: "De set AI-productcontent: 10 beelden en een video van 10 tot 15 seconden, geleverd in web- en socialformaten. Vanaf €150 per productset.",
    button: "Start een project",
    href: "/#contact",
  },
  // Dezelfde volgorde als het Engels: studiesBySector() koppelt ze op index,
  // niet op tekst, zodat de groepen blijven kloppen.
  sectors: [
    "Horeca",
    "Mode en accessoires",
    "Wonen en interieur",
    "Beauty en wellness",
    "Eten en drinken",
    "Lifestyle",
  ],
};

export const studiesNl: Record<string, StudyCopy> = {
  "kade-negen": {
    subsector: "Wijnbar aan het water",
    oneLiner: "De lancering van een herfstkaart voor een wijnbar aan het water, bij kaarslicht.",
    brief:
      "Kade Negen is een kleine wijnbar aan het water, laat open en verlicht met kaarsen. Voor de nieuwe herfstkaart zijn gerechtfoto's en een korte film nodig die mensen deze week een tafel laten reserveren, niet ooit.",
    positioning: "Trage avonden, serieuze wijn, eten om voor te blijven zitten.",
    tone: ["Warm", "Ongehaast", "Zelfverzekerd"],
    visualLanguage:
      "Kaarslicht van één kant, donker eiken, mat steengoed en het water achter het raam. Niets is feller verlicht dan een kaars zou kunnen.",
    approach:
      "Eén ankerbeeld legde de tafel, het licht en het raam vast. Elk gerecht en elk interieur is tegen dat anker gegenereerd, zodat de hele kaart als één avond leest. De films beginnen bij de stills.",
    deliverables: ["6 gerechten", "2 interieurs", "Reel"],
    captions: {
      "hero-venetie": "Gesmoorde runderwang, knolselderij en rodewijnjus",
      burrata: "Burrata, geroosterde vijgen en walnoten",
      paddenstoelen: "Bospaddenstoelen op zuurdesem met eidooier",
      pompoen: "Geroosterde pompoen, saliebotersaus en ricotta",
      "kabeljauw-1": "Gebakken kabeljauw op gesmoorde prei",
      "tarte-tatin": "Tarte tatin van peer met crème fraîche",
      bar: "De bar in de schemering",
      eetzaal: "De eetzaal in het blauwe uur",
      "pompoen-pushin-2": "Inzoomen op de pompoen",
      "eetzaal-loop-2": "De eetzaal, in een loop",
    },
  },

  "bakkerij-morgenrood": {
    subsector: "Ambachtelijke bakkerij",
    oneLiner: "Sinterklaas- en kerstbaksels voor een ambachtelijke bakkerij, bij zonsopgang.",
    brief:
      "Een ambachtelijke bakkerij die opengaat voordat het dorp wakker is. Het decemberassortiment, speculaas, pepernoten en kerststol, vraagt om beelden die naar boter en kaneel ruiken, en een stoomloop voor het etalagescherm en Stories.",
    positioning: "Gebakken voor zonsopgang, op voor de middag.",
    tone: ["Eerlijk", "Warm", "Handgemaakt"],
    visualLanguage:
      "Laag ochtendlicht door een zijraam, bloem in de lucht, sleetse houten toonbanken. Baksels die er met de hand gemaakt uitzien, niet machinaal.",
    approach:
      "De hero legde de toonbank en de zonsopgang vast. De rest van de set volgt datzelfde licht, van de vitrine naar de handen van de bakker, en de loop houdt de etalage levend zonder één snede.",
    deliverables: ["6 beelden", "Stoomloop"],
    captions: {
      hero: "Kerststol en speculaas bij zonsopgang",
      "suiker-over-stol": "Poedersuiker over de stol",
      vitrine: "De decembervitrine",
      "speculaas-bakplaat": "Speculaas, recht uit de oven",
      desembroden: "Desembroden koelen bij het raam",
      "zak-pepernoten": "Een zak pepernoten en een koffie",
    },
  },

  nachtmarkt: {
    subsector: "Streetfood",
    oneLiner: "Reels van de avondkaart voor een streetfoodmarkt onder neon.",
    brief:
      "Een nachtmarkt met vijf kramen en één regel: eten dat je staand opeet. De avondkaart vraagt om content die in de eerste seconde het scrollen stopt: stoom, flits en glanzende saus.",
    positioning: "Luid eten, late nachten.",
    tone: ["Energiek", "Direct", "Hongerig"],
    visualLanguage:
      "Harde flits op de camera tegen neonbokeh, overal stoom, dichtbij en net van boven gefotografeerd.",
    approach:
      "Vijf gerechten, één wereld van flitslicht. De reel opent op een wolk stoom voordat hij insnijdt, want de eerste seconde beslist.",
    deliverables: ["5 gerechten", "Reel"],
    captions: {
      hero: "Bao met buikspek uit de stomer",
      "korean-fried-chicken": "Koreaanse gefrituurde kip, gochujangglazuur",
      "loaded-fries": "Loaded fries met pulled pork",
      tacos: "Taco's met geblakerde mais en limoen",
      ramen: "Pittige ramen, opgetild",
    },
  },

  "koffiebar-zeven": {
    subsector: "Specialty coffee",
    oneLiner: "De lancering van een seizoensdrank voor een specialty-koffiebar.",
    brief:
      "Een koffiebar met zeven zitplaatsen, bekend om zijn melkwerk. De herfstdrank, een kaneel-havermelklatte, vraagt om een macrohero, een to-gobeeld en een loop die werkt op het menuscherm.",
    positioning: "Zeven plaatsen. Elke kop doordacht.",
    tone: ["Kalm", "Precies", "Ambachtelijk"],
    visualLanguage:
      "Zacht laag ochtendlicht, gespikkeld handgemaakt keramiek, licht hout en een ondiepe macroscherptediepte.",
    approach:
      "Macro eerst, want de latte art ís het product. In de loop staat de camera vast, zodat het schuim nooit breekt.",
    deliverables: ["4 beelden", "Loop"],
    captions: {
      hero: "De herfstlatte, van dichtbij",
      "latte-art-schenken": "De rosetta schenken",
      "to-go-met-kaneelbroodje": "To go, met een kaneelbroodje",
      "koffiebar-overzicht": "Zeven plaatsen in ochtendlicht",
    },
  },

  "paviljoen-zilt": {
    subsector: "Strandpaviljoen",
    oneLiner: "Een zomercampagne voor een strandpaviljoen, in de herfst gemaakt en bewaard tot april.",
    brief:
      "Een strandpaviljoen aan de Noordzee wil zijn zomercampagne klaar hebben voordat het seizoen begint. De opdracht: zonsondergang, linnen, zilte lucht, en het gevoel dat je allang gereserveerd had moeten hebben.",
    positioning: "Het laatste uur van de dag, aan de rand van de zee.",
    tone: ["Ontspannen", "Goudkleurig", "Gezellig"],
    visualLanguage:
      "Warm tegenlicht bij zonsondergang, wit linnen dat beweegt in de wind, verweerd hout, zand en een beetje nevel.",
    approach:
      "Elk beeld is gekaderd als een filmstill, zodat de set als één avond aanvoelt. De reel stijgt van de tafel naar de horizon.",
    deliverables: ["6 beelden", "Reel"],
    captions: {
      hero: "Een tafel in het zand bij zonsondergang",
      proosten: "Twee spritzes, één toost",
      "terras-overzicht": "Het terras terwijl de zon zakt",
      "oesters-en-friet": "Oesters, friet en linnen",
      "voeten-in-zand": "Blote voeten onder de tafel",
      "ober-met-dienblad": "Drankjes onderweg naar de zee",
    },
  },

  "vlas-en-veld": {
    subsector: "Linnen kleding",
    oneLiner: "Een voorjaarslookbook voor een linnenlabel, gefotografeerd in de duinen.",
    brief:
      "Vlas & Veld maakt linnen kleding in haver, zand en saliegroen. Het voorjaarslookbook vraagt om een reeks looks op één model en een loopfilm, alles in het zachte grijze licht van de Nederlandse kust.",
    positioning: "Linnen dat mooier wordt naarmate je er langer in leeft.",
    tone: ["Stil", "Natuurlijk", "Zonder opsmuk"],
    visualLanguage:
      "Bewolkt kustlicht, duinen en helmgras, gekreukt linnen dat beweegt in de wind, en huid die eruitziet als huid.",
    approach:
      "Het model is het anker, niet alleen de kleding. De eerste look legde haar gezicht, haar en bouw vast, en elke volgende look is daartegen gegenereerd. De films beginnen bij de stills.",
    deliverables: ["Lookbook", "Loopfilm", "Portretfilm"],
    captions: {
      hero: "Linnen hemd en broek in haverkleur, in de duinen",
      "look-01-strand": "Blousejurk op de vloedlijn",
      "look-02-duin-zittend": "Gilet en wijde broek op de duinrand",
      "look-03-blazer": "Linnen blazer, dichtbij",
      "look-04-detail-handen": "De weving, van dichtbij",
      "look-05-rugzijde": "Lange rok op het duinpad",
      "look-06-strandhek": "Jumpsuit bij het strandhek",
      "strand-walk": "Langs de vloedlijn lopen",
      "blazer-draai": "De blazer, in de draai",
    },
  },

  nachtwerk: {
    subsector: "Streetwear",
    oneLiner: "Een dropcampagne voor een streetwearlabel dat alleen 's nachts naar buiten komt.",
    brief:
      "Nachtwerk brengt zware basics uit in zwart en grijs, in kleine oplages die uitverkopen. De campagne vraagt om één gezicht, één stad, en het rauwe gevoel van een flitsfoto om twee uur 's nachts.",
    positioning: "Gemaakt voor de uren erna.",
    tone: ["Rauw", "Direct", "Nachtelijk"],
    visualLanguage:
      "Directe flits, zichtbare korrel, natte kinderkopjes en oranje straatlicht. Lage standpunten, geen retouche.",
    approach:
      "Het eerste portret legde het model vast, en de rest van de drop volgt hem door dezelfde natte nacht. De reel opent op een flikkerende straatlantaarn.",
    deliverables: ["6 beelden", "Reel"],
    captions: {
      hero: "De drop, op een natte straat",
      "portret-capuchon": "Capuchon op, flits aan",
      brugleuning: "Op de brugleuning",
      rolluik: "Tegen het rolluik",
      "detail-buikzak": "Zwaar katoen, van dichtbij",
      "steeg-rugzijde": "Weglopend door de steeg",
    },
  },

  "atelier-oker": {
    subsector: "Leren tassen",
    oneLiner: "Productpagina's en een campagne voor een atelier in leren tassen.",
    brief:
      "Atelier Oker maakt één shopper van cognackleurig nerfleer, met de hand gestikt. Die vraagt om schone packshots voor de productpagina en gebruiksbeelden die laten zien dat de tas gedragen wordt, niet alleen uitgestald.",
    positioning: "Eén tas, goed gemaakt.",
    tone: ["Warm", "Ingetogen", "Tastbaar"],
    visualLanguage:
      "Warm zijlicht in de late middag, travertijn en stucwerk, zichtbare nerf en stiksels, handen in beeld.",
    approach:
      "De hero is het anker voor de tas. Elke packshot en elk gebruiksbeeld is daartegen gegenereerd, zodat het stiksel, de gesp en de kleur gelijk blijven.",
    deliverables: ["4 packshots", "4 gebruiksbeelden", "Clip"],
    captions: {
      "hero-met-hand": "De shopper op travertijn",
      "packshot-voorkant": "Packshot, vooraanzicht",
      "packshot-schuin": "Packshot, driekwart",
      "hero-zonder-hand": "Op de sokkel",
      "macro-gesp": "Gesp en handstiksel",
      schouder: "Gedragen, late middag",
      cafestoel: "Op een terrasstoel",
      "open-tas": "Wat erin gaat",
    },
  },

  zonwaarts: {
    subsector: "Zonnebrillen",
    oneLiner: "Een zomerdrop voor een zonnebrillenlabel, in hard middaglicht.",
    brief:
      "Zonwaarts maakt één montuur in schildpad met amberkleurige glazen. De zomerdrop vraagt om productbeelden die als hitte aanvoelen: harde schaduwen, lichtkringen in water en palmbomen weerspiegeld in de glazen.",
    positioning: "Gemaakt voor het felste uur.",
    tone: ["Uitgesproken", "Zonnig", "Minimaal"],
    visualLanguage:
      "Harde middagzon, scherpe grafische schaduwen, rimpelende lichtkringen en een verzadigd hemelsblauw.",
    approach:
      "Het montuur moest liggen zoals een echte bril ligt als je hem neerlegt. Toen die still klopte, is de rest van de set daarop gebouwd.",
    deliverables: ["6 beelden", "Loop"],
    captions: {
      "hero-nieuw": "Het montuur op door de zon gebleekte steen",
      "portret-vrouw-1": "Het zwembad in de glazen",
      strandlaken: "Handdoek, boek, limonade",
      zwembadrand: "Op de rand van het zwembad",
      "man-lachend-1": "Omhooggeschoven, lachend",
      "macro-scharnier": "Scharnier en schildpad",
    },
  },

  grachtzicht: {
    subsector: "Makelaar",
    oneLiner: "Virtuele styling voor een makelaar: vier lege kamers, ingericht.",
    brief:
      "Grachtzicht verkoopt karakteristieke huizen aan de gracht. Lege kamers fotograferen slecht en verkopen traag. De opdracht: vier kamers inrichten zonder de architectuur aan te raken, en het verschil laten zien in één reel.",
    positioning: "Huizen met een geschiedenis, op hun mooist getoond.",
    tone: ["Betrouwbaar", "Licht", "Doordacht"],
    visualLanguage:
      "Zacht daglicht, rechte verticalen, neutraal en geloofwaardig als een goede woningfoto. Meubels die bij het huis passen, niet bij een catalogus.",
    approach:
      "Elke lege kamer is het anker voor zijn ingerichte versie. Muren, ramen, vloeren en camera blijven identiek en alleen het meubilair verandert. De reel gaat in één doorlopend shot van leeg naar ingericht.",
    deliverables: ["4 kamers, voor en na", "Reel"],
    specialLabel: "Virtueel ingericht",
    specialLabels: ["Woonkamer", "Zolderkamer", "Eetkamer", "Studeerkamer"],
    captions: {
      "woonkamer-leeg": "Woonkamer, leeg",
      "woonkamer-ingericht": "Woonkamer, virtueel ingericht",
      "zolder-leeg": "Zolderkamer, leeg",
      "zolder-ingericht": "Zolderkamer, virtueel ingericht",
      "eetkamer-leeg": "Eetkamer, leeg",
      "eetkamer-ingericht": "Eetkamer, virtueel ingericht",
      "studeerkamer-leeg": "Studeerkamer, leeg",
      "studeerkamer-ingericht": "Studeerkamer, virtueel ingericht",
      "zolder-overgang": "Zolderkamer",
      "eetkamer-overgang": "Eetkamer",
      "studeerkamer-overgang-2": "Studeerkamer",
    },
  },

  "huis-van-leem": {
    subsector: "Interieurstudio",
    oneLiner: "Eén woonkamer in drie stijlen, voor een interieurstudio.",
    brief:
      "Een interieurstudio die werkt met leemstuc en natuurlijke materialen wil klanten laten zien wat één kamer wordt in drie richtingen: Japandi, warm minimalistisch en klassiek.",
    positioning: "Interieurs opgebouwd uit aarde, licht en tijd.",
    tone: ["Geaard", "Warm", "Bedachtzaam"],
    visualLanguage:
      "Muren in leemstuc, laatmiddaglicht door linnen, natuurlijke materialen op ware grootte.",
    approach:
      "De Japandi-kamer is het anker. Muren, ramen, vloer en licht liggen vast en alleen de styling verandert, zodat de vergelijking eerlijk is.",
    deliverables: ["3 stijlen, 3 beelden elk", "Loop"],
    specialLabels: ["Japandi", "Warm minimalistisch", "Klassiek"],
    captions: {
      "japandi-hero": "Japandi",
      "japandi-detail-tafel": "Japandi, travertijnen tafel",
      "japandi-detail-lamp": "Japandi, papieren lampion en leemwand",
      "warm-minimal": "Warm minimalistisch",
      "warm-minimal-detail-bank": "Warm minimalistisch, bouclé",
      "warm-minimal-detail-vaas": "Warm minimalistisch, droogtakken",
      klassiek: "Klassiek",
      "klassiek-detail-bank-lamp": "Klassiek, velours en messing",
      "klassiek-detail-bijzettafel": "Klassiek, notenhouten bijzettafel",
    },
  },

  "keukenatelier-noord": {
    subsector: "Keukenmaker",
    oneLiner: "Eén plattegrond, drie keukens, voor een maatwerkkeukenmaker.",
    brief:
      "Een keukenmaker bouwt alles op maat. Klanten kunnen zich materialen moeilijk voorstellen aan de hand van stalen, dus de opdracht is één plattegrond in drie afwerkingen, met de details die een keuken verkopen: grepen, randen en tegels.",
    positioning: "Op maat gemaakt, in materialen die je voelt.",
    tone: ["Ambachtelijk", "Precies", "Warm"],
    visualLanguage:
      "Vroeg ochtendlicht dat scheert over steen en lak, rechte verticalen, materiaaldetail van dichtbij.",
    approach:
      "De groene keuken is het anker. De eiken en zwarte versie houden exact dezelfde indeling en camera, en elke afwerking kreeg zijn eigen detail.",
    deliverables: ["6 beelden", "Clip"],
    specialLabels: ["Groen en marmer", "Eiken en terrazzo", "Zwart en zellige"],
    captions: {
      "groene-keuken-hero": "Groene lak en marmer",
      "groen-detail-greep": "Messing greep, marmeren rand",
      "eiken-keuken": "Eiken en terrazzo",
      "eiken-detail-citroenen": "Terrazzorand",
      "zwarte-keuken": "Zwarte lak en zellige",
      "zwart-detail-zellige": "Zellige en speksteen",
    },
  },

  tuinwerk: {
    subsector: "Tuinmeubelen",
    oneLiner: "Eén tuinset door vier seizoenen, voor een maker van tuinmeubelen.",
    brief:
      "Een maker van teakhouten tuinmeubelen wil bewijzen dat zijn sets het hele jaar buiten kunnen blijven. De opdracht: één set, één tuin, vier seizoenen, en een reel die door het jaar beweegt.",
    positioning: "Meubels die buiten blijven staan.",
    tone: ["Duurzaam", "Kalm", "Natuurlijk"],
    visualLanguage:
      "Zacht buitenlicht, grijze natuursteen, teak en saliegroen, waarbij de tuin het verhaal vertelt.",
    approach:
      "De zomer is het anker. Alleen het seizoen verandert: meubels, terras en camera blijven identiek, zodat de overgangen in één kader een heel jaar doorlopen.",
    deliverables: ["4 beelden", "Reel"],
    specialLabels: ["Zomer", "Herfst", "Winter", "Lente"],
    captions: {
      "zomer-hero": "Zomer",
      "seizoenen-loop": "Eén jaar in een loop: winter, lente, zomer, herfst",
      herfst: "Herfst",
      winter: "Winter",
      lente: "Lente",
    },
  },

  "serum-zes": {
    subsector: "Huidverzorging",
    oneLiner: "Een productlancering voor een serum: glas, water en zacht licht.",
    brief:
      "Serum Zes lanceert één goudkleurig serum. De lancering vraagt om een hero, packshots, textuur-, gebruiks- en portretbeelden en een macrofilm, allemaal met exact dezelfde fles, tot de pipet aan toe.",
    positioning: "Eén serum, verder niets.",
    tone: ["Helder", "Zacht", "Precies"],
    visualLanguage:
      "Diffuus licht van links, bleke kalksteen en stilstaand water, scherpe glasranden, en huid met textuur.",
    approach:
      "De fles is het anker voor de hele set. Elk beeld verwijst ernaar, zodat het glas, de kleur en de pipet nooit afwijken. De macrofilm begint waar de hero ophoudt: de druppel valt.",
    deliverables: ["8 beelden", "Macrofilm"],
    captions: {
      "hero-druppel": "De druppel, vlak voor hij valt",
      packshot: "Packshot",
      "macro-druppel": "Textuur op glas",
      "handen-4": "In gebruik",
      gezicht: "Op de huid",
      badkamerplank: "De plank in de ochtend",
      "key-visual": "Key visual",
      flatlay: "Flatlay met duindoorn",
      "key-visual-rimpeling-2": "Rimpelingen rond de sokkel",
      "handen-druppel-2": "Eén druppel, in gebruik",
    },
  },

  geurwerk: {
    subsector: "Geurkaarsen",
    oneLiner: "Een herfstcollectie voor een geurkaarsenmerk, in de schemering.",
    brief:
      "Geurwerk giet kaarsen in dik amberkleurig glas. De herfstcollectie vraagt om het gevoel van de eerste koude avond: schemering, lamplicht, wol, en de rooksliert van een net uitgeblazen lont.",
    positioning: "De eerste koude avond, in een pot.",
    tone: ["Behaaglijk", "Sfeervol", "Traag"],
    visualLanguage: "Laag warm lamplicht, diepe zachte schaduwen, notenhout en wol, zichtbare rook.",
    approach:
      "De pot is het anker, en de set doorloopt één avond, van vensterbank naar nachtkastje. De loop is alleen rook, die opstijgt.",
    deliverables: ["6 beelden", "Rookloop"],
    captions: {
      "hero-rook": "Net uitgeblazen",
      "vensterbank-regen": "Regen op het raam",
      "dienblad-bovenaf": "Drie maten, sinaasappel en kaneel",
      aansteken: "De lont aansteken",
      nachtkastje: "Op het nachtkastje",
      "macro-was": "De smeltplas",
    },
  },

  "studio-rust": {
    subsector: "Pilatesstudio",
    oneLiner: "Een januaricampagne voor abonnementen van een rustige pilatesstudio.",
    brief:
      "Studio Rust wil nieuwe leden in januari, zonder erover te schreeuwen. De opdracht: sfeerbeelden die aanvoelen als het eerste stille uur van de dag, ongeposeerd en echt.",
    positioning: "Kracht, in alle rust.",
    tone: ["Kalm", "Eerlijk", "Warm"],
    visualLanguage:
      "Zacht winterochtendlicht, bleek stucwerk en licht eiken, ongedwongen kadrering en natuurlijke huid.",
    approach:
      "De studio is het anker. Elk beeld deelt dezelfde reformers, ramen en winterlicht, zodat de set als één ochtend leest.",
    deliverables: ["6 sfeerbeelden", "Clip"],
    captions: {
      hero: "De eerste rek van de dag",
      "lege-studio": "Voordat er iemand is",
      "handen-veren": "De veren instellen",
      "na-de-les": "Na de les",
      "thee-bij-raam": "Thee bij het raam",
      eindontspanning: "De laatste minuut van de les",
    },
  },

  "hop-en-hek": {
    subsector: "Speciaalbier",
    oneLiner: "Een festivalzomercampagne voor een ambachtelijke brouwerij.",
    brief:
      "Hop & Hek brouwt één hazy IPA in een geïllustreerd blikje. De festivalcampagne vraagt om tegenlicht, condens en publiek: het moment waarop het blikje het koudste is in het veld.",
    positioning: "De koude aan de rand van het veld.",
    tone: ["Speels", "Gezellig", "Zonnedronken"],
    visualLanguage:
      "Sterk tegenlicht in het gouden uur door bier en druppels heen, festivalbokeh, hopgroen en zonsondergangoranje.",
    approach:
      "Het blikje is het anker, en de illustratie blijft in elk beeld identiek. De clip is condens en opstijgende belletjes, meer niet.",
    deliverables: ["5 beelden", "Reel"],
    captions: {
      hero: "Blikje en glas in het gouden uur",
      proosten: "Proosten boven het publiek",
      ijsemmer: "Op ijs",
      "macro-condens": "Condens, van dichtbij",
      "op-schouders": "Op iemands schouders",
    },
  },

  "oogst-granola": {
    subsector: "Ontbijt",
    oneLiner: "Een supermarktlancering voor een granolamerk.",
    brief:
      "Oogst maakt één granola met hazelnoten, pompoenpitten en zure kersen. De lancering vraagt om flatlays, textuur en ontbijtmomenten, plus een slowmotionschenk waar je honger van krijgt.",
    positioning: "Ontbijt met beet.",
    tone: ["Fris", "Voedzaam", "Zonder opsmuk"],
    visualLanguage:
      "Zacht daglicht, bleek linnen en keramiek, flatlays van bovenaf, clusters scherp in beeld.",
    approach:
      "De granola zelf is het anker, tot de clusters aan toe. De schenkbeweging is gemaakt vanuit het herokader, in slowmotion.",
    deliverables: ["6 beelden", "Slowmotionschenk"],
    captions: {
      "hero-melk": "Het schenken",
      pot: "In de pot",
      "macro-clusters": "Clusters, van dichtbij",
      "yoghurt-honing": "Yoghurt, frambozen, honing",
      "hand-in-zak": "Een handvol uit de zak",
      ontbijttafel: "Ontbijt voor twee",
    },
  },

  pepervuur: {
    subsector: "Hete saus",
    oneLiner: "Een social-first campagne voor een hetesausmerk: vuur, spetters, rood.",
    brief:
      "Pepervuur maakt één saus en wil snel gezien worden op telefoons. De opdracht: beelden die heet aanvoelen voordat je iets proeft, en een reel die in de eerste seconde oplaait.",
    positioning: "Hitte die je ziet.",
    tone: ["Uitgesproken", "Luid", "Speels"],
    visualLanguage:
      "Hard zijlicht op diep zwart, echte vlammen en gloeiende kooltjes, saus stilgezet in de lucht.",
    approach: "De fles is het anker, en de set gaat van studiospetter naar eten. De reel opent op een steekvlam.",
    deliverables: ["5 beelden", "Reel"],
    captions: {
      hero: "Spetter en vlam",
      burger: "Op een gefrituurde kipburger",
      "druppel-op-peper": "Eén druppel op een peper",
      "bovenaf-hout": "Op geblakerd hout",
      taco: "Over een taco",
    },
  },

  "poot-en-pluim": {
    subsector: "Dierenaccessoires",
    oneLiner: "Een kerstcampagne voor hoogwaardige dierenaccessoires.",
    brief:
      "Poot & Pluim maakt leren halsbanden en bouclé manden voor honden die in mooie huizen wonen. De kerstcampagne vraagt om warmte, een golden retriever, en de producten in echt gebruik.",
    positioning: "Voor de hond die alles heeft, behalve dit.",
    tone: ["Warm", "Verfijnd", "Aanhankelijk"],
    visualLanguage: "Lichtjes en haardvuur, crèmekleurige bouclé en cognacleer, vacht scherp in detail.",
    approach:
      "De woonkamer is het anker: boom, mand en halsband blijven door de hele set gelijk. De clip is een hond die zijn kop optilt, niets geregisseerds.",
    deliverables: ["6 beelden", "Clip"],
    captions: {
      hero: "Bij de boom",
      "halsband-close-up": "De gevlochten halsband",
      "hond-zittend": "Wachten op cadeaus",
      "riem-aanklikken": "Klaar voor de wandeling",
      "lege-mand-cadeau": "Een cadeau in de mand",
      "hond-slapend": "Slapend",
    },
  },

  windkracht: {
    subsector: "E-bikes",
    oneLiner: "Een stadscampagne voor een e-bikemerk, in de regen.",
    brief:
      "Windkracht bouwt e-bikes voor mensen die in elk weer fietsen. De stadscampagne vraagt om Amsterdam in het blauwe uur, regen en bewegingsonscherpte, en een fiets die er nat nog goed uitziet.",
    positioning: "Voor elk weer.",
    tone: ["Stads", "Onverwoestbaar", "Koel"],
    visualLanguage:
      "Blauw uur, natte spiegelende straten, warme winkelruiten, bewegingsonscherpte en korrel.",
    approach:
      "De fiets is het anker: frame, accu en lamp blijven identiek, van het meerijdende shot tot de geparkeerde details.",
    deliverables: ["5 beelden", "Reel"],
    captions: {
      hero: "Blauw uur, in de regen",
      "geparkeerd-gracht": "Geparkeerd aan de gracht",
      "macro-frame": "Regen op het frame",
      "koplamp-regen": "Koplamp door de regen",
      "op-slot-bij-cafe": "Op slot voor het café",
    },
  },

  klokwerk: {
    subsector: "Horloges",
    oneLiner: "Een herocampagne voor een stalen gereedschapshorloge.",
    brief:
      "Klokwerk maakt één stalen gereedschapshorloge met een oranje secondewijzer. De herocampagne vraagt om hard licht, zwart en staal, en details die een close kijk belonen.",
    positioning: "Gebouwd om in één oogopslag af te lezen.",
    tone: ["Precies", "Technisch", "Zelfverzekerd"],
    visualLanguage:
      "Eén hard scherend licht op zwarte leisteen, glanzend staal en een macroscherptediepte. De oranje secondewijzer is het handschrift.",
    approach:
      "Het ontwerp kwam eerst: een horloge met een eigen handschrift, zodat het van niemand anders kan zijn. Elk beeld verwijst naar dat ene ontwerp.",
    deliverables: ["4 beelden", "Macrofilm"],
    captions: {
      "hero-nieuw": "Op zwarte leisteen",
      "pols-stuur": "Om de pols, achter het stuur",
      "macro-wijzerplaat": "De wijzerplaat",
      zijprofiel: "Het zijprofiel van de kast",
    },
  },

  "hotel-de-dijk": {
    subsector: "Boutiquehotel",
    oneLiner: "Een weekendarrangement voor een boutiquehotel op een dijk.",
    brief:
      "Hotel De Dijk is een gerestaureerde boerderij op een dijk, met een handvol kamers en uitzicht over de polder. Het weekendarrangement vraagt om kamers, ontbijt en landschap: de redenen waarom mensen twee uur rijden om ergens stil te slapen.",
    positioning: "Wakker worden boven de polder.",
    tone: ["Kalm", "Warm", "Ongehaast"],
    visualLanguage:
      "Zacht goud ochtendlicht, gekalkte muren en eiken, gesteven linnen, en het vlakke Nederlandse landschap in elk raam.",
    approach:
      "Ontbijt op bed is het anker voor het licht en het palet. De set loopt van de kamer naar de dijk naar de schemering.",
    deliverables: ["8 beelden", "Loop"],
    captions: {
      "hero-ontbijt": "Ontbijt op bed",
      kamer: "De kamer bij zonsopgang",
      bad: "Een bad met uitzicht",
      ontbijtruimte: "De ontbijtruimte",
      "fietsen-dijk": "Fietsen op de dijk",
      "stel-op-dijk": "Een wandeling over de dijk",
      "buitenkant-schemer": "De boerderij in de schemering",
      nachtkastje: "Het nachtkastje",
    },
  },

  "zeilschool-wad": {
    subsector: "Zeilschool",
    oneLiner: "De seizoensopening van een zeilschool op de Waddenzee.",
    brief:
      "Een zeilschool op de Waddenzee opent in april het seizoen. De opdracht: wind, opspattend water en gele pakken, en het gevoel dat jij dit ook zou kunnen leren.",
    positioning: "Leer zeilen waar het tij beslist.",
    tone: ["Energiek", "Buiten", "Aanmoedigend"],
    visualLanguage:
      "Helder koud licht, dramatische voorjaarswolken, witte bootjes, geel oliegoed en zeenevel.",
    approach: "De boot en de gele pakken zijn het anker. De set loopt van de zandplaat naar open water.",
    deliverables: ["5 beelden", "Reel"],
    captions: {
      hero: "Overhellend in een frisse bries",
      zandplaat: "Bootjes op de zandplaat",
      instructeur: "De knopen leren",
      "handen-touw": "Touw door het blok",
      luchtfoto: "Drie boten, van bovenaf",
    },
  },
};
