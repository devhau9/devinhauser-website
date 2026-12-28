import type { Lang } from "./i18n";

/**
 * Kurzbericht zur Regatta je Album (seit 25.12.2026).
 *
 * Alle Angaben stammen aus den verlinkten Berichten und Ranglisten, gelesen am
 * 25.12.2026. Nichts ergänzen, was dort nicht steht. Eigene Erlebnisse nur,
 * wenn Devin sie selbst geliefert hat.
 *
 * - Ränge von Devin stehen hier nur, wenn sie schon auf /resultate stehen.
 *   Welche Resultate öffentlich sind, entscheidet Devin.
 * - In den Nachwuchsklassen U17 und U19 nennen wir keine anderen Fahrer mit
 *   Namen.
 * - cremia-2026 und swissfoiling-2023 haben keinen Bericht: keine Quelle
 *   gefunden.
 */
export const ALBUM_REPORTS_UPDATED = "2026-12-25";

/** Alben, deren Text danach noch korrigiert wurde (Datum in der Sitemap). */
export const ALBUM_TEXT_FIXED: Record<string, string> = {
  "silvaplana-sm-2026": "2026-12-28",
  "silvaplana-2025": "2026-12-28",
  "embrun-2024": "2026-12-28",
  "cremia-2026": "2026-12-28",
};

type Report = Record<Lang, { facts: [string, string][]; text: string[] }> & {
  sources: { label: string; href: string }[];
};

const CLASS = "https://www.iqfoilclassofficial.org";
const SAILWORLD = "https://www.sail-world.com/news";
const SURF = "https://www.surf-magazin.de/en/windsurfing/scene-and-events";

export const ALBUM_REPORT_LABELS: Record<Lang, { heading: string; sources: string }> = {
  de: { heading: "So lief die Regatta", sources: "Quellen" },
  en: { heading: "How the regatta went", sources: "Sources" },
};

export const ALBUM_REPORTS: Record<string, Report> = {
  "silvaplana-sm-2026": {
    de: {
      facts: [
        ["Datum", "29. August bis 1. September 2026"],
        ["Feld", "45 in der Overall-Wertung, 27 in der Wertung iQFOiL"],
        ["Programm", "18 Wertungen: Slalom, Kursrennen und Langstrecke"],
        ["Wind", "Malojawind, am dritten Tag Böen über 20 Knoten"],
      ],
      text: [
        "Am ersten Tag gab es drei Slalomläufe, am zweiten sieben Rennen: am Vormittag bei leichtem, unregelmässigem Wind, am Nachmittag deutlich stärker. Der dritte Tag brachte vier Kursrennen und ein Langstreckenrennen. Am Schlusstag fuhren wir Slalom mit A- und B-Final.",
        "In der Overall-Wertung habe ich drei Rennen gewonnen und war in 17 von 18 Wertungen auf Rang 4 oder besser. Das ergab Platz 3. Auf Platz 2 fehlten 1,75 Punkte. Die Titel gingen an Loïc Huguenin und Ernestine Inversin.",
      ],
    },
    en: {
      facts: [
        ["Dates", "29 August to 1 September 2026"],
        ["Fleet", "45 in the overall ranking, 27 in the iQFOiL ranking"],
        ["Programme", "18 scores: slalom, course races and long distance"],
        ["Wind", "Maloja wind, gusts above 20 knots on day three"],
      ],
      text: [
        "Day one had three slalom rounds and day two had seven races: light and patchy wind in the morning, much stronger in the afternoon. Day three brought four course races and a long-distance race. On the last day we raced slalom with an A and a B final.",
        "In the overall ranking I won three races and finished 4th or better in 17 of 18 scores. That made 3rd place, 1.75 points behind 2nd. The titles went to Loïc Huguenin and Ernestine Inversin.",
      ],
    },
    sources: [
      { label: "Swiss Windsurfing: Rangliste SM 2026", href: "https://swisswindsurfing.ch/regatten/2026/smsilvaplana" },
      { label: "Swiss Windsurfing: Finale der Windsurf-SM", href: "https://swisswindsurfing.ch/2026/09/02/erfolgreiches-finale-der-windsurf-sm/" },
      { label: "Swiss Sailing: SM in Silvaplana", href: "https://www.swiss-sailing.ch/verband/news/schweizermeisterschaft-im-windsurfen-in-silvaplana" },
    ],
  },
  "lanzarote-games-2026": {
    de: {
      facts: [
        ["Datum", "11. bis 16. Dezember 2026"],
        ["Feld", "50 Fahrerinnen und Fahrer aus 20 Nationen"],
        ["Programm", "16 Rennen in drei Formaten, danach die Finalserie"],
        ["Wind", "Ostwind, an den Renntagen mit Bildern 9 bis 14 Knoten"],
      ],
      text: [
        "Am 13. Dezember wehte der Ostwind mit 9 bis 12 Knoten. Am 14. Dezember waren es 12 bis 14 Knoten, und die Wettfahrtleitung startete vier Kursrennen. Damit waren zwölf Rennen gefahren. Am 15. Dezember folgten vier Slaloms.",
        "Die Finalserie fand bei nur 7 bis 9 Knoten statt. Es gewannen Maya Gysler aus Norwegen und Stanisław Trepczyński aus Polen. Es war die letzte Regatta der International Games 2026.",
      ],
    },
    en: {
      facts: [
        ["Dates", "11 to 16 December 2026"],
        ["Fleet", "50 sailors from 20 nations"],
        ["Programme", "16 races in three formats, then the final series"],
        ["Wind", "Easterly, 9 to 14 knots on the race days with photos"],
      ],
      text: [
        "On 13 December the easterly blew at 9 to 12 knots. On 14 December it was 12 to 14 knots, and the race committee started four course races. That made twelve races in total. Four slaloms followed on 15 December.",
        "The final series was sailed in only 7 to 9 knots. Maya Gysler from Norway and Stanisław Trepczyński from Poland won. It was the last regatta of the 2026 International Games.",
      ],
    },
    sources: [
      { label: "iQFOiL Class: 13.12.2026", href: `${CLASS}/post/iqfoil-international-games-tarnowski-extends-his-lead-as-gysler-moves-to-the-top-in-lanzarote` },
      { label: "iQFOiL Class: 14.12.2026", href: `${CLASS}/post/iqfoil-international-games-oppedal-regains-the-lead-as-tarnowski-continues-to-dominate-in-lanzarote` },
      { label: "surf Magazin: Final", href: `${SURF}/iqfoil-games-lanzarote-maya-gysler-and-stanislaw-trepczynski-claimed-the-titles/` },
    ],
  },
  "portimao-2026": {
    de: {
      facts: [
        ["Datum", "18. bis 23. Mai 2026"],
        ["Feld", "192 Fahrerinnen und Fahrer aus 42 Nationen"],
        ["Gastgeber", "Clube Naval de Portimão"],
        ["Wind", "Thermik aus West und Levante aus Südost, dazu Atlantikdünung"],
      ],
      text: [
        "Der erste Tag brachte gleichmässigen Nordwestwind. Am zweiten kam die Thermik erst um etwa 16.30 Uhr und blieb mit 8 bis 11 Knoten schwach. Am Mittwoch blieb das ganze Feld an Land. Am Donnerstag setzte der Levante früher ein und wehte mit rund 15 Knoten.",
        "Danach fuhr die bessere Hälfte jeder Wertung die Finalserie, und die zehn Besten kamen in die Medal Series vom Samstag. Europameister wurden Luuc van Opzeeland aus den Niederlanden und Tamar Steinberg aus Israel.",
      ],
    },
    en: {
      facts: [
        ["Dates", "18 to 23 May 2026"],
        ["Fleet", "192 sailors from 42 nations"],
        ["Host", "Clube Naval de Portimão"],
        ["Wind", "Westerly thermal breeze and south-easterly Levante, plus Atlantic swell"],
      ],
      text: [
        "The first day had a steady north-westerly. On the second, the thermal breeze only arrived at around 4.30 pm and stayed light at 8 to 11 knots. On Wednesday the whole fleet stayed ashore. On Thursday the Levante filled in earlier and blew at around 15 knots.",
        "After that, the top half of each fleet sailed the final series, and the best ten made it to the medal series on Saturday. Luuc van Opzeeland from the Netherlands and Tamar Steinberg from Israel became European champions.",
      ],
    },
    sources: [
      { label: "iQFOiL Class: Final", href: `${CLASS}/post/iqfoil-open-european-championships-luuc-van-opzeeland-and-tamar-steinberg-crowned-european-champion` },
      { label: "Sail-World: 4. Tag / Day 4", href: `${SAILWORLD}/296354/` },
      { label: "Yachts and Yachting: 2. Tag / Day 2", href: "https://www.yachtsandyachting.com/news/296280/" },
    ],
  },
  "cadiz-2026": {
    de: {
      facts: [
        ["Finaltag", "13. März 2026"],
        ["Feld", "Über 160 Fahrerinnen und Fahrer aus 34 Nationen"],
        ["Ort", "El Puerto de Santa María in der Bucht von Cádiz"],
        ["Klassen", "Senior, U19 und U17, je Frauen und Männer"],
      ],
      text: [
        "Die Bilder sind vom zweiten Renntag. Der Wind pendelte sich bei weniger als 10 Knoten ein. Deshalb stellte die Wettfahrtleitung alle sechs Felder auf Slalom um, und das ganze Programm konnte stattfinden.",
        "Am Tag danach kam ein guter thermischer Wind für die Upwind-Sprints. Am 13. März entschied die Medal Series: Bei den Seniors gewannen Pilar Lamadrid aus Spanien und Mateus Isaac aus Brasilien.",
      ],
    },
    en: {
      facts: [
        ["Final day", "13 March 2026"],
        ["Fleet", "More than 160 sailors from 34 nations"],
        ["Place", "El Puerto de Santa María in the Bay of Cádiz"],
        ["Classes", "Senior, U19 and U17, women and men"],
      ],
      text: [
        "The photos are from the second race day. The wind settled at less than 10 knots, so the race committee switched all six fleets to slalom and the full programme could go ahead.",
        "The day after brought a good thermal breeze for upwind sprints. The medal series on 13 March decided the regatta: Pilar Lamadrid from Spain and Mateus Isaac from Brazil won the senior fleets.",
      ],
    },
    sources: [
      { label: "surf Magazin: 2. Tag / Day 2", href: `${SURF}/iqfoil-games-slalom-format-shakes-up-rankings-in-cadiz/` },
      { label: "Sail-World: 1. Tag / Day 1", href: `${SAILWORLD}/294331/` },
      { label: "iQFOiL Class: Final", href: `${CLASS}/post/iqfoil-international-games-champions-crowned-on-thrilling-final-day-in-c%C3%A1diz` },
    ],
  },
  "lanzarote-2026": {
    de: {
      facts: [
        ["Datum", "7. bis 11. Februar 2026"],
        ["Feld", "61 Männer und 40 Frauen aus fast 30 Nationen"],
        ["Ort", "Marina Rubicón in Playa Blanca"],
        ["Wind", "8 bis 12 Knoten am ersten Tag, 12 bis 16 am dritten"],
      ],
      text: [
        "Die Regatta eröffnete die iQFOiL-Saison 2026. Am ersten Tag gab es Slalom bei 1,5 Meter Dünung. Am dritten Tag drehte der Wind auf Nord und nahm zu, mit Spitzen von fast 18 Knoten. Gefahren wurden klassische Kursrennen, die rechte Seite der Bahn war klar im Vorteil.",
        "Am Schlusstag blieben nur etwa 7 Knoten, und die Medal Series musste abgebrochen werden. Deshalb zählten die Resultate der Woche. Es gewannen Finn Hawkins und Emma Wilson aus Grossbritannien.",
      ],
    },
    en: {
      facts: [
        ["Dates", "7 to 11 February 2026"],
        ["Fleet", "61 men and 40 women from almost 30 nations"],
        ["Place", "Marina Rubicón in Playa Blanca"],
        ["Wind", "8 to 12 knots on day one, 12 to 16 on day three"],
      ],
      text: [
        "This regatta opened the 2026 iQFOiL season. Day one was slalom in a 1.5 metre swell. On day three the wind veered to the north and picked up, peaking close to 18 knots. The fleet sailed classic course races, with a clear advantage on the right side of the course.",
        "Only about 7 knots were left on the last day, and the medal series had to be stopped. The results of the week decided it. Finn Hawkins and Emma Wilson from Great Britain won.",
      ],
    },
    sources: [
      { label: "iQFOiL Class: 1. Tag / Day 1", href: `${CLASS}/post/2026-lanzarote-international-iqfoil-games-day-1` },
      { label: "Yachts and Yachting: 3. Tag / Day 3", href: "https://www.yachtsandyachting.com/news/293569/" },
      { label: "iQFOiL Class: Final", href: `${CLASS}/post/light-winds-decide-the-final-day-in-lanzarote` },
    ],
  },
  "sferracavallo-2025": {
    de: {
      facts: [
        ["Renntage", "24. bis 29. November 2025"],
        ["Feld", "Über 140 Fahrerinnen und Fahrer aus 36 Ländern gemeldet"],
        ["Gastgeber", "Circolo Velico Sferracavallo"],
        ["Wind", "Wechselhaft, am Finaltag 12 bis 14 Knoten aus West"],
      ],
      text: [
        "Die Europameisterschaft begann mit wenig, böigem Wind. Am 28. November wartete das Goldfeld der Männer lange an Land. Danach gab es drei Slaloms: den ersten bei 7 bis 8 Knoten, die nächsten zwei mit Böen bis 14 Knoten und Drehern bis 30 Grad.",
        "Am Finaltag kamen die zehn Besten jeder Wertung in die Medal Series. Die Titel holten Luuc van Opzeeland aus den Niederlanden und Daniela Peleg aus Israel.",
      ],
    },
    en: {
      facts: [
        ["Race days", "24 to 29 November 2025"],
        ["Fleet", "More than 140 sailors from 36 countries entered"],
        ["Host", "Circolo Velico Sferracavallo"],
        ["Wind", "Changeable, 12 to 14 knots from the west on the final day"],
      ],
      text: [
        "The European Championship started in light, gusty wind. On 28 November the men's gold fleet waited ashore for a long time. Three slaloms followed: the first in 7 to 8 knots, the next two with gusts up to 14 knots and shifts of up to 30 degrees.",
        "On the final day the best ten of each fleet sailed the medal series. Luuc van Opzeeland from the Netherlands and Daniela Peleg from Israel took the titles.",
      ],
    },
    sources: [
      { label: "iQFOiL Class: Eröffnung / Opening", href: `${CLASS}/post/iqfoil-senior-european-championship-opens-in-sferracavallo-palermo` },
      { label: "iQFOiL Class: 28.11.2025", href: `${CLASS}/post/changing-conditions-and-fast-slalom-racing-on-day-4-of-the-iqfoil-europeans` },
      { label: "iQFOiL Class: Final", href: `${CLASS}/post/daniela-peleg-isr-and-luuc-van-opzeeland-ned-crowned-european-champions-in-sicily` },
    ],
  },
  "arzachena-2025": {
    de: {
      facts: [
        ["Finaltag", "25. Oktober 2025"],
        ["Feld", "306 Fahrerinnen und Fahrer aus 28 Nationen, davon 100 bei den U19-Männern"],
        ["Gastgeber", "Club Nautico Arzachena"],
        ["Wind", "Von 8 Knoten am ersten Tag bis zu Böen von 28 Knoten"],
      ],
      text: [
        "Die U19-Männer eröffneten die Regatta am 19. Oktober um 15.30 Uhr mit vier Läufen im Sprint-Slalom, bei 8 bis 11 Knoten. Weil das Feld so gross war, fuhr es in zwei Gruppen.",
        "Nach vier Tagen mit leichtem bis mittlerem Wind kam der Nordwest. Er wehte schon am Morgen mit über 18 Knoten, später mit Böen bis 28. Am Finaltag war der Wind wieder schwach und unstet. Nur die U19 konnte ihre Medal Series fahren.",
      ],
    },
    en: {
      facts: [
        ["Final day", "25 October 2025"],
        ["Fleet", "306 sailors from 28 nations, 100 of them in the U19 men"],
        ["Host", "Club Nautico Arzachena"],
        ["Wind", "From 8 knots on day one to gusts of 28 knots"],
      ],
      text: [
        "The U19 men opened the regatta on 19 October at 3.30 pm with four rounds of sprint slalom in 8 to 11 knots. The fleet was so large that it raced in two groups.",
        "After four days of light to moderate wind, the north-westerly arrived. It blew at more than 18 knots in the morning, with gusts of up to 28 later on. On the final day the wind was light and unstable again. Only the U19 fleets could sail their medal series.",
      ],
    },
    sources: [
      { label: "Sail-World: 1. Tag / Day 1", href: `${SAILWORLD}/291013/` },
      { label: "Sail-World: 5. Tag / Day 5", href: `${SAILWORLD}/291154/` },
      { label: "Sail-World: Final", href: `${SAILWORLD}/291210/` },
    ],
  },
  "portimao-2025": {
    de: {
      facts: [
        ["Erster Renntag", "8. September 2025"],
        ["Feld", "143 Fahrerinnen und Fahrer aus 30 Nationen"],
        ["Klasse", "U23, die Stufe zwischen Nachwuchs und Senior"],
        ["Wind", "15 bis 18 Knoten am ersten Tag, 8 bis 10 am 11. September"],
      ],
      text: [
        "Die Bilder zeigen den schwierigsten Tag der Regatta. Nach drei Tagen mit verlässlichem Nordwestwind blieb die Thermik am 11. September lange aus. Erst um 17.10 Uhr ging die Silbergruppe aufs Wasser, der erste Start war um 18 Uhr.",
        "Gefahren wurde Slalom, weil dieses Format auch bei 8 bis 10 Knoten funktioniert. Die Weltmeistertitel in der U23 gewannen Grae Morris aus Australien und Stella Bilger aus Neuseeland.",
      ],
    },
    en: {
      facts: [
        ["First race day", "8 September 2025"],
        ["Fleet", "143 sailors from 30 nations"],
        ["Class", "U23, the step between youth and senior"],
        ["Wind", "15 to 18 knots on day one, 8 to 10 on 11 September"],
      ],
      text: [
        "The photos show the hardest day of the regatta. After three days of reliable north-westerlies, the thermal breeze failed to arrive on 11 September for hours. The silver fleet only launched at 5.10 pm, and the first start was at 6 pm.",
        "The fleet raced slalom, because this format also works in 8 to 10 knots. Grae Morris from Australia and Stella Bilger from New Zealand won the U23 world titles.",
      ],
    },
    sources: [
      { label: "iQFOiL Class: Start", href: `${CLASS}/post/iqfoil-u23-world-championship-set-sail-in-portimao` },
      { label: "iQFOiL Class: 11.09.2025", href: `${CLASS}/post/iqfoil-u23-world-championships-day-4-in-portim%C3%A3o` },
      { label: "World Sailing: Final", href: "https://www.sailing.org/2025/09/14/super-finals-deliver-thrilling-climax-to-iqfoil-u23-world-championships" },
    ],
  },
  "silvaplana-2025": {
    de: {
      facts: [
        ["Datum", "18. bis 24. August 2025"],
        ["Ort", "Silvaplanersee, 1800 Meter über Meer"],
        ["Klassen", "Senior und U19"],
        ["Wind", "Malojawind mit 18 bis 24 Knoten am ersten Renntag"],
      ],
      text: [
        "Am ersten Renntag stand der Malojawind pünktlich. Bei 18 bis 24 Knoten gab es fünf Kursrennen hintereinander. Danach war der Wind mehrere Tage zu unstet für offizielle Rennen.",
        "Am letzten Tag kam der Maloja zurück. Zuerst wurde die Eröffnungsserie beendet, dann folgte die Medal Series. Auf dieser Höhe ist die Luft dünner als am Meer: Man wird schneller müde und erholt sich langsamer.",
      ],
    },
    en: {
      facts: [
        ["Dates", "18 to 24 August 2025"],
        ["Place", "Lake Silvaplana, 1,800 metres above sea level"],
        ["Classes", "Senior and U19"],
        ["Wind", "Maloja wind of 18 to 24 knots on the first race day"],
      ],
      text: [
        "On the first race day the Maloja wind arrived on time. In 18 to 24 knots there were five course races back to back. After that the wind was too unstable for official racing for several days.",
        "The Maloja came back on the last day. The opening series was finished first, then came the medal series. The air is thinner here than at sea level: you tire faster and recover more slowly.",
      ],
    },
    sources: [
      { label: "iQFOiL Class: 1. Renntag / First race day", href: `${CLASS}/post/high-speed-action-kicks-off-day-one-of-the-iqfoil-international-games-at-the-2025-venora-engadinwind` },
      { label: "iQFOiL Class: Final", href: `${CLASS}/post/iqfoil-games-4-conclude-in-silvaplana-high-altitude-challenge-meets-world-class-foiling` },
    ],
  },
  "brest-2025": {
    de: {
      facts: [
        ["Datum", "24. bis 31. Juli 2025"],
        ["Feld", "379 Fahrerinnen und Fahrer aus 38 Nationen"],
        ["Klassen", "U19 und U17, je Frauen und Männer"],
        ["Wind", "Oft schwach, am ersten Tag mit Rennen rund 10 Knoten"],
      ],
      text: [
        "Die Weltmeisterschaft begann mit Warten. Erst am zweiten Tag kamen die ersten Rennen zustande, als Sprint-Slalom bei rund 10 Knoten aus Nordwest. Bei den U19-Männern zählte an diesem Tag nur ein Rennen.",
        "Am Tag vor dem Final passte der Wind. Die U19-Männer fuhren fünf Upwind-Sprints. Am 31. Juli fuhren die acht Besten jeder Wertung bei Westwind um die Medaillen.",
      ],
    },
    en: {
      facts: [
        ["Dates", "24 to 31 July 2025"],
        ["Fleet", "379 sailors from 38 nations"],
        ["Classes", "U19 and U17, women and men"],
        ["Wind", "Often light, around 10 knots on the first day with races"],
      ],
      text: [
        "The World Championship started with waiting. The first races only happened on the second day, as sprint slaloms in around 10 knots from the north-west. Only one race counted for the U19 men that day.",
        "The wind was right on the day before the final, and the U19 men sailed five upwind sprints. On 31 July the best eight of each fleet raced for the medals in a westerly.",
      ],
    },
    sources: [
      { label: "Sail-World: 2. Tag / Day 2", href: `${SAILWORLD}/288447/` },
      { label: "Yachts and Yachting: 6. Tag / Day 6", href: "https://www.yachtsandyachting.com/news/288603/" },
      { label: "Sail-World: Final", href: `${SAILWORLD}/288638/` },
    ],
  },
  "cadiz-2025": {
    de: {
      facts: [
        ["Finaltag", "14. März 2025"],
        ["Feld", "240 Fahrerinnen und Fahrer in sechs Wertungen"],
        ["Ort", "El Puerto de Santa María in der Bucht von Cádiz"],
        ["Wind", "Von Flaute bis 38 Knoten"],
      ],
      text: [
        "Es war eine Woche der Extreme. Am ersten Tag gab es starken Wind und hohe Wellen. Am zweiten nahm der Westwind von 13 auf 25 Knoten zu. Am dritten war am Morgen Flaute, erst am Nachmittag reichte es für Sprint-Rennen.",
        "Am 13. März wehte es mit 30 bis 38 Knoten aus Südwest, die Wellen waren bis 4 Meter hoch. Nur die Senior-Männer fuhren. Für uns in der U19 blieben die Rennen aus, und die Rangliste vom Vortag galt.",
      ],
    },
    en: {
      facts: [
        ["Final day", "14 March 2025"],
        ["Fleet", "240 sailors in six fleets"],
        ["Place", "El Puerto de Santa María in the Bay of Cádiz"],
        ["Wind", "From no wind at all to 38 knots"],
      ],
      text: [
        "It was a week of extremes. Day one had strong wind and high waves. On day two the westerly built from 13 to 25 knots. Day three had no wind in the morning, and only the afternoon was good enough for sprint races.",
        "On 13 March it blew 30 to 38 knots from the south-west, with waves of up to 4 metres. Only the senior men raced. For us in the U19 there was no racing, and the ranking from the day before counted.",
      ],
    },
    sources: [
      { label: "Sail-World: 2. Tag / Day 2", href: `${SAILWORLD}/284343/` },
      { label: "surf Magazin: 3. Tag / Day 3", href: `${SURF}/iqfoil-games-cadiz-successful-test-of-the-sprint-variants-favourites-in-command/` },
      { label: "iQFOiL Class: 13.03.2025", href: `${CLASS}/post/extreme-conditions-on-the-final-day-of-the-opening-series-of-the-iqfoil-international-games-in-cad` },
    ],
  },
  "sa-rapita-2024": {
    de: {
      facts: [
        ["Letzte Rennen", "31. Oktober 2024"],
        ["Feld", "375 Fahrerinnen und Fahrer aus 35 Nationen"],
        ["Klassen", "U19 und U17, je Frauen und Männer"],
        ["Rennen", "10 Kursrennen an zwei Tagen"],
      ],
      text: [
        "Am Dienstag, 29. Oktober, fuhren alle Felder fünf Kursrennen bei kräftigem Ostwind und grauem Himmel. Am Donnerstag folgten fünf weitere. Ab da waren die U19-Männer in eine Gold- und eine Silbergruppe geteilt.",
        "Mehr Rennen gab es nicht. Am Freitag blieben alle wegen einer Sturmwarnung an Land, am Samstag schien die Sonne ohne Wind. So zählte die Rangliste vom Donnerstag.",
      ],
    },
    en: {
      facts: [
        ["Last races", "31 October 2024"],
        ["Fleet", "375 sailors from 35 nations"],
        ["Classes", "U19 and U17, women and men"],
        ["Races", "10 course races on two days"],
      ],
      text: [
        "On Tuesday 29 October all fleets sailed five course races in a strong easterly under a grey sky. Five more followed on Thursday. From then on the U19 men were split into a gold and a silver fleet.",
        "There were no more races. On Friday a storm warning kept everyone ashore, and Saturday was sunny without any wind. The ranking from Thursday counted.",
      ],
    },
    sources: [
      { label: "Sailweb: 29.10.2024", href: "https://www.sailweb.co.uk/2024/10/29/iqfoil-youth-and-junior-world-championship-opens-with-five-course-races-for-all-the-fleets/" },
      { label: "Sailweb: 31.10.2024", href: "https://www.sailweb.co.uk/2024/10/31/iqfoil-youth-junior-world-championships-return-to-the-water-with-great-conditions-in-sa-rapita-mallorca/" },
      { label: "Sail-World: Final", href: `${SAILWORLD}/281075/` },
    ],
  },
  "silvaplana-worlds-2024": {
    de: {
      facts: [
        ["Datum", "20. bis 25. August 2024"],
        ["Ort", "Silvaplanersee, 1800 Meter über Meer"],
        ["Wertungen", "U23-WM und iQFOiL International Games zusammen"],
        ["Wind", "Malojawind, am dritten Tag bis 18 Knoten"],
      ],
      text: [
        "Am ersten Tag setzte der Malojawind wie erwartet am Mittag ein. Der zweite Tag blieb ohne Wind. Am dritten fuhren Frauen und Männer je fünf Kursrennen, bei den Männern mit bis zu 18 Knoten.",
        "Am fünften Tag stand der Marathon an: fünf Runden um den See. Die Medal Series fiel aus, weil der Wind zu unbeständig war. U23-Weltmeister wurden Finn Hawkins aus Grossbritannien und Tamar Steinberg aus Israel.",
      ],
    },
    en: {
      facts: [
        ["Dates", "20 to 25 August 2024"],
        ["Place", "Lake Silvaplana, 1,800 metres above sea level"],
        ["Rankings", "U23 Worlds and iQFOiL International Games combined"],
        ["Wind", "Maloja wind, up to 18 knots on day three"],
      ],
      text: [
        "On day one the Maloja wind kicked in at noon as expected. Day two had no wind. On day three women and men sailed five course races each, with up to 18 knots for the men.",
        "Day five was the marathon: five laps around the lake. The medal series was cancelled because the wind was too inconsistent. Finn Hawkins from Great Britain and Tamar Steinberg from Israel became U23 world champions.",
      ],
    },
    sources: [
      { label: "iQFOiL Class: Tagesberichte / Daily reports", href: `${CLASS}/allinfou23worldssilvaplana` },
      { label: "Sail-World: Final", href: `${SAILWORLD}/278652/` },
    ],
  },
  "embrun-2024": {
    de: {
      facts: [
        ["Datum", "2. bis 11. Juli 2024"],
        ["Ort", "Lac de Serre-Ponçon bei Embrun"],
        ["Gastgeber", "Club Nautique Alpin Serre-Ponçon"],
        ["Feld", "120 Männer und 44 Frauen in der U19, dazu die U17"],
      ],
      text: [
        "Die Europameisterschaft der iQFOiL-Nachwuchsklassen fand auf einem Bergsee statt, nicht am Meer. Die Bilder zeigen auch, was neben den Rennen passiert: die Eröffnungsfeier mit allen Teams und das Regattagelände mit den Boards auf der Wiese.",
      ],
    },
    en: {
      facts: [
        ["Dates", "2 to 11 July 2024"],
        ["Place", "Lac de Serre-Ponçon near Embrun"],
        ["Host", "Club Nautique Alpin Serre-Ponçon"],
        ["Fleet", "120 men and 44 women in the U19, plus the U17"],
      ],
      text: [
        "The European Championship of the iQFOiL youth classes took place on a mountain lake, not at the seaside. The photos also show what happens besides the racing: the opening ceremony with all teams and the regatta site with the boards on the grass.",
      ],
    },
    sources: [
      { label: "Fédération Française de Voile: Championnat d’Europe iQFOiL 2024", href: "https://regates.ffvoile.fr/competitions/123912/" },
    ],
  },
};
