import type { Lang } from "./i18n";
import type { IqfoilRulesText } from "./iqfoil-rules";

/**
 * Windsurf-Segelgrösse (seit 25.12.2026): Texte und Daten für Route, Sitemap
 * und Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026):
 *   Erstes Segel nach Gewicht, Abstufung   surf Magazin, Tobias Frauen
 *   Gleiten bei 75 kg nach Wind            WindsurfNews (4 bis 6 Bft) und WindNow
 *                                          (12 bis 26 kn); beide liegen im selben Rahmen
 *   Beaufort in Knoten                     Met Office; km/h aus derselben Skala
 *   iQFOiL 8,0 / 7,3 m², ab 5 Knoten       Klassenregeln, siehe iqfoil-rules.ts
 *
 * Alle Werte sind Richtwerte dieser Quellen, keine eigenen Messungen.
 * NICHT BEHAUPTET: welche Segel Devin ausserhalb des iQFOiL fährt [FEHLT NOCH].
 */
export const SAIL_SIZE_PATH = "/windsurfing/sail-size";
export const SAIL_SIZE_PUBLISHED = "2026-12-25";
export const SAIL_SIZE_UPDATED = "2026-12-30";

const HREF = {
  surf: "https://www.surf-magazin.de/en/windsurfing/how-to/tips-and-tricks/windsurfing-basics-how-big-should-a-sail-be-for-windsurfing/",
  news: "https://windsurfnews.de/windstaerke-beaufort-windsurfen-wann/",
  windnow: "https://windnow.app/tools/kite-size-calculator",
  met: "https://weather.metoffice.gov.uk/guides/coast-and-sea/beaufort-scale",
};

export const SAIL_SIZE_TEXT: Record<Lang, IqfoilRulesText> = {
  de: {
    title: "Windsurf-Segelgrösse: Tabelle nach Gewicht",
    description:
      "Welche Segelgrösse brauchst du zum Windsurfen? Tabellen nach Gewicht und Wind in Knoten, dazu das erste Segel, die nächste Grösse und iQFOiL.",
    name: "Windsurf-Segelgrösse",
    parent: "Windsurfen lernen",
    heading: "WELCHE SEGELGRÖSSE ZUM WINDSURFEN?",
    lead: "Die Segelgrösse hängt vor allem von deinem Gewicht und vom Wind ab. Mit 60 bis 75 kg passt als erstes eigenes Segel eines mit 4,2 bis 5,3 m². Willst du mit 75 kg bei 11 bis 16 Knoten gleiten, brauchst du eher 6,5 bis 8 m².",
    sections: [
      {
        heading: "Das erste Segel nach Gewicht",
        texts: [
          "Diese Tabelle gilt für dich, wenn du starten, wenden und halsen kannst und bei 2 bis 4 Beaufort fährst. Das Segel ist bewusst eher klein. So kannst du es gut halten und leicht aus dem Wasser ziehen.",
        ],
        table: {
          head: ["Dein Gewicht", "Segelgrösse"],
          rows: [
            ["unter 60 kg", "4,0 bis 4,2 m²"],
            ["60 bis 75 kg", "4,2 bis 5,3 m²"],
            ["75 bis 90 kg", "5,0 bis 6,2 m²"],
            ["über 90 kg", "5,5 bis 6,5 m²"],
          ],
          note: "Richtwerte des surf Magazins. Für die allerersten Stunden im Kurs reicht oft noch weniger.",
        },
      },
      {
        heading: "Segelgrösse und Wind in Knoten",
        texts: [
          "Sobald du gleiten willst, zählt der Wind genauso viel wie dein Gewicht. Die Tabelle zeigt ein Beispiel für 75 kg auf einem Freeride-Board mit Finne.",
        ],
        table: {
          head: ["Windstärke", "Wind", "Segel bei 75 kg"],
          rows: [
            ["3 Beaufort", "7 bis 10 Knoten, 12 bis 19 km/h", "meist zu wenig zum Gleiten"],
            ["4 Beaufort", "11 bis 16 Knoten, 20 bis 28 km/h", "6,5 bis 8 m²"],
            ["5 Beaufort", "17 bis 21 Knoten, 29 bis 38 km/h", "5,5 bis 7 m²"],
            ["6 Beaufort", "22 bis 27 Knoten, 39 bis 49 km/h", "4 bis 5,5 m²"],
          ],
          note: "Zusammengefasst aus zwei Ratgebern. Andere nennen kleinere Segel. Es sind Richtwerte, keine Norm.",
        },
      },
      {
        heading: "So passt du die Grösse an",
        texts: [],
        points: [
          ["Du bist schwerer oder leichter", "Rechne pro 10 kg Unterschied mit rund 0,8 bis 1 m² mehr oder weniger."],
          ["Es ist böig", "Nimm lieber das kleinere Segel. Richte dich nach den Böen und nicht nach dem Mittelwind."],
          ["Du bist unsicher", "Auch dann gilt: kleiner. Mit einem Segel, das du halten kannst, lernst du schneller."],
          ["Du fährst in Wellen", "Dort sind die Segel kleiner und wendiger. Wellensegel gibt es vor allem mit 4 bis 6 m²."],
        ],
      },
      {
        heading: "Wie viele Segel brauchst du?",
        texts: [
          "Am Anfang reicht eines. Danach merkst du selbst, was fehlt: Hast du oft zu wenig Zug, nimm als Nächstes ein Segel, das rund 1 m² grösser ist. Hast du oft zu viel Druck, nimm ein kleineres.",
          "Achte darauf, dass Mast und Gabelbaum zu beiden Segeln passen. Das spart Geld.",
          "Zu den Segeln gehört auch die passende [Finnenlänge](/windsurfing/fin-size). Für vier Segel reichen oft zwei Finnen.",
        ],
        points: [
          ["Beispiel für glattes Wasser", "5,3, 6,0, 6,7 und 7,5 m²"],
          ["Beispiel für Wellen", "4,2, 4,7, 5,3 und 5,8 m²"],
        ],
      },
      {
        heading: "Und im iQFOiL?",
        texts: [
          "Ich bin Devin Hauser und fahre iQFOiL, die olympische Windsurfklasse. Ab der U19 wählt dort niemand die Grösse nach dem Wind: Männer fahren immer 8,0 m², Frauen immer 7,3 m². Pro Regatta ist nur ein Segel erlaubt.",
          "Dass das funktioniert, liegt am Foil. Fliegt das Board, bremst das Wasser viel weniger. Rennen dürfen darum schon ab 5 Knoten Wind im Schnitt starten.",
          "In der U17 gibt es Segel mit 5,0, 6,0 und 7,0 m². Dort sind zwei davon pro Regatta erlaubt. Alle Grössen stehen beim [iQFOiL-Material](/iqfoil/equipment).",
        ],
      },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Ab wie viel Knoten kann man windsurfen?", a: "Zum Lernen reicht wenig Wind, ideal sind 1 bis 3 Beaufort, also bis etwa 10 Knoten. Zum Gleiten mit Finne brauchst du mehr, für die meisten beginnt es bei 4 Beaufort, also ab 11 Knoten.", structured: true },
      { q: "Welche Segelgrösse brauche ich bei 75 kg?", a: "Als erstes Segel eines um 5 m². Zum Gleiten sind es bei 4 Beaufort etwa 6,5 bis 8 m², bei 5 Beaufort 5,5 bis 7 m² und bei 6 Beaufort 4 bis 5,5 m².", structured: true },
      { q: "Was passiert, wenn das Segel zu gross ist?", a: "Es zieht zu stark, und du verlierst die Kontrolle. Auch das Aufholen wird anstrengend. Im Zweifel ist das kleinere Segel die bessere Wahl.", structured: true },
      { q: "Wie gross ist das Segel im iQFOiL?", a: "8,0 m² bei den Männern und 7,3 m² bei den Frauen, bei jedem Wind. In der U17 sind es 5,0, 6,0 und 7,0 m².", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "surf Magazin: Wie gross sollte ein Segel sein? (Englisch)", href: HREF.surf },
      { label: "WindsurfNews: Windstärke und Segel", href: HREF.news },
      { label: "WindNow: Segelgrösse nach Gewicht und Wind (Englisch)", href: HREF.windnow },
      { label: "Met Office: Beaufort-Skala (Englisch)", href: HREF.met },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "Windsurf Sail Size Chart by Weight and Wind",
    description:
      "What size windsurf sail do you need? Simple charts by rider weight and wind in knots, plus your first sail, your next size and the iQFOiL sail.",
    name: "Windsurf sail size chart",
    parent: "How to windsurf",
    heading: "WINDSURF SAIL SIZE CHART",
    lead: "The right sail size depends mainly on your weight and the wind. At 60 to 75 kg, a good first sail of your own is 4.2 to 5.3 m². If you weigh 75 kg and want to plane in 11 to 16 knots, you need more like 6.5 to 8 m².",
    sections: [
      {
        heading: "Your first sail by weight",
        texts: [
          "Use this chart if you can start, tack and jibe and you sail in 2 to 4 Beaufort. The sizes are fairly small on purpose. A small sail is easy to hold and easy to pull out of the water.",
        ],
        table: {
          head: ["Your weight", "Sail size"],
          rows: [
            ["under 60 kg (132 lb)", "4.0 to 4.2 m²"],
            ["60 to 75 kg (132 to 165 lb)", "4.2 to 5.3 m²"],
            ["75 to 90 kg (165 to 198 lb)", "5.0 to 6.2 m²"],
            ["over 90 kg (198 lb)", "5.5 to 6.5 m²"],
          ],
          note: "Guide values from surf Magazin. For your very first hours in a course, even less is often enough.",
        },
      },
      {
        heading: "Sail size and wind speed",
        texts: [
          "Once you want to plane, the wind matters as much as your weight. This chart is an example for a 75 kg (165 lb) rider on a freeride board with a fin.",
        ],
        table: {
          head: ["Beaufort", "Wind", "Sail at 75 kg"],
          rows: [
            ["Force 3", "7 to 10 knots, 12 to 19 km/h", "usually too light to plane"],
            ["Force 4", "11 to 16 knots, 20 to 28 km/h", "6.5 to 8 m²"],
            ["Force 5", "17 to 21 knots, 29 to 38 km/h", "5.5 to 7 m²"],
            ["Force 6", "22 to 27 knots, 39 to 49 km/h", "4 to 5.5 m²"],
          ],
          note: "Combined from two guides. Others suggest smaller sails. These are guide values, not a standard.",
        },
      },
      {
        heading: "How to adjust the size",
        texts: [],
        points: [
          ["You are heavier or lighter", "Allow roughly 0.8 to 1 m² more or less for every 10 kg (22 lb)."],
          ["It is gusty", "Take the smaller sail. Go by the gusts, not by the average wind."],
          ["You are not sure", "Go smaller as well. You learn faster with a sail you can hold."],
          ["You sail in waves", "Wave sails are smaller and easier to turn. Most of them are between 4 and 6 m²."],
        ],
      },
      {
        heading: "How many sails do you need?",
        texts: [
          "One is enough to start with. After that you will notice what is missing. If you often lack power, add a sail about 1 m² bigger. If you often have too much, add a smaller one.",
          "Check that your mast and boom fit both sails. That saves money.",
          "The [fin length](/windsurfing/fin-size) has to match your sails too. Two fins are often enough for four sails.",
        ],
        points: [
          ["Example for flat water", "5.3, 6.0, 6.7 and 7.5 m²"],
          ["Example for waves", "4.2, 4.7, 5.3 and 5.8 m²"],
        ],
      },
      {
        heading: "What about iQFOiL?",
        texts: [
          "I'm Devin Hauser and I race iQFOiL, the Olympic windsurfing class. From U19 on, nobody there picks a size to match the wind: men always use 8.0 m² and women always use 7.3 m². Only one sail is allowed per regatta.",
          "The foil makes this possible. Once the board flies, the water slows it down far less. That is why races can start from an average of just 5 knots.",
          "In the U17 the sails are 5.0, 6.0 and 7.0 m², and two of them are allowed per regatta. All sizes are on the page [iQFOiL equipment](/iqfoil/equipment).",
        ],
      },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "How much wind do you need to windsurf?", a: "Very little for learning: 1 to 3 Beaufort is ideal, so up to about 10 knots. To plane with a fin you need more. For most riders that starts at force 4, from 11 knots.", structured: true },
      { q: "What size windsurf sail do I need at 75 kg?", a: "Around 5 m² as a first sail. For planing, about 6.5 to 8 m² in force 4, 5.5 to 7 m² in force 5 and 4 to 5.5 m² in force 6.", structured: true },
      { q: "What happens if my sail is too big?", a: "It pulls too hard and you lose control. Uphauling gets tiring too. If in doubt, the smaller sail is the better choice.", structured: true },
      { q: "What size is the iQFOiL sail?", a: "8.0 m² for men and 7.3 m² for women, whatever the wind. In U17 the sizes are 5.0, 6.0 and 7.0 m².", structured: true },
    ],
    moreHeading: "Read more",
    sourcesHeading: "Sources",
    sources: [
      { label: "surf Magazin: How big should a sail be for windsurfing?", href: HREF.surf },
      { label: "WindsurfNews: wind strength and sails (German)", href: HREF.news },
      { label: "WindNow: sail size by weight and wind", href: HREF.windnow },
      { label: "Met Office: Beaufort scale", href: HREF.met },
    ],
    updated: "Updated on",
  },
};
