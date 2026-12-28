import type { Lang } from "./i18n";
import type { IqfoilRulesText } from "./iqfoil-rules";

/**
 * Neoprenanzug nach Wassertemperatur (seit 25.12.2026): Texte und Daten für
 * Route, Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden
 * diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026, erneut am 28.12.2026):
 *   Dicke nach Wasser und Luft      Kiteladen, Tabelle für Kite, Windsurf, Wingfoil
 *   Zahlen, Glatthaut, Zubehör      surf Magazin, Manuel Vogel, 06.06.2023
 *   Kaltes Tiefenwasser bei Wind    Eawag, 10.06.2025
 *   Kälteschock                     US-Wetterdienst (NWS)
 *
 * WASSERTEMPERATUREN: selbst berechnet aus den Daten der Eawag-Plattform
 * Alplakes, Lizenz CC BY 4.0, Nennung «Daten: Alplakes, Eawag (CC BY 4.0)» ist
 * Pflicht. Modell simstrat, Tiefe 0 m, Endpunkt
 * /simulations/1d/doy/simstrat/<see>/T/0.0, langjähriges Tagesmittel, daraus
 * das Mittel je Monat, auf ganze Grad gerundet. Zeitraum: silvaplana 2016 bis
 * 2025, garda 2015 bis 2025, lucerneurnersee und lowerzurich 1983 bis 2024.
 * Es sind Modellwerte, keine Messungen. Am 28.12.2026 neu abgerufen und
 * nachgerechnet: alle 48 Monatswerte gleich.
 *
 * NICHT BEHAUPTET: welchen Neoprenanzug Devin trägt [FEHLT NOCH].
 */
export const WETSUIT_PATH = "/windsurfing/wetsuit";
export const WETSUIT_PUBLISHED = "2026-12-25";
export const WETSUIT_UPDATED = "2026-12-28";

/** Mittlere Wassertemperatur an der Oberfläche in °C, Januar bis Dezember. */
export const LAKE_TEMPERATURES = {
  silvaplana: [0, 0, 0, 2, 6, 11, 16, 16, 14, 10, 6, 3],
  uri: [5, 5, 5, 7, 11, 15, 17, 17, 15, 12, 9, 6],
  zurich: [5, 4, 5, 9, 14, 19, 22, 23, 20, 16, 11, 7],
  garda: [10, 9, 9, 10, 13, 19, 24, 24, 22, 18, 14, 11],
};

const MONTHS: Record<Lang, string[]> = {
  de: ["Jan.", "Feb.", "März", "April", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."],
  en: ["Jan", "Feb", "March", "April", "May", "June", "July", "Aug", "Sept", "Oct", "Nov", "Dec"],
};

const lakeRows = (lang: Lang) =>
  MONTHS[lang].map((month, i) => [month, ...Object.values(LAKE_TEMPERATURES).map((lake) => `${lake[i]} °C`)]);

const HREF = {
  kiteladen: "https://kite-team.de/neoprenanzug-dicke",
  surf: "https://www.surf-magazin.de/windsurfen/zubehoer/neopren-und-trapeze/windsurf-basics-neoprenguide-alles-uber-surfanzuge/",
  alplakes: "https://www.alplakes.eawag.ch/",
  licence: "https://creativecommons.org/licenses/by/4.0/",
  eawag: "https://www.eawag.ch/en/info/portal/news/news-detail/cold-shock-in-lake-geneva-alplakes-shows-why/",
  nws: "https://www.weather.gov/safety/coldwater",
};

export const WETSUIT_TEXT: Record<Lang, IqfoilRulesText> = {
  de: {
    title: "Neopren-Tabelle: Dicke nach Wassertemperatur",
    description:
      "Welcher Neoprenanzug bei wie viel Grad? Tabelle für Windsurfen und Wingfoilen, dazu die Wassertemperatur von vier Seen für jeden Monat.",
    name: "Neoprenanzug nach Temperatur",
    parent: "Windsurfen lernen",
    heading: "WELCHER NEOPRENANZUG BEI WIE VIEL GRAD?",
    lead: "Zum Windsurfen und Wingfoilen passt bei 19 bis 23 Grad Wasser ein Anzug mit 3/2 mm, bei 16 bis 19 Grad einer mit 4/3 mm und bei 13 bis 16 Grad einer mit 5/3 mm. Weil du im Wind stehst, zählt auch die Luft.",
    sections: [
      {
        heading: "Neoprenanzug: Dicke nach Temperatur",
        texts: [
          "Diese Tabelle ist für Sport mit Wind gemacht. Du stehst meist auf dem Board, und der Fahrtwind kühlt dich aus. Schau darum auf beide Temperaturen.",
        ],
        table: {
          head: ["Wasser", "Luft", "Anzug"],
          rows: [
            ["ab 24 °C", "ab 22 °C", "Badeshorts und Lycra"],
            ["19 bis 23 °C", "19 bis 27 °C", "3/2 mm oder Shorty"],
            ["16 bis 19 °C", "17 bis 25 °C", "4/3 mm"],
            ["13 bis 16 °C", "15 bis 23 °C", "5/3 mm"],
            ["10 bis 13 °C", "10 bis 20 °C", "5/3 mm, darunter eine Thermoweste"],
            ["7 bis 10 °C", "5 bis 15 °C", "6/4 mm"],
            ["4 bis 7 °C", "3 bis 13 °C", "6/4 mm mit Haube"],
            ["0 bis 4 °C", "0 bis 10 °C", "6/4 mm mit Haube, darunter eine Thermoweste"],
          ],
          note: "Richtwerte des Händlers Kiteladen. Wie schnell du frierst, ist persönlich. Fällst du oft ins Wasser oder frierst du leicht, nimm eine Stufe dicker.",
        },
      },
      {
        heading: "Wie warm ist das Wasser?",
        texts: [
          "Ich bin Devin Hauser, Windsurfer und Wingfoiler aus der Schweiz. Für diese Tabelle habe ich Daten der Eawag genommen, dem Wasserforschungsinstitut des Bundes. Sie zeigt, wie warm vier bekannte Reviere im Mittel an der Oberfläche sind.",
        ],
        table: {
          head: ["Monat", "Silvaplana", "Urnersee", "Zürichsee", "Garda"],
          rows: lakeRows("de"),
          note: "Daten: Alplakes, Eawag (CC BY 4.0), eigene Berechnung: Monatsmittel, gerundet. Es sind Modellwerte über mehrere Jahre, keine Messung von heute. Silvaplana 2016 bis 2025, Garda 2015 bis 2025, Urnersee und Zürichsee (Untersee) 1983 bis 2024.",
        },
      },
      {
        heading: "Was heisst das für deinen Anzug?",
        texts: ["So passen die beiden Tabellen zusammen. Prüfe trotzdem immer die Werte am Tag selbst."],
        points: [
          ["Silvaplanersee", "Auch im Juli und August nur rund 16 Grad. Ein Anzug mit 4/3 mm ist das Minimum, an kühlen Tagen sind 5/3 mm besser. Im Winter liegt Eis auf dem See."],
          ["Urnersee", "Im Hochsommer rund 17 Grad, also 4/3 mm. Im Mai und Oktober sind es 11 bis 12 Grad, dann brauchst du 5/3 mm und eine Thermoweste."],
          ["Zürichsee", "Im Juli und August 22 bis 23 Grad. Da reichen 3/2 mm oder ein Shorty. Im Mai sind es erst 14 Grad."],
          ["Gardasee", "Im Juni 19 Grad, im Juli und August um 24 Grad. An Ostern ist das Wasser mit rund 10 Grad noch kalt."],
        ],
      },
      {
        heading: "Bei Wind kann das Wasser plötzlich kälter werden",
        texts: [
          "Starker Wind schiebt das warme Wasser an der Oberfläche weg. Dann kommt kaltes Wasser aus der Tiefe hoch. In Genf fiel die Temperatur im Juni 2025 so in wenigen Tagen von 19 auf 11 Grad, 2017 sogar in zwei Tagen von 23 auf 8 Grad. Im Juni 2025 geschah das auch im Vierwaldstättersee bei Luzern und im Thunersee.",
          "Schau darum vor der Session auf Alplakes nach. Dort siehst du die Wassertemperatur für die nächsten fünf Tage.",
        ],
      },
      {
        heading: "Darauf kommt es beim Kauf an",
        texts: [],
        points: [
          ["Die Zahlen", "4/3 heisst: 4 mm am Körper und 3 mm an Armen und Beinen."],
          ["Der Sitz", "Der Anzug muss eng anliegen, vor allem am Hals und an den Hand- und Fussgelenken. Sonst läuft Wasser hinein, und auch ein dicker Anzug wärmt nicht. Probier ihn vor dem Kauf an."],
          ["Glatt oder mit Stoff", "Glattes Neopren kühlt im Wind weniger aus. Neopren mit Stoff hält mehr aus. Der Unterschied bei der Wärme ist laut Kiteladen klein."],
          ["Schuhe", "Im Sommer reichen 2 mm. Für den Winter gibt es Stiefel mit bis zu 7 mm. Schuhe schützen auch vor Steinen."],
          ["Thermoweste", "Ein dünner Anzug oder eine Weste darunter macht einen Sommeranzug bis in den Herbst brauchbar. Das ist günstiger als ein zweiter Anzug."],
        ],
      },
      {
        heading: "Sicherheit im kalten Wasser",
        texts: [
          "Kaltes Wasser ist schneller gefährlich, als viele denken. Fällst du plötzlich hinein, schnappst du nach Luft und atmest sehr schnell. Laut US-Wetterdienst kann dieser Kälteschock bei 10 bis 15 Grad genauso stark sein wie bei 2 Grad.",
          "Trag eine Prallschutzweste oder Schwimmhilfe, geh nicht allein hinaus und bleib in Ufernähe. Hör auf, bevor deine Hände steif werden.",
        ],
      },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Welcher Neoprenanzug bei 18 Grad Wassertemperatur?", a: "Zum Windsurfen und Wingfoilen einer mit 4/3 mm. Ist die Luft kühler als 17 Grad oder frierst du schnell, nimm 5/3 mm.", structured: true },
      { q: "Was bedeutet 4/3 beim Neoprenanzug?", a: "Die Zahlen sind die Dicke in Millimetern: 4 mm am Körper und 3 mm an Armen und Beinen.", structured: true },
      { q: "Wie warm ist der Silvaplanersee im Sommer?", a: "Im Juli und August im Mittel rund 16 Grad an der Oberfläche, im Juni rund 11 Grad. Das sind Modellwerte der Eawag für 2016 bis 2025.", structured: true },
      { q: "Ab wie viel Grad brauche ich keinen Neoprenanzug mehr?", a: "Ab etwa 24 Grad Wasser und 22 Grad Luft reichen Badeshorts und Lycra. Ein dünner Anzug schützt dich aber auch dann vor Schürfungen.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "Kiteladen: Neoprenanzug, Dicke und Temperatur", href: HREF.kiteladen },
      { label: "surf Magazin: Neoprenguide", href: HREF.surf },
      { label: "Alplakes, Eawag: Wassertemperaturen", href: HREF.alplakes },
      { label: "Lizenz der Daten: CC BY 4.0", href: HREF.licence },
      { label: "Eawag: Kälteschock im Genfersee (Englisch)", href: HREF.eawag },
      { label: "US-Wetterdienst: Gefahr durch kaltes Wasser (Englisch)", href: HREF.nws },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "Wetsuit Thickness Chart by Water Temperature",
    description:
      "Which wetsuit thickness for which water temperature? Chart in °C and °F for windsurfing and wing foiling, plus monthly temperatures for four lakes.",
    name: "Wetsuit temperature guide",
    parent: "How to windsurf",
    heading: "WETSUIT TEMPERATURE GUIDE FOR WIND SPORTS",
    lead: "For windsurfing and wing foiling, wear a 3/2 mm wetsuit in water of 19 to 23 °C (66 to 73 °F), a 4/3 mm at 16 to 19 °C (61 to 66 °F) and a 5/3 mm at 13 to 16 °C (55 to 61 °F). You are standing in the wind, so the air counts too.",
    sections: [
      {
        heading: "Wetsuit thickness by temperature",
        texts: [
          "This chart is made for wind sports. You mostly stand on the board, and the wind cools you down. So look at both temperatures.",
        ],
        table: {
          head: ["Water", "Air", "Wetsuit"],
          rows: [
            ["24\u00a0°C (75\u00a0°F) and up", "22\u00a0°C (72\u00a0°F) and up", "Board shorts and rash vest"],
            ["19–23\u00a0°C (66–73\u00a0°F)", "19–27\u00a0°C (66–81\u00a0°F)", "3/2 mm or shorty"],
            ["16–19\u00a0°C (61–66\u00a0°F)", "17–25\u00a0°C (63–77\u00a0°F)", "4/3 mm"],
            ["13–16\u00a0°C (55–61\u00a0°F)", "15–23\u00a0°C (59–73\u00a0°F)", "5/3 mm"],
            ["10–13\u00a0°C (50–55\u00a0°F)", "10–20\u00a0°C (50–68\u00a0°F)", "5/3 mm with a thermal vest underneath"],
            ["7–10\u00a0°C (45–50\u00a0°F)", "5–15\u00a0°C (41–59\u00a0°F)", "6/4 mm"],
            ["4–7\u00a0°C (39–45\u00a0°F)", "3–13\u00a0°C (37–55\u00a0°F)", "6/4 mm with a hood"],
            ["0–4\u00a0°C (32–39\u00a0°F)", "0–10\u00a0°C (32–50\u00a0°F)", "6/4 mm with a hood and a thermal vest underneath"],
          ],
          note: "Guide values from the shop Kiteladen. Everyone feels the cold differently. If you fall in a lot or get cold easily, go one step thicker.",
        },
      },
      {
        heading: "How warm is the water?",
        texts: [
          "I am Devin Hauser, a windsurfer and wing foiler from Switzerland. For this table I used data from Eawag, the Swiss federal water research institute. It shows the average surface temperature at four well-known spots.",
        ],
        table: {
          head: ["Month", "Silvaplana", "Lake Uri", "Zurich", "Garda"],
          rows: lakeRows("en"),
          note: "Data: Alplakes, Eawag (CC BY 4.0), own calculation: monthly averages, rounded. These are model values over several years, not a reading from today. Silvaplana 2016 to 2025, Garda 2015 to 2025, Lake Uri and Lake Zurich (lower lake) 1983 to 2024.",
        },
      },
      {
        heading: "What does that mean for your wetsuit?",
        texts: ["This is how the two tables fit together. Still check the values on the day."],
        points: [
          ["Lake Silvaplana", "Only about 16 °C (61 °F), even in July and August. A 4/3 mm suit is the minimum, and 5/3 mm is better on cool days. In winter the lake is frozen."],
          ["Lake Uri", "About 17 °C (63 °F) in high summer, so 4/3 mm. In May and October it is 11 to 12 °C (52 to 54 °F), and you need 5/3 mm and a thermal vest."],
          ["Lake Zurich", "22 to 23 °C (72 to 73 °F) in July and August. A 3/2 mm or a shorty is enough. In May it is still only 14 °C (57 °F)."],
          ["Lake Garda", "19 °C (66 °F) in June and about 24 °C (75 °F) in July and August. At Easter the water is still cold at around 10 °C (50 °F)."],
        ],
      },
      {
        heading: "Wind can suddenly make the water colder",
        texts: [
          "Strong wind pushes the warm surface water away, and cold water rises from below. In June 2025 the water in Geneva dropped from 19 to 11 °C (66 to 52 °F) within a few days. In 2017 it went from 23 to 8 °C (73 to 46 °F) in two days. In June 2025 it also happened in Lake Lucerne near the city and in Lake Thun.",
          "So check Alplakes before your session. It shows the water temperature for the next five days.",
        ],
      },
      {
        heading: "What to look for when you buy",
        texts: [],
        points: [
          ["The numbers", "4/3 means 4 mm on the body and 3 mm on the arms and legs."],
          ["The fit", "The suit has to be tight, above all at the neck, wrists and ankles. If not, water runs in and even a thick suit will not keep you warm. Try it on before you buy."],
          ["Smooth or lined", "Smooth neoprene loses less heat in the wind. Lined neoprene lasts longer. According to Kiteladen, the difference in warmth is small."],
          ["Boots", "2 mm is enough in summer. For winter there are boots of up to 7 mm. They also protect you from stones."],
          ["Thermal vest", "A thin layer underneath makes a summer suit usable into autumn. It costs less than a second suit."],
        ],
      },
      {
        heading: "Staying safe in cold water",
        texts: [
          "Cold water gets dangerous faster than many people think. If you suddenly fall in, you gasp and breathe very fast. The US National Weather Service says this cold shock can be just as severe at 10 to 15 °C (50 to 60 °F) as at 2 °C (35 °F).",
          "Wear an impact vest or buoyancy aid, do not go out alone and stay close to shore. Stop before your hands go stiff.",
        ],
      },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "What thickness wetsuit do I need for 18 °C (64 °F) water?", a: "For windsurfing and wing foiling, a 4/3 mm. If the air is below 17 °C (63 °F) or you get cold easily, take a 5/3 mm.", structured: true },
      { q: "What does 4/3 mean on a wetsuit?", a: "The numbers are the thickness in millimetres: 4 mm on the body and 3 mm on the arms and legs.", structured: true },
      { q: "How warm is Lake Silvaplana in summer?", a: "On average about 16 °C (61 °F) at the surface in July and August, and about 11 °C (52 °F) in June. These are Eawag model values for 2016 to 2025.", structured: true },
      { q: "When do I no longer need a wetsuit?", a: "From about 24 °C (75 °F) in the water and 22 °C (72 °F) in the air, board shorts and a rash vest are enough. A thin suit still protects you from scrapes.", structured: true },
    ],
    moreHeading: "Read more",
    sourcesHeading: "Sources",
    sources: [
      { label: "Kiteladen: wetsuit thickness and temperature (in German)", href: HREF.kiteladen },
      { label: "surf Magazin: neoprene guide (in German)", href: HREF.surf },
      { label: "Alplakes, Eawag: water temperatures", href: HREF.alplakes },
      { label: "Data licence: CC BY 4.0", href: HREF.licence },
      { label: "Eawag: cold shock in Lake Geneva", href: HREF.eawag },
      { label: "US National Weather Service: cold water hazards", href: HREF.nws },
    ],
    updated: "Updated on",
  },
};
