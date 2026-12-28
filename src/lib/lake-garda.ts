import type { Lang } from "./i18n";
import type { SpotsText } from "./pumpfoil-spots";

/**
 * Windsurfen und Wingfoilen am Gardasee (seit 25.12.2026): Texte und Daten für
 * Route, Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden
 * diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026, erneut am 28.12.2026):
 *   Winde, Uhrzeiten      Garda Trentino (Tourismus), Seite «Lake Garda winds»;
 *                         surf Magazin, Wind-Special
 *   Spots                 surf Magazin, Wingfoil-Spots, 29.05.2026, und
 *                         «Tipps für aktive Tage»
 *   Schule in Torbole     Garda Trentino, Vasco Renna windsurfcenter
 *   Regeln im Trentino    Provincia autonoma di Trento, Determinazione 3976
 *                         vom 21.04.2026, in Kraft seit 15.05.2026
 *   Resultat              src/lib/results.ts
 *
 * NICHT BEHAUPTET: Regeln in Venetien und der Lombardei. Die gefundenen Quellen
 * widersprechen sich (Verordnung 2024, neue Verordnung 2025). Keine Preise,
 * keine Wassertemperatur, keine Trainings oder Kurse von Devin.
 */
export const GARDA_PATH = "/windsurfing/lake-garda";
export const GARDA_PUBLISHED = "2026-12-25";
/** Zugleich das Datum, an dem alle Quellen zuletzt gelesen wurden. */
export const GARDA_UPDATED = "2026-12-28";

export type GardaText = Omit<SpotsText, "zurichHeading" | "zurich"> & {
  localHeading: string;
  local: string[];
  sources: { label: string; href: string }[];
};

const URLS = {
  spots: "https://www.surf-magazin.de/spots-und-reviere/international/italien/wingfoilen-am-lago-di-garda-zwischen-ora-vento-und-endlosen-foil-sessions-die-besten-spots-am-gardasee/",
  tips: "https://www.surf-magazin.de/spots-und-reviere/international/italien/windsurfen-sup-biken-tipps-fuer-aktive-tage-am-gardasee/",
  winds: "https://www.surf-magazin.de/windsurfen/szene-und-events/wind-special-ora-und-vento-am-gardasee/",
  tourism: "https://www.gardatrentino.it/en/outdoor/water-sports/winds",
  school: "https://www.gardatrentino.it/en/info/vasco-renna-windsurfcenter_4197",
  rules: "https://delibere.provincia.tn.it/scripts/VediAllegato.asp?TYPE=DETE&ESTENSIONE=pdf&CDEL_N=3976&ANDE_N=2026&NUMALLEGATO=0&CSTR=S188",
} as const;

export const GARDA_TEXT: Record<Lang, GardaText> = {
  de: {
    title: "Windsurfen am Gardasee: Wind, Spots, Regeln",
    description:
      "Windsurfen und Wingfoilen am Gardasee: wann Ora und Pelèr wehen, welcher Spot zu dir passt und welche Regeln seit Mai 2026 in Torbole und Riva gelten.",
    name: "Windsurfen am Gardasee",
    heading: "WINDSURFEN UND WINGFOILEN AM GARDASEE",
    lead: "Am Gardasee gibt es zwei Winde am Tag. Am Morgen weht der Pelèr aus Norden, am Nachmittag die Ora aus Süden. Für die ersten Versuche eignet sich der Strand in Torbole gut. Mehr Wind hast du am Morgen in Malcesine und am Nachmittag beim Hotel Pier.",
    about:
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. In Campione am Westufer wurde ich 2023 an den iQFOiL International Games Achter von 42 in der U17.",
    tableHeading: "Welcher Spot passt zu dir?",
    columns: ["Spot", "Wofür er gut ist"],
    spotsHeading: "Die Spots im Norden des Sees",
    spots: [
      {
        name: "Torbole",
        lake: "Nordufer",
        start: "Am Nachmittag, auch für Kurse und den Einstieg",
        text: "Am Strand kommen bei Ora laut surf Magazin nur etwa 12 bis 14 Knoten an. Das macht den Anfang leichter. Etwas südlich liegt Conca d’Oro: Dort kommt der Wind sauberer ans Ufer, und zum Aufbauen gibt es eine grosse Wiese. Im Sommer wird es voll. Mehrere Schulen sind direkt im Ort.",
        source: { label: "surf Magazin, Wingfoil-Spots am Gardasee", href: URLS.spots },
      },
      {
        name: "Hotel Pier",
        lake: "Riva del Garda",
        start: "Am Nachmittag, wenn du sicher fährst",
        text: "Hier weht die Ora am stärksten. Das surf Magazin nennt häufig 18 bis 20 Knoten, während am Strand in Torbole deutlich weniger ankommt. Auch am Morgen kannst du hier mit dem Nordwind fahren.",
        source: { label: "surf Magazin, Wingfoil-Spots am Gardasee", href: URLS.spots },
      },
      {
        name: "Malcesine",
        lake: "Ostufer",
        start: "Am Morgen, für Fortgeschrittene",
        text: "Malcesine ist der Spot für den Pelèr. Er setzt hier oft früher und stärker ein als anderswo, manchmal mit über 25 Knoten. Im Sommer sind viele schon ab 7 Uhr da. Bei Südwind ist das Ostufer weniger zuverlässig.",
        source: { label: "surf Magazin, Wingfoil-Spots am Gardasee", href: URLS.spots },
      },
      {
        name: "Campione",
        lake: "Westufer",
        start: "Am Morgen, für Fortgeschrittene",
        text: "Campione liegt unter einer Felswand am Westufer. Das surf Magazin nennt es als Ziel für den Nordwind am Morgen, zusammen mit Limone und dem Hotel Pier.",
        source: { label: "surf Magazin, Tipps für aktive Tage am Gardasee", href: URLS.tips },
      },
      {
        name: "Capo Reamol",
        lake: "bei Limone",
        start: "Am Morgen, bei Ora etwas schwächer",
        text: "Der Nordwind weht hier am Morgen sehr gleichmässig. Auch bei Ora kannst du fahren, dann mit etwas weniger Wind. Es ist ruhiger als in Torbole.",
        source: { label: "surf Magazin, Wingfoil-Spots am Gardasee", href: URLS.spots },
      },
    ],
    chooseHeading: "Ora und Pelèr: wann welcher Wind weht",
    choose: [
      ["Pelèr, auch Vento genannt", "Er kommt aus Norden, beginnt meist zwischen 2 und 3 Uhr in der Nacht und hört gegen Mittag auf. Rund um den Sonnenaufgang ist er am stärksten."],
      ["Ora", "Sie kommt aus Süden und weht von etwa Mittag bis Sonnenuntergang. Sie ist gleichmässiger und meist etwas schwächer als der Pelèr."],
      ["Stärke", "Typisch sind beim Pelèr 3 bis 4 Beaufort, manchmal 5. Bei der Ora sind es 2 bis 4 Beaufort. An einzelnen Spots kann es deutlich mehr sein."],
      ["Beste Monate", "Von Mai bis September kommen beide Winde am häufigsten. Für die Ora sind Mai bis Juli am besten. Im Winter ist sie sehr schwach, dafür weht der Nordwind oft tagelang."],
      ["Das beste Wetter", "Ruhiges, sonniges Hochdruckwetter. Viele Wolken oder starker Wind von einer Wetterfront stören die beiden Winde."],
      ["Glatteres Wasser", "In der ersten halben Stunde der Ora ist der See oft noch recht glatt. Danach kommen kurze, unruhige Wellen."],
      ["Prognose lesen", "Wind-Apps sind hier nur ein grober Anhaltspunkt. Schau aufs Wasser und frag die Leute am Spot."],
      ["Vorsicht, Balinot", "Nach Gewittern kann bei Riva ein kalter Fallwind mit Sturmstärke kommen. Geh bei Gewitter sofort an Land."],
    ],
    rulesHeading: "Regeln in Torbole und Riva",
    rulesIntro:
      "Im Trentino, also im Norden mit Torbole und Riva, gelten seit dem 15. Mai 2026 neue Regeln für Windsurfen, Wingfoil und Parawing. Das ist das Wichtigste daraus.",
    rules: [
      ["Nur bei Tageslicht", "Fahren darfst du von Sonnenaufgang bis Sonnenuntergang, bei guter Sicht. Bei Gewitter ist es verboten."],
      ["60 Meter vor Stränden", "Vom 15. Mai bis 10. Oktober darfst du dort nur starten und landen, wo es erlaubt ist: langsam, möglichst gerade vom Ufer weg und wieder zurück."],
      ["200 Meter für Sprünge", "Sprünge und Freestyle sind näher am Ufer immer verboten."],
      ["100 Meter zu Kursschiffen", "Halte diesen Abstand und behindere die Schiffe nie, auch nicht beim Anlegen."],
      ["Häfen und Badezonen", "In Häfen, vor ihren Einfahrten und in markierten Badezonen ist Fahren verboten."],
      ["Weste und Helm", "Eine Schwimmhilfe nach den geltenden Vorschriften ist Pflicht. Ein Helm wird empfohlen."],
      ["Kein E-Foil", "Elektrische Foils sind verboten, weil im Trentiner Teil auch Motorboote verboten sind."],
      ["Wingfoil lernen", "Anfänger dürfen auch auf dem offenen See starten, wenn eine bewilligte Schule oder ein Club sie mit dem Boot hinausbringt und begleitet."],
      ["Kiten", "Dafür gelten eigene Regeln. Vom Ufer aus starten ist im Trentino verboten."],
    ],
    localHeading: "Malcesine, Limone und Campione",
    local: [
      "Der Gardasee gehört zu drei Regionen. Malcesine liegt in Venetien, Limone und Campione liegen in der Lombardei. Die Regeln oben gelten dort nicht. Abstände zum Ufer und Startzonen können sich von Ort zu Ort unterscheiden. Frag darum die Station am Spot, bevor du hinausfährst.",
      "Für den ersten Kurs ist Torbole praktisch. Das Center von Vasco Renna zum Beispiel bietet Windsurfen und Wingfoil vom ersten Kurs an.",
    ],
    sources: [
      { label: "Provinz Trient: Regeln seit 15. Mai 2026 (PDF, Italienisch)", href: URLS.rules },
      { label: "Garda Trentino: Die Winde am Gardasee (Englisch)", href: URLS.tourism },
      { label: "surf Magazin: Ora und Vento erklärt", href: URLS.winds },
      { label: "Garda Trentino: Vasco Renna windsurfcenter (Englisch)", href: URLS.school },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Wann ist die beste Zeit zum Windsurfen am Gardasee?", a: "Von Mai bis September. Die Ora am Nachmittag ist von Mai bis Juli am zuverlässigsten. Der Nordwind am Morgen kann auch im April sehr gut sein.", structured: true },
      { q: "Ist der Gardasee für Anfänger geeignet?", a: "Ja, am besten mit einem Kurs in Torbole. Am Strand kommt die Ora schwächer an als an anderen Spots. Der Nordwind am Morgen ist böiger und für den Anfang weniger geeignet.", structured: true },
      { q: "Kann man im Oktober am Gardasee windsurfen?", a: "Ja, aber die Ora ist weniger zuverlässig als im Frühsommer. Setz eher auf den Nordwind am Morgen und nimm warme Kleidung mit.", structured: true },
      { q: "Was ist der Unterschied zwischen Ora und Pelèr?", a: "Der Pelèr ist der Nordwind am Morgen, böig und kühl. Die Ora ist der Südwind am Nachmittag, gleichmässiger und warm.", structured: true },
      { q: "Wo kann man am Gardasee wingfoilen?", a: "Zum Beispiel in Torbole, bei Conca d’Oro, am Hotel Pier, in Malcesine und bei Capo Reamol. In Torbole und Riva gelten seit Mai 2026 eigene Regeln.", structured: true },
      { q: "Darf man am Gardasee mit dem E-Foil fahren?", a: "Im Trentino nicht, also auch nicht in Torbole und Riva. Für die anderen Ufer fragst du am besten die Gemeinde.", structured: true },
    ],
    moreHeading: "Weiter",
    missing: "Stimmt etwas nicht mehr? Schreib mir, dann passe ich die Seite an.",
    updated: "Alle Angaben geprüft am",
  },
  en: {
    title: "Windsurfing Lake Garda: Wind, Spots, Rules",
    description:
      "Windsurfing and wing foiling on Lake Garda: when the Ora and Pelèr blow, which spot suits you and the rules for Torbole and Riva since May 2026.",
    name: "Windsurfing on Lake Garda",
    heading: "WINDSURFING AND WING FOILING ON LAKE GARDA",
    lead: "Lake Garda has two winds a day. The Pelèr blows from the north in the morning, the Ora from the south in the afternoon. The beach in Torbole is a good place for first attempts. For more wind, go to Malcesine in the morning and Hotel Pier in the afternoon.",
    about:
      "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. In Campione on the west shore I finished 8th of 42 in the U17 at the 2023 iQFOiL International Games.",
    tableHeading: "Which spot suits you?",
    columns: ["Spot", "What it is good for"],
    spotsHeading: "The spots in the north of the lake",
    spots: [
      {
        name: "Torbole",
        lake: "north shore",
        start: "Afternoons, also for lessons and beginners",
        text: "According to surf Magazin, only about 12 to 14 knots of the Ora reach the beach. That makes the start easier. Conca d’Oro is slightly further south: the wind reaches the shore more cleanly there, and there is a large lawn for rigging. It gets crowded in summer. Several schools are right in the village.",
        source: { label: "surf Magazin, wing foil spots on Lake Garda (German)", href: URLS.spots },
      },
      {
        name: "Hotel Pier",
        lake: "Riva del Garda",
        start: "Afternoons, once you ride with confidence",
        text: "This is where the Ora blows hardest. According to surf Magazin, 18 to 20 knots are common here, while far less reaches the beach in Torbole. You can also ride the north wind here in the morning.",
        source: { label: "surf Magazin, wing foil spots on Lake Garda (German)", href: URLS.spots },
      },
      {
        name: "Malcesine",
        lake: "east shore",
        start: "Mornings, for advanced riders",
        text: "Malcesine is the spot for the Pelèr. It often starts earlier and stronger here than elsewhere, sometimes with more than 25 knots. In summer many people arrive from 7 am. In a south wind the east shore is less reliable.",
        source: { label: "surf Magazin, wing foil spots on Lake Garda (German)", href: URLS.spots },
      },
      {
        name: "Campione",
        lake: "west shore",
        start: "Mornings, for advanced riders",
        text: "Campione lies below a cliff on the west shore. The German surf Magazin names it as a place for the north wind in the morning, together with Limone and Hotel Pier.",
        source: { label: "surf Magazin, tips for active days on Lake Garda (German)", href: URLS.tips },
      },
      {
        name: "Capo Reamol",
        lake: "near Limone",
        start: "Mornings, a little lighter in the Ora",
        text: "The north wind is very steady here in the morning. You can also ride in the Ora, with a little less wind. It is quieter than Torbole.",
        source: { label: "surf Magazin, wing foil spots on Lake Garda (German)", href: URLS.spots },
      },
    ],
    chooseHeading: "Ora and Pelèr: which wind blows when",
    choose: [
      ["Pelèr, also called Vento", "It comes from the north, usually starts between 2 and 3 am and stops around noon. It is strongest around sunrise."],
      ["Ora", "It comes from the south and blows from around noon until sunset. It is steadier and usually a little lighter than the Pelèr."],
      ["Strength", "The Pelèr is typically 3 to 4 Beaufort, sometimes 5. The Ora is 2 to 4 Beaufort. Some spots can get much more."],
      ["Best months", "Both winds are most frequent from May to September. May to July is best for the Ora. In winter it is very weak, but the north wind often blows for days."],
      ["The best weather", "Calm, sunny high pressure. Heavy cloud or strong wind from a weather front disturbs both winds."],
      ["Flatter water", "In the first half hour of the Ora the lake is often still fairly flat. After that come short, choppy waves."],
      ["Reading the forecast", "Wind apps are only a rough guide here. Look at the water and ask the people at the spot."],
      ["Watch out for the Balinot", "After thunderstorms, a cold downslope wind can hit Riva at storm strength. Go ashore at once when a thunderstorm comes."],
    ],
    rulesHeading: "Rules in Torbole and Riva",
    rulesIntro:
      "Trentino is the northern part with Torbole and Riva. New rules for windsurfing, wing foiling and parawinging have applied there since 15 May 2026. These are the main points.",
    rules: [
      ["Daylight only", "You may ride from sunrise to sunset in good visibility. It is forbidden in thunderstorms."],
      ["60 metres off beaches", "From 15 May to 10 October you may only start and land there, where it is allowed: slowly, and as straight out and back in as possible."],
      ["200 metres for jumps", "Jumps and freestyle are always forbidden closer to the shore."],
      ["100 metres from ferries", "Keep this distance and never get in the ferries' way, including when they dock."],
      ["Harbours and swimming zones", "Riding is forbidden in harbours, near their entrances and in marked swimming zones."],
      ["Vest and helmet", "A flotation aid that meets the current regulations is mandatory. A helmet is recommended."],
      ["No e-foils", "Electric foils are forbidden, because motor boats are banned in the Trentino part as well."],
      ["Learning to wing foil", "Beginners may also start on the open lake if an authorised school or club takes them out by boat and stays with them."],
      ["Kiting", "It has its own rules. Launching from the shore is forbidden in Trentino."],
    ],
    localHeading: "Malcesine, Limone and Campione",
    local: [
      "Lake Garda belongs to three regions. Malcesine is in Veneto, Limone and Campione are in Lombardy. The rules above do not apply there. Distances from the shore and launch zones can differ from place to place, so ask the station at the spot before you go out.",
      "Torbole is a practical place for a first course. The Vasco Renna centre, for example, teaches windsurfing and wing foiling from the very first lesson.",
    ],
    sources: [
      { label: "Province of Trento: rules since 15 May 2026 (PDF, Italian)", href: URLS.rules },
      { label: "Garda Trentino: Lake Garda winds", href: URLS.tourism },
      { label: "surf Magazin: Ora and Vento explained (German)", href: URLS.winds },
      { label: "Garda Trentino: Vasco Renna windsurfcenter", href: URLS.school },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "When is the best time to windsurf on Lake Garda?", a: "From May to September. The Ora in the afternoon is most reliable from May to July. The north wind in the morning can also be very good in April.", structured: true },
      { q: "Is Lake Garda good for beginners?", a: "Yes, ideally with a course in Torbole. The Ora reaches the beach there with less strength than at other spots. The north wind in the morning is gustier and less suitable for beginners.", structured: true },
      { q: "Can you windsurf on Lake Garda in October?", a: "Yes, but the Ora is less reliable than in early summer. Count on the north wind in the morning instead, and bring warm gear.", structured: true },
      { q: "What is the difference between the Ora and the Pelèr?", a: "The Pelèr is the north wind in the morning, gusty and cool. The Ora is the south wind in the afternoon, steadier and warm.", structured: true },
      { q: "Where can you wing foil on Lake Garda?", a: "For example in Torbole, at Conca d’Oro, at Hotel Pier, in Malcesine and at Capo Reamol. Torbole and Riva have had their own rules since May 2026.", structured: true },
      { q: "Are e-foils allowed on Lake Garda?", a: "Not in Trentino, so not in Torbole or Riva. For the other shores, ask the local municipality.", structured: true },
    ],
    moreHeading: "More",
    missing: "Is something out of date? Write to me and I'll update the page.",
    updated: "All details checked on",
  },
};
