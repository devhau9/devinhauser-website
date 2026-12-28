import type { Lang } from "./i18n";
import type { SpotsText } from "./pumpfoil-spots";

/**
 * Windsurfen und Foilen in Silvaplana (seit 25.12.2026): Texte und Daten für
 * Route, Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden
 * diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026):
 *   Malojawind            SRF Meteo, 21.08.2021 und 23.08.2024
 *   Zonen, Regeln, Parken Gemeinde Silvaplana, Broschüre «Wassersport auf dem
 *                         Silvaplanersee» (nennt den Juni 2018 als Stand)
 *   Wingfoilen            Swiss Kitesurf, Spotinfos Wingfoil
 *   Stationen, Kurse      Windsurfing Silvaplana, Startseite
 *   Pumpfoil-Steg         Silvaplana Tourismus
 *   Resultate             src/lib/results.ts
 *
 * Farben der Windsurfzone: gelbe Bojen, rote Stangen. So steht es deutsch,
 * englisch und französisch und auf der Karte; nur der italienische Text der
 * Broschüre vertauscht die Farben.
 *
 * Wassertemperatur: Modellwerte der Eawag, siehe wetsuit.ts.
 *
 * NICHT BEHAUPTET: Preise, Partnerschaften,
 * Lektionen durch Devin.
 */
export const SILVAPLANA_PATH = "/windsurfing/silvaplana";
export const SILVAPLANA_PUBLISHED = "2026-12-25";
/** Zugleich das Datum, an dem alle Quellen zuletzt gelesen wurden. */
export const SILVAPLANA_UPDATED = "2026-12-25";

/** Verkleinertes Galeriebild aus content/albums/silvaplana-2025.json (licensed-use). */
export const SILVAPLANA_PHOTO = {
  src: "/images/silvaplana/iqfoil-silvaplanersee.jpg",
  width: 1200,
  height: 800,
} as const;

export type SilvaplanaText = Omit<SpotsText, "zurichHeading" | "zurich"> & {
  localHeading: string;
  local: string[];
  sources: { label: string; href: string }[];
  photo: { alt: string; caption: string };
};

const URLS = {
  srf2021: "https://www.srf.ch/meteo/meteo-storys/thermischer-wind-malojawind",
  srf2024:
    "https://www.srf.ch/meteo/meteo-stories/wassersportmekka-engadin-malojawind-der-verlaesslichste-engadiner-kommt-aus-dem-bergell",
  gemeinde: "https://gemeinde-silvaplana.ch/assets/dokumente/freizeit/wassersport_broschure.pdf",
  kitesurf: "https://www.kitesailing.ch/spot/spotinfos-wingfoil",
  schule: "https://www.windsurfing-silvaplana.ch/",
  pump: { de: "https://silvaplana.ch/aktivitaten/pump-foiling", en: "https://silvaplana.ch/en/aktivitaten/pump-foiling" },
} as const;

export const SILVAPLANA_TEXT: Record<Lang, SilvaplanaText> = {
  de: {
    title: "Windsurfen in Silvaplana: Wind und Regeln",
    description:
      "Windsurfen, Wingfoilen und Pumpfoilen in Silvaplana: wann der Malojawind weht, wo Anfänger starten und welche Zonen auf dem Silvaplanersee gelten.",
    name: "Windsurfen in Silvaplana",
    heading: "WINDSURFEN UND FOILEN IN SILVAPLANA",
    lead: "Der Silvaplanersee im Oberengadin ist für den Malojawind bekannt. Er weht an sonnigen Sommertagen fast täglich, meist ab kurz vor Mittag. Zum Windsurfen gibt es eine eigene Zone, zum Pumpfoilen einen eigenen Steg.",
    about:
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Auf diesem See trainiere ich im Sommer am meisten. An der Schweizermeisterschaft 2026 in Silvaplana wurde ich Zweiter von 27 in der Wertung iQFOiL und Dritter von 45 in der Overall-Wertung.",
    photo: {
      alt: "Devin Hauser mit Segelnummer SUI 134 foilt neben einem Fahrer mit AUT 53 auf dem Silvaplanersee, dahinter Berge",
      caption: "Links ich mit SUI 134, iQFOiL-Regatta auf dem Silvaplanersee, August 2025. Foto © Sailing Energy",
    },
    tableHeading: "Was du in Silvaplana machen kannst",
    columns: ["Sport", "Das musst du wissen"],
    spotsHeading: "Wo du aufs Wasser gehst",
    spots: [
      {
        name: "Windsurfen",
        lake: "Silvaplana",
        start: "Eigene Zone, eher für Fortgeschrittene",
        text: "In Silvaplana weht der Malojawind zum Ufer hin oder seitlich, und es gibt Wellen. Die Schule Windsurfing Silvaplana nennt diese Station ideal für Fortgeschrittene. Die Windsurfzone ist mit gelben Bojen und am Ufer mit roten Stangen markiert, Kiten ist darin verboten. Material kannst du mieten.",
        source: { label: "Windsurfing Silvaplana", href: URLS.schule },
      },
      {
        name: "Erste Versuche",
        lake: "Sils Maria",
        start: "Kleine Bucht, kaum Wellen, Kurse",
        text: "Für Anfänger empfiehlt dieselbe Schule ihre zweite Station in Sils Maria: kleine Bucht, kaum Wellen und Start vom Strand. Kinder können ab 6 Jahren in den Kurs. Der Wind weht dort aber ablandig, also vom Ufer weg. Geh am Anfang nur mit der Schule hinaus.",
        source: { label: "Windsurfing Silvaplana", href: URLS.schule },
      },
      {
        name: "Wingfoilen",
        lake: "Silvaplana",
        start: "Nur bewilligte Einstiege, Haftpflicht nötig",
        text: "Du darfst nur an den bewilligten Stellen einsteigen. Swiss Kitesurf verlangt eine Haftpflichtversicherung, die Wingfoilen ausdrücklich einschliesst und in der Schweiz gilt. Du musst ausserdem gut schwimmen können. Kurse und Mietmaterial gibt es vor Ort.",
        source: { label: "Swiss Kitesurf, Spotinfos Wingfoil", href: URLS.kitesurf },
      },
      {
        name: "Pumpfoilen",
        lake: "Steg beim Camping",
        start: "Gratis nutzbarer Steg, geht ohne Wind",
        text: "Beim Hafen im Camping Silvaplana steht ein Steg, der extra fürs Pumpfoilen gebaut wurde. Die Nutzung ist kostenlos. Das passt gut für den Morgen, bevor der Malojawind kommt. Kurse für den Start vom Steg bietet Windsurfing Silvaplana an.",
        source: { label: "Silvaplana Tourismus", href: URLS.pump.de },
      },
    ],
    chooseHeading: "Malojawind: wann und wie stark er weht",
    choose: [
      ["Uhrzeit", "Er setzt meist kurz vor Mittag ein, nimmt rasch zu und lässt ab dem späteren Nachmittag langsam nach."],
      ["Stärke", "Typisch sind laut SRF Meteo 4 bis 5 Beaufort. In Böen sind es um 6 Beaufort, also knapp 50 km/h."],
      ["Monate", "Am wichtigsten sind Juli und August. Die Station in Silvaplana ist im Winter geschlossen und öffnet laut Website im Mai, jene in Sils Maria im Juli."],
      ["So entsteht er", "Am Vormittag heizen sich im Bergell die steilen Felshänge auf. Dadurch strömt Luft das Bergell hinauf, über den Malojapass und weiter ins Oberengadin."],
      ["Das ändert ihn", "Wolken und Höhenwind aus Nord bis Südost schwächen ihn eher. Höhenwind aus West bis Südwest macht ihn oft stärker."],
      ["Prognose lesen", "Die meisten Prognosen rechnen die Thermik nicht ein. Der Wind ist darum oft stärker als angesagt. Swiss Kitesurf rät, Prognosen höchstens zwei Tage im Voraus zu nutzen."],
    ],
    rulesHeading: "Regeln auf dem Silvaplanersee",
    rulesIntro:
      "Diese Regeln stehen in der Wassersport-Broschüre der Gemeinde. Sie stammt von etwa 2018. Frag darum vor Ort nach, ob sich etwas geändert hat.",
    rules: [
      ["Zonenplan", "Er gilt für alle. Ein- und Ausstieg, Windsurfzone, Kitezone und Sperrzone sind darauf eingezeichnet."],
      ["Uferzone", "Die ersten 30 Meter vom Ufer darfst du nur zum Starten und Landen befahren, und nur an den markierten Stellen."],
      ["Gesperrte Seen", "Auf dem Lej Suot da Silvaplauna und dem Lej da Champfèr sind alle Wassersportgeräte verboten."],
      ["Julierwind", "Wind aus Westnordwest ist gefährlich: Er ist böig und weht vom Ufer weg."],
      ["Steine am Ufer", "Der Einstieg ist steinig. Schuhe schützen deine Füsse."],
      ["Uferweg", "Dort sind Leute zu Fuss und mit dem Velo unterwegs. Pass mit Board und Segel auf."],
      ["Keine private Schulung", "Unterrichten dürfen nur die Schulen vor Ort."],
    ],
    localHeading: "Kälte, Rettung und Parkplätze",
    local: [
      "Silvaplana liegt auf 1815 Metern. Nimm auch im Sommer einen Neoprenanzug mit, denn im Juli und August hat das Wasser im Mittel nur rund 16 Grad. Ein Anzug mit 4/3 mm ist dafür das Minimum.",
      "Swiss Kitesurf hat im Sommer ein Rettungsboot bereit. Verlass dich aber nicht darauf: Bei wenig Wind wirst du nur in Ausnahmefällen geholt. Fahr nur so weit hinaus, wie du zurückschwimmen kannst.",
      "Öffentliche Parkplätze gibt es oberhalb vom Sportzentrum Mulets, im Parkhaus Munterots und bei der Surlejbrücke. Alle kosten etwas.",
    ],
    sources: [
      { label: "SRF Meteo: Thermischer Wind Malojawind (2021)", href: URLS.srf2021 },
      { label: "SRF Meteo: Wassersportmekka Engadin (2024)", href: URLS.srf2024 },
      { label: "Gemeinde Silvaplana: Wassersport auf dem Silvaplanersee (PDF)", href: URLS.gemeinde },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Wann ist die beste Zeit zum Windsurfen in Silvaplana?", a: "Juli und August, an sonnigen Tagen. Der Malojawind setzt meist kurz vor Mittag ein und lässt ab dem späteren Nachmittag nach.", structured: true },
      { q: "Ist Silvaplana für Anfänger geeignet?", a: "Am Nachmittag ist der Wind für die ersten Versuche meist zu stark. Die Schule vor Ort empfiehlt Anfängern ihre Station in Sils Maria, eine kleine Bucht mit wenig Wellen. Dort weht der Wind vom Ufer weg, darum geh am Anfang nur mit der Schule hinaus.", structured: true },
      { q: "Was ist der Malojawind?", a: "Ein thermischer Wind aus dem Bergell. Er strömt tagsüber über den Malojapass ins Oberengadin und erreicht auf dem Silvaplanersee typisch 4 bis 5 Beaufort.", structured: true },
      { q: "Darf man in Silvaplana wingfoilen?", a: "Ja, wenn du die bewilligten Einstiege und den Zonenplan einhältst. Du brauchst eine Haftpflichtversicherung, die Wingfoilen ausdrücklich einschliesst.", structured: true },
      { q: "Kann ich in Silvaplana Material mieten?", a: "Ja. Windsurfing Silvaplana vermietet Material zum Windsurfen und Wingfoilen. Im Winter ist die Station geschlossen, schau vorher auf die Website.", structured: true },
      { q: "Was mache ich, wenn kein Wind weht?", a: "Pumpfoilen. Der Steg beim Camping ist kostenlos und extra dafür gebaut.", structured: true },
    ],
    moreHeading: "Weiter",
    missing: "Stimmt etwas nicht mehr? Schreib mir, dann passe ich die Seite an.",
    updated: "Alle Angaben geprüft am",
  },
  en: {
    title: "Windsurfing in Silvaplana: Wind and Rules",
    description:
      "Windsurfing, wingfoiling and pump foiling in Silvaplana, Switzerland: when the Maloja wind blows, where beginners start and which zones apply on the lake.",
    name: "Windsurfing in Silvaplana",
    heading: "WINDSURFING AND FOILING IN SILVAPLANA",
    lead: "Lake Silvaplana in the Upper Engadin is known for the Maloja wind. On sunny summer days it blows almost daily, usually from just before noon. Windsurfers have their own zone, and pump foilers have their own jetty.",
    about:
      "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. This is the lake where I train most in summer. At the 2026 Swiss Championship in Silvaplana I finished 2nd of 27 in the iQFOiL ranking and 3rd of 45 overall.",
    photo: {
      alt: "Devin Hauser with sail number SUI 134 foiling next to a sailor with AUT 53 on Lake Silvaplana, mountains behind",
      caption: "That is me on the left, SUI 134, at an iQFOiL regatta on Lake Silvaplana, August 2025. Photo © Sailing Energy",
    },
    tableHeading: "What you can do in Silvaplana",
    columns: ["Sport", "What you need to know"],
    spotsHeading: "Where to get on the water",
    spots: [
      {
        name: "Windsurfing",
        lake: "Silvaplana",
        start: "Its own zone, better for advanced riders",
        text: "In Silvaplana the Maloja wind blows towards the shore or along it, and there are waves. The school Windsurfing Silvaplana calls this station ideal for advanced riders. The windsurfing zone is marked with yellow buoys and with red poles on the shore, and kiting is banned inside it. You can rent equipment.",
        source: { label: "Windsurfing Silvaplana", href: URLS.schule },
      },
      {
        name: "First attempts",
        lake: "Sils Maria",
        start: "Small bay, flat water, lessons",
        text: "For beginners, the same school recommends its second station in Sils Maria: a small bay, flat water and a beach start. Children can join lessons from the age of 6. But the wind there blows offshore, away from the land. At the beginning, only go out with the school.",
        source: { label: "Windsurfing Silvaplana", href: URLS.schule },
      },
      {
        name: "Wingfoiling",
        lake: "Silvaplana",
        start: "Permitted entry points only, liability insurance needed",
        text: "You may only enter the water at the permitted points. Swiss Kitesurf requires liability insurance that explicitly covers wingfoiling and is valid in Switzerland. You also need to be a good swimmer. Lessons and rental equipment are available locally.",
        source: { label: "Swiss Kitesurf, wingfoil spot info (German)", href: URLS.kitesurf },
      },
      {
        name: "Pump foiling",
        lake: "jetty at the campsite",
        start: "Free jetty, works without wind",
        text: "By the harbour at the Silvaplana campsite there is a jetty that was built specially for pump foiling. It is free to use. It suits the morning well, before the Maloja wind arrives. Windsurfing Silvaplana offers dock start lessons.",
        source: { label: "Silvaplana Tourism", href: URLS.pump.en },
      },
    ],
    chooseHeading: "The Maloja wind: when and how hard it blows",
    choose: [
      ["Time of day", "It usually starts just before noon, builds quickly and slowly fades from late afternoon."],
      ["Strength", "SRF Meteo gives 4 to 5 Beaufort as typical. Gusts reach around 6 Beaufort, just under 50 km/h."],
      ["Months", "July and August matter most. The station in Silvaplana is closed in winter and opens in May according to its website, the one in Sils Maria in July."],
      ["How it forms", "In the morning the steep rock faces of the Bregaglia valley heat up. Air then flows up that valley, over the Maloja Pass and on into the Upper Engadin."],
      ["What changes it", "Clouds and upper winds from north to south-east tend to weaken it. Upper winds from west to south-west often make it stronger."],
      ["Reading the forecast", "Most forecasts do not include the thermal effect, so the wind is often stronger than predicted. Swiss Kitesurf advises using forecasts no more than two days ahead."],
    ],
    rulesHeading: "Rules on Lake Silvaplana",
    rulesIntro:
      "These rules come from the municipality's water sports brochure. It dates from around 2018, so ask locally whether anything has changed.",
    rules: [
      ["Zone plan", "It applies to everyone. It shows the entry and exit points, the windsurfing zone, the kite zone and the restricted zone."],
      ["Shore zone", "You may only use the first 30 metres from the shore for starting and landing, and only at the marked points."],
      ["Closed lakes", "All water sports equipment is banned on Lej Suot da Silvaplauna and Lej da Champfèr."],
      ["Julier wind", "Wind from the west-north-west is dangerous: it is gusty and blows away from the shore."],
      ["Stones on the shore", "The entry is stony. Shoes protect your feet."],
      ["Lakeside path", "People walk and cycle there. Take care with your board and sail."],
      ["No private teaching", "Only the local schools may teach."],
    ],
    localHeading: "Cold, rescue and parking",
    local: [
      "Silvaplana lies at 1,815 metres. Bring a wetsuit even in summer: in July and August the water averages only about 16 °C (61 °F). A 4/3 mm suit is the minimum.",
      "Swiss Kitesurf has a rescue boat ready in summer. But do not rely on it: in light wind you will only be picked up in exceptional cases. Only go out as far as you can swim back.",
      "Public car parks are above the Mulets sports centre, in the Munterots parking garage and by the Surlej bridge. You have to pay at all of them.",
    ],
    sources: [
      { label: "SRF Meteo: the Maloja wind (2021, German)", href: URLS.srf2021 },
      { label: "SRF Meteo: water sports in the Engadin (2024, German)", href: URLS.srf2024 },
      { label: "Municipality of Silvaplana: water sports brochure (PDF)", href: URLS.gemeinde },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "When is the best time to windsurf in Silvaplana?", a: "July and August, on sunny days. The Maloja wind usually starts just before noon and fades from late afternoon.", structured: true },
      { q: "Is Silvaplana good for beginners?", a: "In the afternoon the wind is usually too strong for first attempts. The local school recommends its station in Sils Maria to beginners, a small bay with flat water. The wind there blows away from the shore, so at the beginning only go out with the school.", structured: true },
      { q: "What is the Maloja wind?", a: "A thermal wind from the Bregaglia valley. During the day it flows over the Maloja Pass into the Upper Engadin and typically reaches 4 to 5 Beaufort on Lake Silvaplana.", structured: true },
      { q: "Can you wingfoil in Silvaplana?", a: "Yes, if you use the permitted entry points and follow the zone plan. You need liability insurance that explicitly covers wingfoiling.", structured: true },
      { q: "Can I rent equipment in Silvaplana?", a: "Yes. Windsurfing Silvaplana rents windsurfing and wingfoiling equipment. The station is closed in winter, so check the website first.", structured: true },
      { q: "What can I do when there is no wind?", a: "Pump foil. The jetty at the campsite is free and was built for exactly that.", structured: true },
    ],
    moreHeading: "More",
    missing: "Is something out of date? Write to me and I'll update the page.",
    updated: "All details checked on",
  },
};
