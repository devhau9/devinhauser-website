import type { Lang } from "./i18n";
import type { FaqItem } from "./pumpfoil";

/**
 * Pumpfoil-Spots Schweiz (seit 24.12.2026): Texte und Daten für Route, Sitemap
 * und Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLENLAGE: Jede Angabe stammt von der verlinkten Website des Anbieters,
 * der Gemeinde oder einer Behörde. Gelesen am 24.12.2026, nochmals geprüft am
 * 28.12.2026, auch die Seite der Stadt Zürich.
 * Neu am 28.12.2026:
 *   • Kurse in Zürich: Pumpfoilers.ch (Seite Einsteigerkurs, Helm und Weste
 *     nennt nur die deutsche Fassung) und Foil Club Zürichsee (Startseite)
 *   • Motorverbot: Bundesamt für Verkehr, Freizeitschifffahrt (Art. 121 Abs. 5
 *     BSV, mit oder ohne Foil).
 *   • Geplante Überarbeitung der Verordnung: Bundeskanzlei und EFV, Auszug aus
 *     den Zielen des Bundesrates 2027, Seite 92. Geplant ist erst die Vernehmlassung,
 *     im Fokus stehen unter anderem «innovative Wassersportgeräte». E-Foils sind
 *     dort nicht genannt und beschlossen ist nichts, darum steht hier kein Jahr.
 *     Gleicher Inhalt wie auf /foiling (src/lib/foiling.ts), bitte zusammen ändern.
 *   • Schwimmhilfe am Bodensee: Bodensee-Schifffahrts-Ordnung Art. 13.20 Abs. 3
 *     und 5. Stand-Up-Paddles «und ähnliche Geräte» brauchen sie erst ausserhalb
 *     der Uferzone von 300 Metern (Art. 6.11), Segelfahrzeuge schon ab dem Ufer.
 *     Das Pumpfoil nennt die Ordnung nicht.
 *   • Abstand zum Ufer: Binnenschifffahrtsverordnung Art. 42 mit Art. 16 Abs. 2
 *     Bst. b. Schiffe unter 2,50 Metern bleiben in der Zone bis 150 Meter. Die
 *     Verordnung nennt kein Foil, und keine gefundene Behörde wendet den Artikel
 *     ausdrücklich auf Pumpfoils an. Die Stadt Zürich stützt die Beschriftung
 *     aber auf Art. 16 Abs. 2 Bst. b. Darum steht hier eine Empfehlung mit dem
 *     Wortlaut der Regel, kein Verbot.
 * Bewusst OHNE Preise, Termine und Telefonnummern: Das ändert sich, dafür steht
 * der Link da.
 *
 * NICHT BEHAUPTET: eine Rangliste, eigene Tests aller Orte, eine Partnerschaft
 * mit den Anbietern oder Lektionen bei Devin.
 */
export const SPOTS_PATH = "/pumpfoil/spots-schweiz";
export const SPOTS_PUBLISHED = "2026-12-24";
/** Letzte inhaltliche Änderung. Wann welche Quelle gelesen wurde, steht oben. */
export const SPOTS_UPDATED = "2026-12-28";

export type Spot = {
  name: string;
  lake: string;
  /** Kurzfassung für die Tabelle. */
  start: string;
  text: string;
  source: { label: string; href: string };
};

type Rule = [title: string, text: string];

export type SpotsText = {
  title: string;
  description: string;
  name: string;
  heading: string;
  lead: string;
  about: string;
  tableHeading: string;
  columns: [string, string];
  spotsHeading: string;
  spots: Spot[];
  chooseHeading: string;
  choose: Rule[];
  rulesHeading: string;
  rulesIntro: string;
  rules: Rule[];
  zurichHeading: string;
  zurich: string[];
  faqHeading: string;
  faq: FaqItem[];
  moreHeading: string;
  missing: string;
  updated: string;
};

const RULES_URL = "https://www.stadt-zuerich.ch/de/stadtleben/sport-und-erholung/gewaesser/pumpfoiling.html";

const URLS = {
  silvaplana: { de: "https://silvaplana.ch/aktivitaten/pump-foiling", en: "https://silvaplana.ch/en/aktivitaten/pump-foiling" },
  alpnach: "https://www.surfstation-alpnachersee.ch/pumpfoil-kurs",
  meilen: "https://foilclubzurichsee.ch/",
  nidau: "https://sunsetshop.ch/pumpfoil-sup-wing-kite-kurse/",
  cologny: "https://www.trop.ch/sports/foil.html",
  zurich: { de: "https://pumpfoilers.ch/project/einsteigerkurs/", en: "https://pumpfoilers.ch/en/project/beginnercourse/" },
  bav: "https://www.bav.admin.ch/de/freizeitschifffahrt",
  revision: "https://www.efd.admin.ch/dam/de/sd-web/f7XO6yGUAltF/auszug-2027-bund.pdf",
  bodensee: "https://www.fedlex.admin.ch/eli/cc/1976/1338_1338_1338/de",
  bsv: "https://www.fedlex.admin.ch/eli/cc/1979/337_337_337/de",
} as const;

/** Quellen zu den Regeln, zu den Kursen in Zürich, zum E-Foil und zum Bodensee. Sie stehen unter dem Abschnitt Zürich. */
export const SPOTS_SOURCES: Record<Lang, { label: string; href: string }[]> = {
  de: [
    { label: "Stadt Zürich: Pumpfoiling, Regeln und Sicherheitshinweise", href: RULES_URL },
    { label: "Pumpfoilers.ch: Einsteigerkurs", href: URLS.zurich.de },
    { label: "Bundesamt für Verkehr: Freizeitschifffahrt, Motorverbot für Surfbretter", href: URLS.bav },
    { label: "Bundeskanzlei und Finanzverwaltung: geplante Totalrevision der Binnenschifffahrtsverordnung (PDF, Seite 92)", href: URLS.revision },
    { label: "Bund: Binnenschifffahrtsverordnung", href: URLS.bsv },
    { label: "Bund: Bodensee-Schifffahrts-Ordnung", href: URLS.bodensee },
  ],
  en: [
    { label: "City of Zurich: pump foiling rules and safety (in German)", href: RULES_URL },
    { label: "Pumpfoilers.ch: beginner course", href: URLS.zurich.en },
    { label: "Federal Office of Transport: leisure boating, motor ban for surfboards (in German)", href: URLS.bav },
    { label: "Federal Chancellery and Finance Administration: planned full revision of the inland navigation ordinance (PDF, page 92, in German)", href: URLS.revision },
    { label: "Swiss Confederation: inland navigation ordinance (in German)", href: URLS.bsv },
    { label: "Swiss Confederation: Lake Constance navigation ordinance (in German)", href: URLS.bodensee },
  ],
};

export const SPOTS_TEXT: Record<Lang, SpotsText> = {
  de: {
    title: "Pumpfoil-Spots Schweiz: 5 Orte und Regeln",
    description:
      "Wo kannst du in der Schweiz pumpfoilen? Fünf Orte von Silvaplana bis Genf mit Angaben zu Steg und Kursen, dazu die wichtigsten Regeln auf dem See.",
    name: "Pumpfoil-Spots Schweiz",
    heading: "PUMPFOIL-SPOTS IN DER SCHWEIZ",
    lead: "Ein frei nutzbarer Steg, der extra fürs Pumpfoilen gebaut wurde, steht in Silvaplana. Kurse gibt es zum Beispiel auch am Alpnachersee, in Nidau am Bielersee und in Cologny bei Genf, Coaching und eine Community in Meilen am Zürichsee. Für Zürich gibt es weiter unten einen eigenen Abschnitt mit Kursen und Regeln.",
    about:
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Diese Übersicht ist eine Auswahl, keine Rangliste. Die Angaben stammen von den Anbietern und Gemeinden selbst. Ein See allein ist noch kein Startplatz: Entscheidend ist, ob du vom Steg starten darfst.",
    tableHeading: "Die fünf Orte im Überblick",
    columns: ["Ort", "Start"],
    spotsHeading: "Was du über jeden Ort wissen musst",
    spots: [
      {
        name: "Silvaplana",
        lake: "Silvaplanersee",
        start: "Eigener Pumpfoil-Steg, frei nutzbar",
        text: "Beim Camping, nahe dem Hafen, steht ein Steg, der speziell fürs Pumpfoilen gebaut wurde. Du kannst ihn kostenlos nutzen. Kurse und Mietmaterial gibt es bei der Wassersportschule, sie hat im Winter Pause. Rund um den See gilt eine Uferschutzzone, darum nur die offiziellen Ein- und Ausstiege benutzen. Auf dem Lej Suot und dem Lej da Champfèr ist Wassersport verboten.",
        source: { label: "Silvaplana Tourismus", href: URLS.silvaplana.de },
      },
      {
        name: "Alpnach",
        lake: "Alpnachersee (Vierwaldstättersee)",
        start: "Privater Steg, im Kurs",
        text: "Die Surfstation unterrichtet in kleinen Gruppen an ihrem privaten Steg. Das Kursboard hat einen Haltegriff, das macht die ersten Versuche einfacher. Material kannst du auch mieten. Ob du damit den Steg nutzen darfst, steht nicht auf der Website, also vorher fragen.",
        source: { label: "Surfstation Alpnachersee", href: URLS.alpnach },
      },
      {
        name: "Meilen",
        lake: "Zürichsee",
        start: "Über den Club, kein öffentlicher Startplatz genannt",
        text: "Hier trifft sich die Pump-Community des Foil Club Zürichsee, laut Club das ganze Jahr. Coachings für den Einstieg, den Start vom Steg und längere Strecken gibt es auf Anfrage, Material ist vorhanden. Gut, wenn du Anschluss suchst.",
        source: { label: "Foil Club Zürichsee", href: URLS.meilen },
      },
      {
        name: "Nidau",
        lake: "Bielersee",
        start: "Kursort, kein öffentlicher Startplatz genannt",
        text: "Der Sunsetshop am Barkenhafen gibt Einsteigerkurse mit Trockenübungen am Ufer und ersten Versuchen im Wasser. Vorkenntnisse brauchst du keine, das Material ist dabei. Der Shop hat bis Ende Februar Winterpause.",
        source: { label: "Sunsetshop Nidau", href: URLS.nidau },
      },
      {
        name: "Cologny",
        lake: "Genfersee",
        start: "Ponton, mit Kurs oder Miete",
        text: "Tropical Corner am Quai de Cologny bietet Pumpfoil-Kurse und Miete an. Gestartet wird laut Anbieter vom Ende des Pontons. Die Website ist auf Französisch.",
        source: { label: "Tropical Corner", href: URLS.cologny },
      },
    ],
    chooseHeading: "Welcher Ort passt zu dir?",
    choose: [
      ["Du hast noch nie gepumpt", "Nimm einen Kurs, zum Beispiel in Silvaplana, am Alpnachersee, in Zürich, Nidau oder Cologny. Den Start vom Steg lernst du mit jemandem daneben schneller und sicherer."],
      ["Du hast eigenes Material", "Silvaplana ist der einzige der fünf Orte, bei dem ein frei nutzbarer Pumpfoil-Steg offiziell ausgewiesen ist."],
      ["Du suchst Leute zum Pumpen", "Der Foil Club Zürichsee in Meilen trifft sich regelmässig."],
    ],
    rulesHeading: "Pumpfoil-Regeln in der Schweiz",
    rulesIntro: "Ein Pumpfoil gilt in der Schweiz als Schiff. Diese Regeln stützen sich auf die Binnenschifffahrtsverordnung des Bundes. Einzelne Orte haben zusätzliche Regeln, und auf Grenzseen wie dem Genfersee und dem Bodensee gelten eigene Vorschriften.",
    rules: [
      ["Board anschreiben", "Name und Adresse müssen gut sichtbar auf dem Board stehen, am besten auch die Handynummer. Ein Kennzeichen brauchst du nicht."],
      ["Schwimmhilfe", "Weiter als 300 Meter vom Ufer und auf Flüssen musst du mindestens eine Schwimmhilfe mit 50 Newton Auftrieb dabeihaben. Die Stadt Zürich empfiehlt, sie immer zu tragen."],
      ["Nah am Ufer bleiben", "Bleib am besten höchstens 150 Meter vom Ufer entfernt. Schiffe unter 2,50 Meter Länge dürfen laut Bund nicht weiter hinaus, ausser ein anderes Schiff begleitet sie. Pumpfoils sind in der Verordnung nicht ausdrücklich genannt."],
      ["Kein Vortritt", "Du weichst Kursschiffen, Segelschiffen, Motorbooten, Ruder- und Paddelbooten aus. Zu Schwimmenden hältst du Abstand."],
      ["Gesperrte Flächen", "Gelbe Bojen markieren Sperrflächen wie Badeanlagen und Naturschutzgebiete. Auch Schiffstege, Hafeneinfahrten und Bojenfelder bleiben frei."],
      ["Licht", "Bei Nebel, Dämmerung und in der Nacht brauchst du ein weisses Rundumlicht."],
      ["Sturmwarnung", "Blinkt das orange Licht am Ufer etwa 40 Mal pro Minute, bleib nahe am Ufer. Bei etwa 90 Mal pro Minute sofort raus aus dem Wasser."],
      ["Kein Motor", "E-Foils und motorisierte Surfbretter sind in der Schweiz verboten."],
    ],
    zurichHeading: "Pumpfoil lernen in Zürich: Kurse und Regeln",
    zurich: [
      "Einsteigerkurse gibt es zum Beispiel bei der Schule Pumpfoilers.ch, in der Regel am Zürichsee im Bereich Zürichhorn und Tiefenbrunnen. Du musst 50 Meter im offenen Wasser schwimmen können. Helm und Prallschutzweste stellt dir die Schule, den Termin vereinbarst du direkt mit ihr. Auch der Foil Club Zürichsee in Meilen coacht Einsteiger, einzeln oder in kleinen Gruppen.",
      "Auf dem Zürichsee ist Pumpfoilen erlaubt, solange du die Regeln oben einhältst. Einen offiziellen Pumpfoil-Steg nennt die Stadt auf ihrer Seite nicht.",
      "Auf der Limmat gelten strengere Regeln. Von der Quaibrücke bis zur Münsterbrücke rät die Stadt vom Pumpfoilen ab, weil dort viele Motorboote fahren. Zwischen Münsterbrücke und Bad Oberer Letten ist das Befahren verboten. Bei den Flussbädern Oberer und Unterer Letten ist es während der Öffnungszeiten nicht erlaubt. Vom Wipkingerpark in Richtung Höngger Wehr ist es erlaubt, die Stadt rät aber davon ab. Rund 270 Meter vor dem Wehr beginnt eine Sperrzone mit gelben Bojen. Die Ausstiege sind auf der linken Seite. Am Wehr besteht Lebensgefahr.",
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      {
        q: "Wo kann man in der Schweiz pumpfoilen?",
        a: "Auf vielen Seen, wenn du vom Steg starten darfst und die Fläche nicht gesperrt ist. Einen eigenen, frei nutzbaren Pumpfoil-Steg gibt es in Silvaplana beim Camping.",
        structured: true,
      },
      {
        q: "Darf ich von jedem Steg starten?",
        a: "Nein. Viele Stege sind privat oder für Schiffe reserviert. Frag vorher die Gemeinde, den Hafen oder die Besitzer.",
        structured: true,
      },
      {
        q: "Brauche ich beim Pumpfoilen eine Schwimmweste?",
        a: "Weiter als 300 Meter vom Ufer und auf Flüssen musst du mindestens eine Schwimmhilfe mit 50 Newton Auftrieb dabeihaben. Näher am Ufer ist sie auf den meisten Seen nicht vorgeschrieben, trag sie aber am besten immer. Auf dem Bodensee gilt für Stand-up-Paddles und ähnliche Geräte dieselbe Grenze von 300 Metern. Auf anderen Grenzseen können eigene Regeln gelten.",
        structured: true,
      },
      {
        q: "Muss ich mein Pumpfoil einlösen?",
        a: "Nein, ein Kennzeichen gibt es nicht. Dein Name und deine Adresse müssen aber gut sichtbar auf dem Board stehen.",
        structured: true,
      },
      {
        q: "Sind E-Foils in der Schweiz erlaubt?",
        a: "Nein, sie sind verboten (Stand Dezember 2026). Laut Bundesamt für Verkehr dürfen Surfbretter in der Schweiz keinen Motor haben, egal ob mit oder ohne Foil. Der Bund will die Schifffahrtsverordnung überarbeiten, und dabei geht es auch um neue Wassersportgeräte. Ob sich für E-Foils etwas ändert, ist offen. Pumpfoil, Wingfoil und Windfoil kommen ohne Motor aus.",
        structured: true,
      },
    ],
    moreHeading: "Weiter",
    missing: "Fehlt ein Ort oder stimmt etwas nicht mehr? Schreib mir, dann passe ich die Seite an.",
    updated: "Zuletzt überarbeitet am",
  },
  en: {
    title: "Pump Foil Spots in Switzerland: 5 Places",
    description:
      "Where can you pump foil in Switzerland? Five places from Silvaplana to Geneva, with details on jetties and lessons, plus the key rules on the lake.",
    name: "Pump foil spots Switzerland",
    heading: "PUMP FOIL SPOTS IN SWITZERLAND",
    lead: "Silvaplana has a jetty that was built specially for pump foiling and is free to use. You can also take lessons on Lake Alpnach, in Nidau on Lake Biel and in Cologny near Geneva. In Meilen on Lake Zurich you will find coaching and a community. Zurich has its own section further down, with lessons and rules.",
    about:
      "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. This is a selection, not a ranking. The details come from the providers and municipalities themselves. A lake alone is not a launch spot: what matters is whether you are allowed to start from a jetty there.",
    tableHeading: "The five places at a glance",
    columns: ["Place", "Start"],
    spotsHeading: "What to know about each place",
    spots: [
      {
        name: "Silvaplana",
        lake: "Lake Silvaplana",
        start: "Dedicated pump foil jetty, free to use",
        text: "At the campsite near the harbour there is a jetty built specially for pump foiling. You can use it free of charge. Lessons and rental gear are available from the water sports school, which is closed in winter. The shore around the lake is a protected zone, so only use the official entry and exit points. Water sports are banned on Lej Suot and Lej da Champfèr.",
        source: { label: "Silvaplana Tourism", href: URLS.silvaplana.en },
      },
      {
        name: "Alpnach",
        lake: "Lake Alpnach (Lake Lucerne)",
        start: "Private jetty, during lessons",
        text: "The Surfstation teaches small groups at its private jetty. The board used in lessons has a handle, which makes the first attempts easier. You can also rent gear. The website does not say whether that includes using the jetty, so ask first.",
        source: { label: "Surfstation Alpnachersee (in German)", href: URLS.alpnach },
      },
      {
        name: "Meilen",
        lake: "Lake Zurich",
        start: "Through the club, no public launch spot named",
        text: "This is where the pump community of Foil Club Zürichsee meets, all year round according to the club. Coaching for beginners, dock starts and longer distances is available on request, and they have gear. A good choice if you are looking for people to ride with.",
        source: { label: "Foil Club Zürichsee (in German)", href: URLS.meilen },
      },
      {
        name: "Nidau",
        lake: "Lake Biel",
        start: "Lesson location, no public launch spot named",
        text: "Sunsetshop at the Barkenhafen runs beginner lessons with dry practice on shore and first attempts in the water. No experience needed, gear is included. The shop has a winter break until the end of February.",
        source: { label: "Sunsetshop Nidau", href: "https://sunsetshop.ch/en/pumpfoil-sup-wing-kite-kurse/" },
      },
      {
        name: "Cologny",
        lake: "Lake Geneva",
        start: "Pontoon, with a lesson or rental",
        text: "Tropical Corner on Quai de Cologny offers pump foil lessons and rental. According to the provider, you start from the end of the pontoon. The website is in French.",
        source: { label: "Tropical Corner", href: URLS.cologny },
      },
    ],
    chooseHeading: "Which place suits you?",
    choose: [
      ["You have never pumped before", "Take a lesson, for example in Silvaplana, on Lake Alpnach, in Zurich, Nidau or Cologny. You learn the dock start faster and more safely with someone next to you."],
      ["You have your own gear", "Silvaplana is the only one of the five where a free pump foil jetty is officially listed."],
      ["You want people to pump with", "Foil Club Zürichsee in Meilen meets regularly."],
    ],
    rulesHeading: "Pump foil rules in Switzerland",
    rulesIntro: "In Switzerland a pump foil counts as a vessel. These rules are based on the federal inland navigation ordinance. Some places have extra rules, and border lakes such as Lake Geneva and Lake Constance have regulations of their own.",
    rules: [
      ["Label your board", "Your name and address must be clearly visible on the board, ideally with your mobile number. You don't need a registration number."],
      ["Buoyancy aid", "More than 300 metres from shore and on rivers you must carry at least a buoyancy aid with 50 newtons of buoyancy. The City of Zurich recommends wearing it at all times."],
      ["Stay close to shore", "It is best to stay within 150 metres of the shore. Under federal rules, craft shorter than 2.50 metres may not go further out unless another boat accompanies them. The ordinance does not mention pump foils by name."],
      ["No right of way", "You give way to passenger boats, sailing boats, motor boats, rowing boats, canoes and kayaks. Keep your distance from swimmers."],
      ["Closed areas", "Yellow buoys mark closed areas such as bathing areas and nature reserves. Keep ferry landings, harbour entrances and mooring fields clear too."],
      ["Light", "In fog, at dusk and at night you need a white all-round light."],
      ["Storm warning", "If the orange light on shore flashes about 40 times a minute, stay close to shore. At about 90 times a minute, get out of the water immediately."],
      ["No motor", "E-foils and motorised surfboards are banned in Switzerland."],
    ],
    zurichHeading: "Learn to pump foil in Zurich: lessons and rules",
    zurich: [
      "The school Pumpfoilers.ch, for example, runs beginner lessons, usually on Lake Zurich around Zürichhorn and Tiefenbrunnen. You must be able to swim 50 metres in open water. The school provides a helmet and an impact vest, and you arrange the date with them directly. Foil Club Zürichsee in Meilen also coaches beginners, one to one or in small groups.",
      "Pump foiling is allowed on Lake Zurich as long as you follow the rules above. The city does not name an official pump foil jetty on its page.",
      "The Limmat river has more restrictions. From Quaibrücke to Münsterbrücke the city advises against pump foiling, because there are many motor boats. Between Münsterbrücke and Bad Oberer Letten it is off limits. At the Oberer and Unterer Letten river baths it is not allowed during opening hours. From Wipkingerpark towards the Höngg weir it is allowed, but the city advises against it. About 270 metres before the weir, a closed zone marked with yellow buoys begins. The exits are on the left side. The weir is life-threatening.",
    ],
    faqHeading: "Frequently asked questions",
    faq: [
      {
        q: "Where can you pump foil in Switzerland?",
        a: "On many lakes, as long as you are allowed to start from the jetty and the area is not closed. Silvaplana has a dedicated, free pump foil jetty at the campsite.",
        structured: true,
      },
      {
        q: "Can I start from any jetty?",
        a: "No. Many jetties are private or reserved for boats. Ask the municipality, the harbour or the owner first.",
        structured: true,
      },
      {
        q: "Do I need a life jacket for pump foiling?",
        a: "More than 300 metres from shore and on rivers you must carry at least a buoyancy aid with 50 newtons of buoyancy. Closer to shore most lakes do not require it, but it is best to always wear one. On Lake Constance the same 300 metre limit applies to stand-up paddle boards and similar craft. Other border lakes may have their own rules.",
        structured: true,
      },
      {
        q: "Do I have to register my pump foil?",
        a: "No, there is no registration number. But your name and address must be clearly visible on the board.",
        structured: true,
      },
      {
        q: "Are e-foils allowed in Switzerland?",
        a: "No, they are banned (as of December 2026). According to the Federal Office of Transport, surfboards may not have a motor in Switzerland, with or without a foil. The Swiss government plans to revise the rules for lakes and rivers, and new water sports equipment is part of that. It is not yet clear whether anything will change for e-foils. Pump foiling, wingfoiling and windfoiling work without a motor.",
        structured: true,
      },
    ],
    moreHeading: "More",
    missing: "Is a place missing or something out of date? Write to me and I'll update the page.",
    updated: "Last updated on",
  },
};
