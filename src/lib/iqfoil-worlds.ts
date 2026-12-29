import type { Lang } from "./i18n";
import type { IqfoilRulesText } from "./iqfoil-rules";

/**
 * iQFOiL-WM 2027 in Fortaleza (seit 29.12.2026): Texte und Daten für Route,
 * Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden diese
 * Datei direkt.
 *
 * QUELLEN (alle gelesen am 29.12.2026):
 *   Renntage, Programm, Startzeiten,   World Sailing, Notice of Race, Fassung 6
 *   Ort, Kurse, Startplätze            vom 24.12.2026 (Punkte 1.2.4, 1.2.5, 2.1.2,
 *                                      4.9, 7.1, 8.1 bis 8.7, 11.2, 12.1, Addendum 1)
 *   Vier Rennen pro Tag, Finals,       World Sailing, Folien der Infositzung vom
 *   Übertragung                        17.12.2026 (Seiten 6 und 10, Entwurf)
 *   Startliste                         Event-Seite, Entries, Stand 29.12.2026
 *   Finals und Titel 2026              iQFOiL Class, 12.09.2026
 *   40 Prozent der Plätze              World Sailing, Qualification System, 10.07.2026
 *   Zehn Plätze pro Geschlecht         Qualifikationssystem von IOC und World Sailing,
 *                                      Fassung 12.05.2026, Tabelle D.1.2 (10 von 25)
 *   Wind                               Windfinder (Flughafen Fortaleza, Cumbuco) und
 *                                      World Sailing, Rückblick Testevent, 13.02.2026
 *   Zeitzone                           timeanddate.com: Fortaleza ganzjährig UTC−3
 *
 * NICHT BEHAUPTET: ob Devin startet, Namen der gemeldeten Schweizerinnen und
 * Schweizer (Liste ist provisorisch), Finalformat und Ort der Finals 2027, Link
 * zum Livestream, Sender in der Schweiz, Tickets.
 *
 * NACHTRÄGE: 1. ab 5. Januar 2027, sobald die Segelanweisungen da sind:
 * Startzeiten, Finalformat, Link zum Stream. 2. nach dem 22. Januar: Podest,
 * Schweizer Ränge, neuer Titel und neue Einleitung.
 */
export const IQFOIL_WORLDS_PATH = "/iqfoil/world-championship";
export const IQFOIL_WORLDS_PUBLISHED = "2026-12-29";
export const IQFOIL_WORLDS_UPDATED = "2026-12-29";

const EVENT = "https://fortaleza2027.sailing.org";

const HREF = {
  event: `${EVENT}/`,
  documents: `${EVENT}/documents/`,
  schedule: `${EVENT}/schedule/`,
  status: `${EVENT}/competition-status/`,
  resultsMen: `${EVENT}/results/men-s-windsurfing/`,
  resultsWomen: `${EVENT}/results/women-s-windsurfing/`,
  entriesMen: `${EVENT}/entries/men-s-windsurfing/`,
  entriesWomen: `${EVENT}/entries/women-s-windsurfing/`,
  streamWorldSailing: "https://www.youtube.com/@WorldSailingTV/streams",
  streamClass: "https://www.youtube.com/@iqfoilclass/streams",
  draft: "https://dam.sailing.org/ws-01ma5281ssy9xz46da38p797hh/original.pdf",
  quota: "https://www.sailing.org/wp-content/uploads/2026/06/WSC-Fortaleza-2027-Qualification-System_10-July-2026.pdf",
  champions: "https://www.iqfoilclassofficial.org/post/2026-musto-iqfoil-world-championships-tamar-steinberg-and-luuc-van-opzeeland-crowned-world-champions",
  testEvent: "https://sailing.org/2026/02/13/fortaleza-test-event-sets-the-stage-for-a-successful-2027-world-sailing-championship/",
  windAirport: "https://www.windfinder.com/windstatistics/fortaleza",
  windCoast: "https://www.windfinder.com/windstatistics/cumbuco_beach",
  timeZone: "https://www.timeanddate.com/time/zone/brazil/fortaleza",
};

export type IqfoilWorldsText = IqfoilRulesText & {
  /** Direkte Wege zu Stream, Resultaten und Zeitplan, unter der Einleitung. */
  links: { heading: string; items: { label: string; href: string }[]; note: string };
};

export const IQFOIL_WORLDS_TEXT: Record<Lang, IqfoilWorldsText> = {
  de: {
    title: "iQFOiL-WM 2027: Termine, live, Resultate",
    description:
      "iQFOiL-WM 2027 in Fortaleza: Renntage 17. bis 22. Januar, Startzeiten in Schweizer Zeit, Livestream, Resultate, Format und Wind im Januar.",
    name: "iQFOiL-WM 2027",
    parent: "Was ist iQFOiL?",
    heading: "iQFOiL-WM 2027 IN FORTALEZA",
    lead: "Die iQFOiL-WM 2027 läuft vom 17. bis 22. Januar in Fortaleza, Brasilien. Die Finals sind für Freitag, 22. Januar, geplant. In der Schweiz ist es vier Stunden später als dort: Am ersten Tag startet kein Rennen vor 15 Uhr Schweizer Zeit.",
    links: {
      heading: "Livestream, Resultate und Zeitplan",
      items: [
        { label: "Livestream: World Sailing TV auf YouTube", href: HREF.streamWorldSailing },
        { label: "Livestream: iQFOiL-Klasse auf YouTube", href: HREF.streamClass },
        { label: "Resultate Männer", href: HREF.resultsMen },
        { label: "Resultate Frauen", href: HREF.resultsWomen },
        { label: "Offizieller Zeitplan", href: HREF.schedule },
        { label: "Rennstatus", href: HREF.status },
        { label: "Startliste Männer", href: HREF.entriesMen },
        { label: "Startliste Frauen", href: HREF.entriesWomen },
      ],
      note: "Das sind die offiziellen Seiten, auf Englisch. Zeitplan und Resultate waren am 29. Dezember 2026 noch leer.",
    },
    sections: [
      {
        heading: "Programm in Schweizer Zeit",
        texts: [
          "Männer und Frauen fahren an den gleichen Tagen. Am 17. Januar beginnt das erste Startverfahren frühestens um 11 Uhr Ortszeit. An den anderen Tagen kann es früher losgehen. Am Finaltag beginnt nach 17 Uhr Ortszeit keines mehr.",
        ],
        table: {
          head: ["Datum", "Programm", "Fortaleza", "Schweiz"],
          rows: [
            ["16. Jan.", "Eröffnungsfeier", "17 Uhr", "21 Uhr"],
            ["17. Jan.", "Qualifikation", "ab 11 Uhr", "ab 15 Uhr"],
            ["18.–21. Jan.", "Qualifikation", "laut Zeitplan", "plus 4 Stunden"],
            ["22. Jan.", "Finals", "bis etwa 17 Uhr", "bis etwa 21 Uhr"],
            ["23. Jan.", "Siegerehrung und Schlussfeier", "18 Uhr", "22 Uhr"],
          ],
          note: "Die Renntage stehen in der Ausschreibung vom 24. Dezember 2026. Ein Entwurf vom 17. Dezember sieht vom 17. bis 21. Januar je vier Rennen pro Tag vor. Die genauen Startzeiten kommen mit den Segelanweisungen. World Sailing hat sie bis spätestens 5. Januar angekündigt. Je nach Wind kann sich der Plan ändern.",
        },
      },
      {
        heading: "So schaust du zu",
        texts: [
          "Die Qualifikation siehst du am ehesten auf YouTube, bei World Sailing TV oder auf dem Kanal der iQFOiL-Klasse. Dort liefen die letzten drei Tage der WM 2026. Für die Finals plant World Sailing eine volle Übertragung, auch mit TV-Sendern. Welcher Sender sie in der Schweiz zeigt, war am 29. Dezember 2026 nicht bekannt, und einen Link gab es noch nicht.",
        ],
        points: [
          ["Flaggen auf den Segeln", "Jedes Segel trägt die Landesflagge. So findest du dein Land im Feld."],
          ["Farbige Leibchen", "Für die ersten drei der Gesamtwertung sind farbige Leibchen vorgesehen."],
          ["Schiedsrichter auf dem Wasser", "In den Finals entscheiden Schiedsrichter sofort. Eine Strafe siehst du also während des Rennens."],
        ],
      },
      {
        heading: "Rennformate und Finals",
        texts: [
          "Zuerst kommt die Qualifikation, dann kommen die Finals. Die Ausschreibung nennt Kurse gegen den Wind und zurück, Sprints im Slalom und Sprints gegen den Wind. Ein Marathon kommt darin nicht vor.",
          "Das Finalformat steht erst in den Segelanweisungen. An der WM 2026 kamen die besten zehn weiter. Rang 6 bis 10 begann im Viertelfinal, Rang 3 bis 5 im Halbfinal, Rang 1 und 2 im Final. Wie die Punkte zählen, steht bei den [iQFOiL-Regeln](/iqfoil/rules).",
        ],
      },
      {
        heading: "Wer startet",
        texts: [
          "Für Männer und Frauen gibt es je 90 Startplätze. Auf der provisorischen Liste vom 29. Dezember 2026 stehen rund 80 Männer aus 43 Ländern und rund 60 Frauen aus 32 Ländern.",
        ],
        points: [
          ["Titelverteidiger", "Luuc van Opzeeland (Niederlande) und Tamar Steinberg (Israel) gewannen die WM 2026 in Weymouth. Beide stehen auf der Liste."],
          ["Schweiz", "Vier Männer und eine Frau sind gemeldet. Die Namen stehen auf der offiziellen Startliste oben auf dieser Seite."],
        ],
      },
      {
        heading: "Startplätze für die nächsten Olympischen Spiele",
        texts: [
          "In Fortaleza werden die ersten Startplätze für die nächsten Olympischen Spiele vergeben. Im iQFOiL bekommen zehn Länder bei den Männern und zehn bei den Frauen einen Platz. Das sind 40 Prozent aller Plätze im iQFOiL. Der Platz gehört dem Land, nicht der Person. Jedes Land kann pro Wettbewerb nur einen holen, auch wenn mehrere weit vorne sind.",
          "Länder ohne Platz haben danach weitere Chancen: in Europa an der EM im September, später an einer letzten Qualifikationsregatta. Das Datum der EM steht im [iQFOiL-Kalender 2027](/iqfoil/calendar).",
        ],
      },
      {
        heading: "Wind in Fortaleza im Januar",
        texts: [
          "Im Januar weht der Passat aus Ost bis Ostsüdost, im Mittel mit 10 bis 12 Knoten. Beim Testevent Ende Januar 2026 meldete World Sailing oft Böen von 20 bis 24 Knoten und dazu Wellen.",
        ],
        table: {
          head: ["Messstation", "Januar", "Stärkster Monat", "Richtung im Januar"],
          rows: [
            ["Flughafen Fortaleza", "10 Knoten", "September, 14 Knoten", "Ost"],
            ["Cumbuco, Küste", "12 Knoten", "Oktober, 16 Knoten", "Ostsüdost"],
          ],
          note: "Mittelwerte von Windfinder aus Messungen am Tag, bis November 2026. Cumbuco liegt rund 27 km vom Flughafen entfernt.",
        },
      },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Wann ist die iQFOiL-WM 2027?", a: "Vom 17. bis 22. Januar 2027. Die Finals sind am 22. Januar geplant. Der ganze Anlass, die World Sailing Championships mit Dinghy und Kite, dauert vom 15. bis 23. Januar.", structured: true },
      { q: "Wo findet die iQFOiL-WM 2027 statt?", a: "In Fortaleza im Nordosten von Brasilien. Das Windsurfen hat seine Basis beim Marina Park Hotel.", structured: true },
      { q: "Um welche Zeit sind die Rennen in der Schweiz?", a: "In der Schweiz ist es vier Stunden später als in Fortaleza. 11 Uhr dort ist 15 Uhr hier. Am 17. Januar startet kein Rennen vor 15 Uhr Schweizer Zeit.", structured: true },
      { q: "Wo kann ich die iQFOiL-WM 2027 live schauen?", a: "Die Qualifikation am ehesten auf YouTube, bei World Sailing TV oder auf dem Kanal der iQFOiL-Klasse. Für die Finals plant World Sailing eine volle Übertragung, auch mit TV-Sendern. Am 29. Dezember 2026 gab es noch keinen Link und keinen bestätigten Sender für die Schweiz.", structured: true },
      { q: "Wo finde ich die Resultate?", a: "Auf der offiziellen Event-Seite fortaleza2027.sailing.org unter «Results», getrennt für Männer und Frauen.", structured: true },
      { q: "Wer ist Titelverteidiger?", a: "Luuc van Opzeeland aus den Niederlanden und Tamar Steinberg aus Israel. Sie gewannen die WM im September 2026 in Weymouth.", structured: true },
      { q: "Wie viele Olympiaplätze gibt es in Fortaleza?", a: "Im iQFOiL zehn bei den Männern und zehn bei den Frauen. Jedes Land kann pro Wettbewerb höchstens einen holen.", structured: true },
      { q: "Ist das auch die Windsurf-WM 2027?", a: "Es ist die WM der olympischen Windsurfklasse iQFOiL. Slalom, Freestyle und Wave haben eigene Kalender.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "World Sailing: offizielle Event-Seite (Englisch)", href: HREF.event },
      { label: "World Sailing: Ausschreibung und weitere Dokumente (Englisch)", href: HREF.documents },
      { label: "World Sailing: Entwurf des Zeitplans vom 17. Dezember 2026 (PDF, Englisch)", href: HREF.draft },
      { label: "World Sailing: Qualifikation für Fortaleza 2027 (PDF, Englisch)", href: HREF.quota },
      { label: "iQFOiL Class: Weltmeisterin und Weltmeister 2026 (Englisch)", href: HREF.champions },
      { label: "World Sailing: Rückblick auf das Testevent 2026 (Englisch)", href: HREF.testEvent },
      { label: "Windfinder: Windstatistik Flughafen Fortaleza (Englisch)", href: HREF.windAirport },
      { label: "Windfinder: Windstatistik Cumbuco (Englisch)", href: HREF.windCoast },
      { label: "timeanddate.com: Zeitzone Fortaleza (Englisch)", href: HREF.timeZone },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "iQFOiL World Championship 2027: Dates, Live",
    description:
      "iQFOiL World Championships 2027 in Fortaleza, Brazil: race days 17 to 22 January, start times, live stream, results, format and January wind.",
    name: "iQFOiL Worlds 2027",
    parent: "What is iQFOiL?",
    heading: "iQFOiL WORLDS 2027 IN FORTALEZA",
    lead: "The 2027 iQFOiL World Championships run from 17 to 22 January in Fortaleza, Brazil. The finals are planned for Friday 22 January. The UK is three hours ahead of Fortaleza and Switzerland four, so no race on the first day starts before 14:00 UK time.",
    links: {
      heading: "Live stream, results and schedule",
      items: [
        { label: "Live stream: World Sailing TV on YouTube", href: HREF.streamWorldSailing },
        { label: "Live stream: iQFOiL class on YouTube", href: HREF.streamClass },
        { label: "Results, men", href: HREF.resultsMen },
        { label: "Results, women", href: HREF.resultsWomen },
        { label: "Official schedule", href: HREF.schedule },
        { label: "Race status", href: HREF.status },
        { label: "Entry list, men", href: HREF.entriesMen },
        { label: "Entry list, women", href: HREF.entriesWomen },
      ],
      note: "These are the official pages. The schedule and the results were still empty on 29 December 2026.",
    },
    sections: [
      {
        heading: "Schedule in UK time",
        texts: [
          "Men and women race on the same days. On 17 January the first starting sequence begins at 11:00 local time at the earliest. It may be earlier on the other days. On finals day none begins after 17:00 local time.",
        ],
        table: {
          head: ["Date", "Programme", "Fortaleza", "UK"],
          rows: [
            ["16 Jan", "Opening ceremony", "17:00", "20:00"],
            ["17 Jan", "Qualification", "from 11:00", "from 14:00"],
            ["18–21 Jan", "Qualification", "see schedule", "plus 3 hours"],
            ["22 Jan", "Finals", "until about 17:00", "until about 20:00"],
            ["23 Jan", "Prizegiving and closing ceremony", "18:00", "21:00"],
          ],
          note: "The race days are in the Notice of Race of 24 December 2026. A draft of 17 December plans four races a day from 17 to 21 January. The exact start times come with the Sailing Instructions, which World Sailing has announced for 5 January at the latest. The plan can change with the wind. Switzerland is one hour ahead of the UK.",
        },
      },
      {
        heading: "How to watch",
        texts: [
          "The qualification is most likely to be on YouTube, on World Sailing TV or the iQFOiL class channel. That is where the last three days of the 2026 Worlds were shown. World Sailing plans full coverage of the finals, including TV broadcasters. Which of them will show it in the UK was not known on 29 December 2026, and there was no link yet. In 2026, World Sailing TV's stream of the finals was not available in the UK, because Eurovision Sport had the exclusive rights there.",
        ],
        points: [
          ["Flags on the sails", "Every sail carries a national flag, so you can find your country in the fleet."],
          ["Coloured bibs", "Coloured bibs are planned for the top three overall."],
          ["Umpires on the water", "In the finals, umpires decide straight away. If there is a penalty, you see it during the race."],
        ],
      },
      {
        heading: "Race formats and finals",
        texts: [
          "Qualification comes first, then the finals. The Notice of Race lists courses upwind and back, slalom sprints and upwind sprints. It does not mention a marathon.",
          "The finals format will only be set in the Sailing Instructions. At the 2026 Worlds, the top ten went through. Ranks 6 to 10 began in the quarter-final, ranks 3 to 5 in the semi-final, and ranks 1 and 2 in the final. The [iQFOiL rules](/iqfoil/rules) explain how the points work.",
        ],
      },
      {
        heading: "Who is racing",
        texts: [
          "There are 90 places for men and 90 for women. The provisional list of 29 December 2026 has around 80 men from 43 countries and around 60 women from 32 countries.",
        ],
        points: [
          ["Defending champions", "Luuc van Opzeeland (Netherlands) and Tamar Steinberg (Israel) won the 2026 Worlds in Weymouth. Both are on the list."],
          ["Switzerland", "Four men and one woman are entered. Their names are on the official entry list at the top of this page."],
        ],
      },
      {
        heading: "Places for the next Olympic Games",
        texts: [
          "Fortaleza awards the first places for the next Olympic Games. In iQFOiL, ten countries get a place in the men's event and ten in the women's. That is 40 per cent of all iQFOiL places. The place belongs to the country, not the person. Each country can win only one per event, even if several of its riders finish near the top.",
          "Countries without a place get further chances: in Europe at the European Championships in September, and later at one last qualifying regatta. The date of the Europeans is in the [iQFOiL calendar 2027](/iqfoil/calendar).",
        ],
      },
      {
        heading: "Wind in Fortaleza in January",
        texts: [
          "In January the trade wind blows from the east to east-south-east and averages 10 to 12 knots. At the test event in late January 2026, World Sailing reported frequent gusts of 20 to 24 knots, with waves.",
        ],
        table: {
          head: ["Station", "January", "Windiest month", "January direction"],
          rows: [
            ["Fortaleza airport", "10 knots", "September, 14 knots", "East"],
            ["Cumbuco, coast", "12 knots", "October, 16 knots", "East-south-east"],
          ],
          note: "Windfinder averages from daytime measurements up to November 2026. Cumbuco is about 27 km from the airport.",
        },
      },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "When are the iQFOiL Worlds 2027?", a: "From 17 to 22 January 2027, with the finals planned for 22 January. The whole event, the World Sailing Championships with dinghies and kites, runs from 15 to 23 January.", structured: true },
      { q: "Where are the iQFOiL Worlds 2027?", a: "In Fortaleza in north-east Brazil. Windsurfing is based at the Marina Park Hotel.", structured: true },
      { q: "What time are the races in the UK and in Switzerland?", a: "The UK is three hours ahead of Fortaleza and Switzerland four. 11:00 there is 14:00 in the UK and 15:00 in Switzerland.", structured: true },
      { q: "Where can I watch the iQFOiL Worlds 2027 live?", a: "The qualification is most likely to be on YouTube, on World Sailing TV or the iQFOiL class channel. World Sailing plans full coverage of the finals, including TV broadcasters. On 29 December 2026 there was no link yet and no confirmed broadcaster for the UK.", structured: true },
      { q: "Where can I find the results?", a: "On the official event site, fortaleza2027.sailing.org, under \"Results\", with separate pages for men and women.", structured: true },
      { q: "Who are the defending champions?", a: "Luuc van Opzeeland of the Netherlands and Tamar Steinberg of Israel. They won the Worlds in Weymouth in September 2026.", structured: true },
      { q: "How many Olympic places are there in Fortaleza?", a: "In iQFOiL, ten for men and ten for women. Each country can win no more than one per event.", structured: true },
      { q: "Are these also the 2027 windsurfing world championships?", a: "They are the world championships of iQFOiL, the Olympic windsurfing class. Slalom, freestyle and wave have their own calendars.", structured: true },
    ],
    moreHeading: "Read more",
    sourcesHeading: "Sources",
    sources: [
      { label: "World Sailing: official event site", href: HREF.event },
      { label: "World Sailing: Notice of Race and other documents", href: HREF.documents },
      { label: "World Sailing: draft schedule of 17 December 2026 (PDF)", href: HREF.draft },
      { label: "World Sailing: qualification for Fortaleza 2027 (PDF)", href: HREF.quota },
      { label: "iQFOiL Class: 2026 world champions", href: HREF.champions },
      { label: "World Sailing: review of the 2026 test event", href: HREF.testEvent },
      { label: "Windfinder: wind statistics for Fortaleza airport", href: HREF.windAirport },
      { label: "Windfinder: wind statistics for Cumbuco", href: HREF.windCoast },
      { label: "timeanddate.com: time zone in Fortaleza", href: HREF.timeZone },
    ],
    updated: "Updated on",
  },
};
