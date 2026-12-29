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
 *                                      4.9, 7.1, 7.3, 8.1 bis 8.7, 11.2, 11.3, 12.1,
 *                                      Addendum 1)
 *   Vier Rennen pro Tag, Übertragung   World Sailing, Folien der Infositzung vom
 *                                      17.12.2026 (Seiten 6 und 10, Entwurf)
 *   Strand Iracema, 4,5 km             World Sailing, Folien zu den Austragungsorten
 *                                      vom 17.12.2026 (Seiten 2 und 14)
 *   Finals am Testevent ab 11 Uhr      Segelanweisungen vom 15.01.2026, Addendum B
 *   Strafen in den Finals              World Sailing, Appendix MR, 2025 (MR2, MR3, MR5)
 *   Altes Datum 22. bis 30. Januar     World Sailing, 22.09.2025; neu seit 01.04.2026
 *   Startliste                         Event-Seite, Entries, Stand 29.12.2026
 *   Finals und Titel 2026              iQFOiL Class, 12.09.2026
 *   Finals 2026 im UK                  RYA, «Watch champions rise»; der Stream von
 *                                      World Sailing TV war dort gesperrt
 *   40 Prozent der Plätze              World Sailing, Qualification System, 10.07.2026
 *   Zehn Plätze pro Geschlecht         Qualifikationssystem von IOC und World Sailing,
 *                                      Fassung 12.05.2026, Tabelle D.1.2 (10 von 25).
 *                                      Steht im Text, nicht verlinkt: Alle Adressen
 *                                      des PDFs enthalten das Olympiajahr.
 *   Platz an den Europaspielen         EUROSAF, 19.11.2026
 *   EM als Qualifikation               iQFOiL Class, Seite der EM 2027
 *   Wind                               Windfinder (Flughafen Fortaleza, Cumbuco) und
 *                                      World Sailing, Rückblick Testevent, 13.02.2026
 *   Zeitzone                           timeanddate.com: Fortaleza ganzjährig UTC−3
 *
 * OLYMPIAPLÄTZE: Die ersten im iQFOiL, nicht die ersten überhaupt und auch nicht
 * die ersten im Segeln. An den Asienspielen im Oktober 2026 gab es schon Plätze
 * für Jollen.
 *
 * NICHT BEHAUPTET: ob Devin startet, Namen der gemeldeten Schweizerinnen und
 * Schweizer (Liste ist provisorisch), Finalformat, Beginn und Ort der Finals 2027,
 * Link zum Livestream, Sender in der Schweiz, Tickets.
 *
 * NACHTRÄGE: 1. ab 5. Januar 2027, sobald die Segelanweisungen da sind:
 * Startzeiten, Finalformat, Ort der Finals, Link zum Stream. 2. nach dem
 * 22. Januar: Podest, Schweizer Ränge, neuer Titel und neue Einleitung.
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
  venues: "https://dam.sailing.org/ws-01ma5242f4naehktx8p1r3gfd0/original.pdf",
  testSchedule: "https://media.sailing.org/sailing/wp-content/uploads/2026/01/15101824/FOR-2027-Test-Event-Sailing-Instructions-15JAN2026.pdf",
  oldDates: "https://www.sailing.org/2025/09/22/fortaleza-2027-world-sailing-championships-and-test-event-dates-announced/",
  quota: "https://www.sailing.org/wp-content/uploads/2026/06/WSC-Fortaleza-2027-Qualification-System_10-July-2026.pdf",
  europeanGames: "https://eurosaf.org/2026/11/eurosaf-meeting-in-qingdao-shaping-the-future-of-european-sailing/",
  champions: "https://www.iqfoilclassofficial.org/post/2026-musto-iqfoil-world-championships-tamar-steinberg-and-luuc-van-opzeeland-crowned-world-champions",
  ukBroadcast: "https://www.rya.org.uk/news/watch-champions-rise/",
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
      "iQFOiL-WM 2027 in Fortaleza: Renntage 17. bis 22. Januar, Programm in Schweizer Zeit, Links zu Livestream und Resultaten, Format und Wind im Januar.",
    name: "iQFOiL-WM 2027",
    parent: "Was ist iQFOiL?",
    heading: "iQFOiL-WM 2027 IN FORTALEZA",
    lead: "Die WM der olympischen Windsurfklasse iQFOiL läuft vom 17. bis 22. Januar 2027 in Fortaleza, Brasilien. Die Finals sind für Freitag, 22. Januar, geplant. Am ersten Tag startet dort kein Rennen vor 11 Uhr, also keines vor 15 Uhr Schweizer Zeit. Die Schweiz ist vier Stunden voraus.",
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
      note: "Das sind die offiziellen Seiten, auf Englisch. Am 29. Dezember 2026 waren Zeitplan, Rennstatus und Resultate noch leer. Auf YouTube war noch kein Stream aus Fortaleza angekündigt. Die Event-Seite rechnet in Ortszeit. Für die Schweiz kommen vier Stunden dazu.",
    },
    sections: [
      {
        heading: "Programm in Schweizer Zeit",
        texts: [
          "Männer und Frauen fahren an den gleichen Tagen. Am 17. Januar startet kein Rennen vor 15 Uhr Schweizer Zeit. An den anderen Tagen kann es früher losgehen. Die genauen Startzeiten will der Weltverband World Sailing spätestens am 5. Januar veröffentlichen.",
          "Wann die Finals am 22. Januar beginnen, ist noch offen. Beim Testevent 2026 waren sie ab 11 Uhr Ortszeit geplant, also ab 15 Uhr Schweizer Zeit. Das letzte Rennen startet spätestens kurz nach 21 Uhr Schweizer Zeit.",
        ],
        table: {
          head: ["Datum", "Programm", "Fortaleza", "Schweiz"],
          rows: [
            ["16. Jan.", "Eröffnungsfeier", "17 Uhr", "21 Uhr"],
            ["17. Jan.", "Qualifikation", "ab 11 Uhr", "ab 15 Uhr"],
            ["18.–21. Jan.", "Qualifikation", "noch offen", "plus 4 Stunden"],
            ["22. Jan.", "Finals", "letzter Start bis etwa 17 Uhr", "letzter Start bis etwa 21 Uhr"],
            ["23. Jan.", "Siegerehrung und Schlussfeier", "18 Uhr", "22 Uhr"],
          ],
          note: "Die Renntage stehen in der Ausschreibung (Notice of Race) vom 24. Dezember 2026. Laut einem Entwurf vom 17. Dezember fahren Männer und Frauen vom 17. bis 21. Januar je vier Rennen pro Tag. Die Rennleitung kann Rennen vorziehen. Schau darum vor jedem Renntag in den offiziellen Zeitplan. In Deutschland und Österreich gilt die gleiche Zeit wie in der Schweiz.",
        },
      },
      {
        heading: "So schaust du zu",
        texts: [
          "Für die Qualifikation setzt World Sailing vor allem auf YouTube. Schau darum zuerst auf dem Kanal World Sailing TV. Die letzten drei Tage der WM 2026 liefen auch auf dem Kanal der iQFOiL-Klasse. Ob er aus Fortaleza überträgt und ob jeder Tag live kommt, ist noch offen.",
          "Die Finals will World Sailing vollständig übertragen, auch im Fernsehen. Am 17. Dezember 2026 nannte der Verband unter anderem DAZN und CBC, aber keine Länder. Welcher Sender die Finals in der Schweiz zeigt, war am 29. Dezember noch nicht bekannt.",
        ],
        points: [
          ["Flaggen auf den Segeln", "Jedes Segel trägt die Landesflagge. So findest du dein Land im Feld."],
          ["Farbige Leibchen", "Für die ersten drei der Gesamtwertung sind farbige Leibchen vorgesehen."],
          ["Schiedsrichter auf dem Wasser", "In den Finals zeigen Schiedsrichter Strafen sofort an. Du siehst sie also während des Rennens. Einzelne Fälle klärt die Jury erst nach dem Ziel."],
        ],
      },
      {
        heading: "Rennformate und Finals",
        texts: [
          "Zuerst kommt die Qualifikation, dann folgen die Finals. Die Ausschreibung nennt unter anderem Kurse gegen den Wind und zurück (Course Racing) und kurze Sprints, als Slalom oder gegen den Wind. Der Marathon, ein langes Rennen, das doppelt zählt, kommt darin nicht vor.",
          "Wie die Finals ablaufen, steht erst in den Segelanweisungen. Das ist das Regelblatt für diese Regatta. An der WM 2026 kamen die besten zehn weiter. Die Ränge 6 bis 10 stiegen im Viertelfinal ein, die Ränge 3 bis 5 im Halbfinal, die Ränge 1 und 2 erst im Final. Wie die Punkte zählen, steht bei den [iQFOiL-Regeln](/iqfoil/rules).",
        ],
      },
      {
        heading: "Wer startet",
        texts: [
          "Für Männer und Frauen gibt es je 90 Startplätze. Auf der provisorischen Liste vom 29. Dezember 2026 stehen rund 80 Männer aus 43 Ländern und rund 60 Frauen aus 32 Ländern.",
        ],
        points: [
          ["Weltmeisterin und Weltmeister 2026", "In Weymouth gewannen Tamar Steinberg aus Israel bei den Frauen und Luuc van Opzeeland aus den Niederlanden bei den Männern. Beide stehen auf der Liste."],
          ["Schweiz", "Vier Männer und eine Frau sind gemeldet. Die Namen findest du auf den offiziellen Startlisten. Die Links dazu stehen oben auf dieser Seite."],
        ],
      },
      {
        heading: "Startplätze für die nächsten Olympischen Spiele",
        texts: [
          "In Fortaleza werden im iQFOiL die ersten Startplätze für die nächsten Olympischen Spiele vergeben. Zehn Länder bekommen einen Platz bei den Männern und zehn bei den Frauen, das sind 40 Prozent aller Plätze im iQFOiL. So steht es im Qualifikationssystem von IOC und World Sailing vom 12. Mai 2026. Der Platz gehört dem Land, nicht der Person. Ein Land kann bei den Männern und bei den Frauen höchstens je einen holen, auch wenn es mehrere Leute vorne hat.",
          "Länder ohne Platz haben danach weitere Chancen. An den Europaspielen in Istanbul im Juni gibt es laut dem europäischen Segelverband EUROSAF je einen Platz für Männer und Frauen. Laut der iQFOiL-Klasse ist auch die EM im September eine Qualifikation. Später folgt noch eine letzte Qualifikationsregatta. Die Daten der Europaspiele und der EM stehen im [iQFOiL-Kalender 2027](/iqfoil/calendar).",
        ],
      },
      {
        heading: "Wind in Fortaleza im Januar",
        texts: [
          "Im Januar weht der Passatwind aus Ost bis Ostsüdost, im Mittel mit 10 bis 12 Knoten (19 bis 22 km/h). Beim Testevent Ende Januar 2026 gab es laut World Sailing oft Böen von 20 bis 24 Knoten (37 bis 44 km/h) und dazu Wellen.",
        ],
        table: {
          head: ["Messstation", "Januar", "Windigster Monat", "Richtung im Januar"],
          rows: [
            ["Flughafen Fortaleza", "10 Knoten", "September, 14 Knoten", "Ost"],
            ["Cumbuco, Küste", "12 Knoten", "Oktober, 16 Knoten", "Ostsüdost"],
          ],
          note: "Mittelwerte von Windfinder aus Messungen tagsüber, bis November 2026. Cumbuco liegt rund 27 km vom Flughafen entfernt.",
        },
      },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Wann ist die iQFOiL-WM 2027?", a: "Vom 17. bis 22. Januar 2027. Die Finals sind für den 22. Januar geplant. Der ganze Anlass, die World Sailing Championships mit Jollen und Kites, dauert vom 15. bis 23. Januar. Ältere Meldungen nennen noch den 22. bis 30. Januar. Das gilt nicht mehr.", structured: true },
      { q: "Wo findet die iQFOiL-WM 2027 statt?", a: "In Fortaleza im Nordosten von Brasilien. Das Gelände fürs Windsurfen ist beim Marina Park Hotel. Wo die Finals gefahren werden, ist noch nicht bestätigt. Eine Folie von World Sailing vom 17. Dezember 2026 nennt den Strand Iracema, rund 4,5 km entfernt.", structured: true },
      { q: "Wann starten die Rennen nach Schweizer Zeit?", a: "Am 17. Januar startet kein Rennen vor 15 Uhr Schweizer Zeit. An den anderen Tagen kann es früher losgehen. Die Schweiz ist Fortaleza vier Stunden voraus: 11 Uhr dort ist 15 Uhr hier. Die genauen Zeiten will World Sailing spätestens am 5. Januar veröffentlichen.", structured: true },
      { q: "Wo kann ich die iQFOiL-WM 2027 live schauen?", a: "Am ehesten auf YouTube bei World Sailing TV. Ob auch der Kanal der iQFOiL-Klasse aus Fortaleza überträgt, ist noch offen. Die Finals sollen auch im Fernsehen kommen. Am 29. Dezember 2026 war noch kein Stream angekündigt und kein Sender für die Schweiz bekannt.", structured: true },
      { q: "Wo finde ich die Resultate?", a: "Auf der offiziellen Event-Seite fortaleza2027.sailing.org unter «Results», getrennt für Männer und Frauen.", structured: true },
      { q: "Wer verteidigt den Titel?", a: "Bei den Frauen Tamar Steinberg aus Israel, bei den Männern Luuc van Opzeeland aus den Niederlanden. Beide gewannen die WM im September 2026 in Weymouth.", structured: true },
      { q: "Wie viele Olympiaplätze gibt es in Fortaleza?", a: "Im iQFOiL zehn bei den Männern und zehn bei den Frauen. Ein Land kann bei den Männern und bei den Frauen höchstens je einen holen.", structured: true },
      { q: "Ist das auch die Windsurf-WM 2027?", a: "Ja, aber nur für die olympische Klasse iQFOiL. Slalom, Freestyle und Wave sind eigene Disziplinen mit eigenen Wettkämpfen.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "World Sailing: offizielle Event-Seite (Englisch)", href: HREF.event },
      { label: "World Sailing: Ausschreibung und weitere Dokumente (Englisch)", href: HREF.documents },
      { label: "World Sailing: Folien vom 17. Dezember 2026 mit Entwurf des Zeitplans und Übertragung (PDF, Englisch)", href: HREF.draft },
      { label: "World Sailing: Folien vom 17. Dezember 2026 zu den Austragungsorten (PDF, Englisch)", href: HREF.venues },
      { label: "World Sailing: Segelanweisungen des Testevents 2026 (PDF, Englisch)", href: HREF.testSchedule },
      { label: "World Sailing: erste Ankündigung mit den alten Daten, September 2025 (Englisch)", href: HREF.oldDates },
      { label: "World Sailing: Qualifikation für Fortaleza 2027 (PDF, Englisch)", href: HREF.quota },
      { label: "EUROSAF: Segeln an den Europaspielen 2027 (Englisch)", href: HREF.europeanGames },
      { label: "iQFOiL Class: Weltmeisterin und Weltmeister 2026 (Englisch)", href: HREF.champions },
      { label: "RYA: Übertragung der WM-Finals 2026 im UK (Englisch)", href: HREF.ukBroadcast },
      { label: "World Sailing: Rückblick auf das Testevent 2026 (Englisch)", href: HREF.testEvent },
      { label: "Windfinder: Windstatistik Flughafen Fortaleza (Englisch)", href: HREF.windAirport },
      { label: "Windfinder: Windstatistik Cumbuco (Englisch)", href: HREF.windCoast },
      { label: "timeanddate.com: Zeitzone Fortaleza (Englisch)", href: HREF.timeZone },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "iQFOiL World Championship 2027: Live, Results",
    description:
      "iQFOiL World Championships 2027 in Fortaleza, Brazil: race days 17 to 22 January, schedule in UK time, links to live stream and results, format and wind.",
    name: "iQFOiL Worlds 2027",
    parent: "What is iQFOiL?",
    heading: "iQFOiL WORLDS 2027 IN FORTALEZA",
    lead: "The 2027 world championships of iQFOiL, the Olympic windsurfing class, run from 17 to 22 January in Fortaleza, Brazil. The finals are planned for Friday 22 January. On the first day no race starts before 11:00 in Fortaleza, so not before 14:00 UK time. The UK is three hours ahead and Switzerland four.",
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
      note: "These are the official pages. On 29 December 2026 the schedule, race status and results pages were still empty. No stream from Fortaleza had been announced on YouTube yet. The event site uses local time. Add three hours for the UK.",
    },
    sections: [
      {
        heading: "Schedule in UK time",
        texts: [
          "Men and women race on the same days. On 17 January no race starts before 14:00 UK time. Racing may begin earlier on the other days. World Sailing, the world governing body, plans to publish the exact start times by 5 January.",
          "The finals on 22 January have no start time yet. At the 2026 test event they were planned from 11:00 local time, which is 14:00 in the UK. The last race starts shortly after 20:00 UK time at the latest.",
        ],
        table: {
          head: ["Date", "Programme", "Fortaleza", "UK"],
          rows: [
            ["16 Jan", "Opening ceremony", "17:00", "20:00"],
            ["17 Jan", "Qualifying", "from 11:00", "from 14:00"],
            ["18–21 Jan", "Qualifying", "to be confirmed", "plus 3 hours"],
            ["22 Jan", "Finals", "last start by about 17:00", "last start by about 20:00"],
            ["23 Jan", "Prizegiving and closing ceremony", "18:00", "21:00"],
          ],
          note: "The race days are in the Notice of Race, the official event document, dated 24 December 2026. In a draft of 17 December, men and women each have four races a day from 17 to 21 January. The race committee can bring races forward, so check the official schedule before each race day. UK time is GMT in January. Switzerland is one hour ahead of the UK, and New York is five hours behind it.",
        },
      },
      {
        heading: "How to watch",
        texts: [
          "For qualifying, World Sailing is focusing on YouTube, so try its channel, World Sailing TV, first. The last three days of the 2026 Worlds were also on the iQFOiL class channel. It is not yet known whether that channel will stream from Fortaleza, or whether every day will be live.",
          "World Sailing plans to broadcast the finals in full, including on TV. On 17 December 2026 it named DAZN and CBC, among others, but no countries. On 29 December there was no confirmed broadcaster for the UK. In 2026 the finals were live and free in the UK on Eurovision Sport. World Sailing TV's own stream was not available there.",
        ],
        points: [
          ["Flags on the sails", "Every sail carries a national flag, so you can find your country in the fleet."],
          ["Coloured bibs", "Coloured bibs are planned for the top three overall."],
          ["Umpires on the water", "In the finals, umpires signal penalties straight away, so you see them during the race. The jury settles some cases only after the finish."],
        ],
      },
      {
        heading: "Race formats and finals",
        texts: [
          "Qualifying comes first, then the finals. The Notice of Race lists windward-leeward courses (upwind and back), slalom sprints and upwind sprints, among others. It does not mention the marathon, a long race that counts twice.",
          "The finals format will be set out in the Sailing Instructions, the rule sheet for this event. At the 2026 Worlds, the top ten after qualifying went through. Those in 6th to 10th place started in the quarter-final and those in 3rd to 5th in the semi-final. The top two went straight to the final. The [iQFOiL rules](/iqfoil/rules) explain how the points work.",
        ],
      },
      {
        heading: "Who is racing",
        texts: [
          "There are 90 places for men and 90 for women. The provisional list of 29 December 2026 has around 80 men from 43 countries and around 60 women from 32 countries.",
        ],
        points: [
          ["Defending champions", "In Weymouth in 2026, Tamar Steinberg (Israel) won the women's title and Luuc van Opzeeland (Netherlands) the men's. Both are on the list."],
          ["Switzerland", "Four men and one woman are entered. Their names are on the official entry lists. The links are at the top of this page."],
        ],
      },
      {
        heading: "Qualifying for the next Olympic Games",
        texts: [
          "The first iQFOiL places for the next Olympic Games are decided in Fortaleza. Ten countries win a place in the men's event and ten in the women's, which is 40 per cent of all iQFOiL places. These numbers come from the qualification system of the IOC and World Sailing, dated 12 May 2026. The place belongs to the country, not the rider. A country can win one place for men and one for women at most, even if several of its riders finish near the top.",
          "Countries without a place get more chances. At the European Games in Istanbul in June there is one place for men and one for women, according to EUROSAF, the European sailing federation. The iQFOiL class says the European Championships in September are a qualifier too. One last qualifying regatta follows later. The dates of the European Games and the Europeans are in the [iQFOiL calendar 2027](/iqfoil/calendar).",
        ],
      },
      {
        heading: "Wind in Fortaleza in January",
        texts: [
          "In January the trade wind blows from the east to east-south-east and averages 10 to 12 knots (12 to 14 mph). At the test event in late January 2026, World Sailing reported frequent gusts of 20 to 24 knots (23 to 28 mph), with waves.",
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
      { q: "When are the 2027 iQFOiL Worlds?", a: "From 17 to 22 January 2027, with the finals planned for 22 January. The whole event, the World Sailing Championships with dinghies and kites, runs from 15 to 23 January. Older reports still give 22 to 30 January, but those dates no longer apply.", structured: true },
      { q: "Where are the 2027 iQFOiL Worlds?", a: "In Fortaleza in north-east Brazil. The windsurfing venue is at the Marina Park Hotel. Where the finals will be raced is not confirmed yet. A World Sailing slide of 17 December 2026 names Iracema Beach, about 4.5 km away.", structured: true },
      { q: "When do the races start in UK and Swiss time?", a: "On 17 January no race starts before 14:00 UK time. Racing may begin earlier on the other days. The UK is three hours ahead of Fortaleza and Switzerland four: 11:00 there is 14:00 in the UK and 15:00 in Switzerland. World Sailing plans to publish the exact times by 5 January.", structured: true },
      { q: "Where can I watch the 2027 iQFOiL Worlds live?", a: "Most likely on YouTube, on World Sailing TV. It is not yet known whether the iQFOiL class channel will stream from Fortaleza too. The finals should also be on TV. On 29 December 2026 no stream had been announced and no broadcaster for the UK was known.", structured: true },
      { q: "Where can I find the results?", a: "On the official event site, fortaleza2027.sailing.org, under \"Results\", with separate pages for men and women.", structured: true },
      { q: "Who are the defending champions?", a: "Tamar Steinberg of Israel in the women's event and Luuc van Opzeeland of the Netherlands in the men's. Both won their title in Weymouth in September 2026.", structured: true },
      { q: "How many Olympic places are there in Fortaleza?", a: "In iQFOiL, ten for men and ten for women. A country can win one place for men and one for women at most.", structured: true },
      { q: "Are these also the 2027 windsurfing world championships?", a: "Yes, but only for iQFOiL, the Olympic windsurfing class. Slalom, freestyle and wave are separate disciplines with their own competitions.", structured: true },
    ],
    moreHeading: "Read more",
    sourcesHeading: "Sources",
    sources: [
      { label: "World Sailing: official event site", href: HREF.event },
      { label: "World Sailing: Notice of Race and other documents", href: HREF.documents },
      { label: "World Sailing: slides of 17 December 2026 with draft schedule and broadcast plans (PDF)", href: HREF.draft },
      { label: "World Sailing: slides of 17 December 2026 on the venues (PDF)", href: HREF.venues },
      { label: "World Sailing: Sailing Instructions of the 2026 test event (PDF)", href: HREF.testSchedule },
      { label: "World Sailing: first announcement with the old dates, September 2025", href: HREF.oldDates },
      { label: "World Sailing: qualification for Fortaleza 2027 (PDF)", href: HREF.quota },
      { label: "EUROSAF: sailing at the 2027 European Games", href: HREF.europeanGames },
      { label: "iQFOiL Class: 2026 world champions", href: HREF.champions },
      { label: "RYA: broadcast of the 2026 Worlds finals in the UK", href: HREF.ukBroadcast },
      { label: "World Sailing: review of the 2026 test event", href: HREF.testEvent },
      { label: "Windfinder: wind statistics for Fortaleza airport", href: HREF.windAirport },
      { label: "Windfinder: wind statistics for Cumbuco", href: HREF.windCoast },
      { label: "timeanddate.com: time zone in Fortaleza", href: HREF.timeZone },
    ],
    updated: "Updated on",
  },
};
