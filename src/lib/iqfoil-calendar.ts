import type { Lang } from "./i18n";
import type { IqfoilRulesText } from "./iqfoil-rules";

/**
 * iQFOiL-Kalender 2027 (seit 25.12.2026): Texte und Daten für Route, Sitemap
 * und Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026):
 *   Games #1–#3, U23-WM, EM      iQFOiL Class, Seite «Calendar»
 *   WM Fortaleza                 World Sailing, Events 2027 und News 01.04.2026
 *   Princesa Sofía               Sail-World, 23.12.2026 (Text des Veranstalters)
 *   Semaine Olympique Française  sof.ffvoile.fr
 *   Youth/Junior-WM und -EM, Silvaplana im August, Dutch Water Week und alle
 *   Schweizer Regatten           Swiss Windsurfing, Events 2027
 *
 * «provisorisch» = bei Swiss Windsurfing als TBC markiert.
 * NICHT BEHAUPTET: welche Events Devin fährt [FEHLT NOCH], ob die Kieler Woche
 * 2027 iQFOiL im Programm hat, Startgebühren, Anmeldefristen.
 */
export const IQFOIL_CALENDAR_PATH = "/iqfoil/calendar";
export const IQFOIL_CALENDAR_PUBLISHED = "2026-12-25";
/** Zugleich das Datum, an dem alle Quellen zuletzt gelesen wurden. */
export const IQFOIL_CALENDAR_UPDATED = "2026-12-25";

const HREF = {
  class: "https://www.iqfoilclassofficial.org/events",
  worlds: "https://www.sailing.org/news/world-sailing-championship-dates-confirmed-to-set-up-a-great-year-of-sailing/",
  swiss: "https://swisswindsurfing.ch/events/2027/",
  sofia: "https://www.sail-world.com/news/302463/",
  hyeres: "https://sof.ffvoile.fr/",
};

export const IQFOIL_CALENDAR_TEXT: Record<Lang, IqfoilRulesText> = {
  de: {
    title: "iQFOiL-Kalender 2027: WM, EM, Regatten",
    description:
      "Alle wichtigen iQFOiL-Termine 2027: WM in Fortaleza, EM auf Mallorca, U23-WM in Torbole, Youth und Junior sowie die Regatten in der Schweiz.",
    name: "iQFOiL-Kalender 2027",
    parent: "Was ist iQFOiL?",
    heading: "iQFOiL-KALENDER 2027",
    lead: "Die WM 2027 ist vom 15. bis 23. Januar in Fortaleza, Brasilien. Die EM folgt vom 18. bis 25. September auf Mallorca, die U23-WM vom 15. bis 22. Mai in Torbole am Gardasee. Die Schweizermeisterschaft ist vom 28. bis 31. August in Silvaplana.",
    sections: [
      {
        heading: "Internationale Termine 2027",
        texts: ["Diese Regatten sind für die Elite. An den International Games sind auch Youth und Junior am Start."],
        table: {
          head: ["Datum", "Event", "Ort"],
          rows: [
            ["15.–23. Januar", "WM, Teil der World Sailing Championships", "Fortaleza, Brasilien"],
            ["6.–12. März", "International Games #1", "Cádiz, Spanien"],
            ["26. März–3. April", "Trofeo Princesa Sofía", "Palma, Spanien"],
            ["17.–24. April", "Semaine Olympique Française", "Hyères, Frankreich"],
            ["3.–8. Mai", "International Games #2", "Torbole, Italien"],
            ["15.–22. Mai", "U23-WM", "Torbole, Italien"],
            ["29. Mai–6. Juni", "Dutch Water Week", "Niederlande"],
            ["14.–20. Juni", "International Games #3", "Puck, Polen"],
            ["23.–27. August", "Regatta Silvaplana (provisorisch)", "Silvaplana, Schweiz"],
            ["18.–25. September", "EM", "Mallorca, Spanien"],
          ],
          note: "Provisorisch heisst: Swiss Windsurfing führt den Termin, er ist aber noch nicht bestätigt.",
        },
      },
      {
        heading: "Youth und Junior 2027",
        texts: ["Für den Nachwuchs gibt es eine eigene WM und eine eigene EM. Dazu kommen die drei International Games."],
        table: {
          head: ["Datum", "Event", "Ort"],
          rows: [
            ["6.–12. März", "International Games #1", "Cádiz, Spanien"],
            ["3.–8. Mai", "International Games #2", "Torbole, Italien"],
            ["14.–20. Juni", "International Games #3", "Puck, Polen"],
            ["3.–10. Juli", "Youth- und Junior-WM (provisorisch)", "Portimão, Portugal"],
            ["23.–27. August", "Regatta Silvaplana (provisorisch)", "Silvaplana, Schweiz"],
            ["22.–29. Oktober", "Youth- und Junior-EM", "Gardasee, Italien"],
          ],
          note: "Die WM, die EM und Silvaplana stehen bei Swiss Windsurfing. Auf der Kalenderseite der Klasse waren sie am 25. Dezember 2026 noch nicht aufgeführt.",
        },
      },
      {
        heading: "Regatten in der Schweiz 2027",
        texts: [
          "Die Swiss Tour von Swiss Windsurfing ist offen für Finne und Foil. Hier kannst du deine ersten Rennen fahren, ohne weit zu reisen. Zwei Regatten finden in Italien statt.",
          "Ich bin Devin Hauser und fahre selbst iQFOiL. An der Schweizermeisterschaft 2026 in Silvaplana wurde ich Zweiter von 27 in der Wertung iQFOiL.",
        ],
        table: {
          head: ["Datum", "Event", "Ort"],
          rows: [
            ["10.–11. April", "Swiss Tour Cremia", "Cremia, Comersee (Italien)"],
            ["22.–23. Mai", "Swiss Tour Murtensee (provisorisch)", "Murten"],
            ["29.–30. Mai", "Swiss Tour Urnersee", "Isleten"],
            ["5.–6. Juni", "Swiss Tour Saint-Blaise", "Saint-Blaise, Neuenburgersee"],
            ["26.–27. Juni", "Swiss Tour Urnersee", "Isleten"],
            ["20.–22. August", "Engadin Marathon", "Silvaplana"],
            ["28.–31. August", "Schweizermeisterschaft", "Silvaplana"],
            ["11.–12. September", "Swiss Tour Urnersee", "Isleten"],
            ["25.–26. September", "Swiss Tour Torbole (provisorisch)", "Torbole, Gardasee (Italien)"],
            ["Datum offen", "Swiss Tour Walensee", "Mühlehorn"],
          ],
          note: "Der Engadin Marathon zählt nicht zur Swiss Tour. Er feiert 2027 die 50. Ausgabe.",
        },
      },
      {
        heading: "Vor der Anmeldung",
        texts: [],
        points: [
          ["Termin nochmals prüfen", "Regatten können verschoben werden. Schau vor dem Buchen immer auf die Seite des Veranstalters."],
          ["Ausschreibung lesen", "In der Ausschreibung, auf Englisch Notice of Race, steht, wer starten darf, was es kostet und bis wann du dich anmelden musst."],
          ["Resultate finden", "Ranglisten und Mitteilungen verlinkt die Klasse auf der Seite des jeweiligen Events."],
        ],
      },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Wann und wo ist die iQFOiL-WM 2027?", a: "Vom 15. bis 23. Januar 2027 in Fortaleza, Brasilien. Sie ist Teil der World Sailing Championships.", structured: true },
      { q: "Wann ist die iQFOiL-EM 2027?", a: "Vom 18. bis 25. September 2027 in S’Arenal bei Palma auf Mallorca. Laut Klasse ist sie auch ein europäischer Olympia-Qualifikationsevent.", structured: true },
      { q: "Wo findet die U23-WM 2027 statt?", a: "In Torbole am Gardasee, vom 15. bis 22. Mai 2027. In der U23 starten alle, die am 31. Dezember 2027 noch keine 23 Jahre alt sind.", structured: true },
      { q: "Wann ist die iQFOiL Youth-WM 2027?", a: "Swiss Windsurfing nennt den 3. bis 10. Juli 2027 in Portimão, Portugal. Der Termin ist noch provisorisch.", structured: true },
      { q: "Wann ist die Windsurf-Schweizermeisterschaft 2027?", a: "Vom 28. bis 31. August 2027 beim Sportzentrum Mulets in Silvaplana.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "iQFOiL Class: Kalender (Englisch)", href: HREF.class },
      { label: "World Sailing: Termine der WM 2027 (Englisch)", href: HREF.worlds },
      { label: "Swiss Windsurfing: Events 2027", href: HREF.swiss },
      { label: "Sail-World: Trofeo Princesa Sofía 2027 (Englisch)", href: HREF.sofia },
      { label: "Semaine Olympique Française, Hyères (Französisch)", href: HREF.hyeres },
    ],
    updated: "Alle Termine geprüft am",
  },
  en: {
    title: "iQFOiL Calendar 2027: Worlds and Europeans",
    description:
      "The key iQFOiL dates for 2027: Worlds in Fortaleza, Europeans in Mallorca, U23 Worlds in Torbole, youth and junior events, and races in Switzerland.",
    name: "iQFOiL calendar 2027",
    parent: "What is iQFOiL?",
    heading: "iQFOiL CALENDAR 2027",
    lead: "The 2027 Worlds are in Fortaleza, Brazil, from 15 to 23 January. The Europeans follow in Mallorca from 18 to 25 September, and the U23 Worlds are in Torbole on Lake Garda from 15 to 22 May. The Swiss Championship is in Silvaplana from 28 to 31 August.",
    sections: [
      {
        heading: "International events 2027",
        texts: ["These are the events for elite riders. Youth and junior riders also race at the International Games."],
        table: {
          head: ["Date", "Event", "Place"],
          rows: [
            ["15–23 January", "Worlds, part of the World Sailing Championships", "Fortaleza, Brazil"],
            ["6–12 March", "International Games #1", "Cádiz, Spain"],
            ["26 March–3 April", "Trofeo Princesa Sofía", "Palma, Spain"],
            ["17–24 April", "Semaine Olympique Française", "Hyères, France"],
            ["3–8 May", "International Games #2", "Torbole, Italy"],
            ["15–22 May", "U23 Worlds", "Torbole, Italy"],
            ["29 May–6 June", "Dutch Water Week", "Netherlands"],
            ["14–20 June", "International Games #3", "Puck, Poland"],
            ["23–27 August", "Silvaplana regatta (provisional)", "Silvaplana, Switzerland"],
            ["18–25 September", "Europeans", "Mallorca, Spain"],
          ],
          note: "Provisional means that Swiss Windsurfing lists the date, but it is not confirmed yet.",
        },
      },
      {
        heading: "Youth and junior 2027",
        texts: ["Young riders have their own Worlds and Europeans, plus the three International Games."],
        table: {
          head: ["Date", "Event", "Place"],
          rows: [
            ["6–12 March", "International Games #1", "Cádiz, Spain"],
            ["3–8 May", "International Games #2", "Torbole, Italy"],
            ["14–20 June", "International Games #3", "Puck, Poland"],
            ["3–10 July", "Youth and Junior Worlds (provisional)", "Portimão, Portugal"],
            ["23–27 August", "Silvaplana regatta (provisional)", "Silvaplana, Switzerland"],
            ["22–29 October", "Youth and Junior Europeans", "Lake Garda, Italy"],
          ],
          note: "The Worlds, the Europeans and Silvaplana come from Swiss Windsurfing. The class calendar page did not list them yet on 25 December 2026.",
        },
      },
      {
        heading: "Races in Switzerland 2027",
        texts: [
          "The Swiss Tour run by Swiss Windsurfing is open to fin and foil. It is a good place for your first races without travelling far. Two of the events are in Italy.",
          "I'm Devin Hauser and I race iQFOiL myself. At the 2026 Swiss Championship in Silvaplana I finished 2nd of 27 in the iQFOiL ranking.",
        ],
        table: {
          head: ["Date", "Event", "Place"],
          rows: [
            ["10–11 April", "Swiss Tour Cremia", "Cremia, Lake Como (Italy)"],
            ["22–23 May", "Swiss Tour Lake Murten (provisional)", "Murten"],
            ["29–30 May", "Swiss Tour Lake Uri", "Isleten"],
            ["5–6 June", "Swiss Tour Saint-Blaise", "Saint-Blaise, Lake Neuchâtel"],
            ["26–27 June", "Swiss Tour Lake Uri", "Isleten"],
            ["20–22 August", "Engadin Marathon", "Silvaplana"],
            ["28–31 August", "Swiss Championship", "Silvaplana"],
            ["11–12 September", "Swiss Tour Lake Uri", "Isleten"],
            ["25–26 September", "Swiss Tour Torbole (provisional)", "Torbole, Lake Garda (Italy)"],
            ["Date open", "Swiss Tour Walensee", "Mühlehorn"],
          ],
          note: "The Engadin Marathon does not count towards the Swiss Tour. It celebrates its 50th edition in 2027.",
        },
      },
      {
        heading: "Before you enter",
        texts: [],
        points: [
          ["Check the date again", "Regattas can move. Always look at the organiser's website before you book."],
          ["Read the notice of race", "It says who may enter, what it costs and when entries close."],
          ["Find the results", "The class links results and official notices on the page of each event."],
        ],
      },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "When and where are the iQFOiL Worlds 2027?", a: "From 15 to 23 January 2027 in Fortaleza, Brazil. They are part of the World Sailing Championships.", structured: true },
      { q: "When are the iQFOiL Europeans 2027?", a: "From 18 to 25 September 2027 in S’Arenal near Palma, Mallorca. According to the class, the event is also a European Olympic qualifier.", structured: true },
      { q: "Where are the iQFOiL U23 Worlds 2027?", a: "In Torbole on Lake Garda, from 15 to 22 May 2027. The U23 category is for riders who are still under 23 on 31 December 2027.", structured: true },
      { q: "When are the iQFOiL Youth Worlds 2027?", a: "Swiss Windsurfing lists 3 to 10 July 2027 in Portimão, Portugal. The date is still provisional.", structured: true },
      { q: "When is the Swiss Windsurfing Championship 2027?", a: "From 28 to 31 August 2027 at Sportzentrum Mulets in Silvaplana.", structured: true },
    ],
    moreHeading: "Read more",
    sourcesHeading: "Sources",
    sources: [
      { label: "iQFOiL Class: calendar", href: HREF.class },
      { label: "World Sailing: dates of the 2027 Worlds", href: HREF.worlds },
      { label: "Swiss Windsurfing: events 2027 (German)", href: HREF.swiss },
      { label: "Sail-World: Trofeo Princesa Sofía 2027", href: HREF.sofia },
      { label: "Semaine Olympique Française, Hyères (French)", href: HREF.hyeres },
    ],
    updated: "All dates checked on",
  },
};
