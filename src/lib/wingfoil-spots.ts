import type { Pair } from "./guide";
import type { Lang } from "./i18n";
import type { SpotsText } from "./pumpfoil-spots";

/**
 * Wingfoil-Spots Schweiz (seit 24.12.2026): Texte und Daten für Route, Sitemap
 * und Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLENLAGE, alle am 28.12.2026 gelesen: Orte von den verlinkten Websites der
 * Anbieter (Alpnach, Betreuung vom Boot und per Funk: Seite Einsteigerkurs).
 * Regeln aus der Binnenschifffahrtsverordnung (BSV, SR 747.201.1,
 * Stand 1.1.2022: Art. 16, 37, 40, 44, 54, 134a), Bundesamt für Verkehr,
 * Stadt Zürich und Verordnung des Kantons Aargau (SAR 997.111, § 4bis, § 10,
 * § 10ter).
 * Die Seite der Stadt Zürich sagt dasselbe wie die Vereinbarung der vier Kantone,
 * die gilt (Zürcher Gesetzessammlung 747.2, Art. 9).
 * Neu am 28.12.2026: Sperren am Urnersee aus dem Urner Rechtsbuch, Reglemente
 * 50.2115 und 10.5110, beide in Kraft. Sie nennen Schiffe und Surfbretter, den
 * Wing nicht. Sie gelten trotzdem für Wingboards: Jeder Schwimmkörper zur
 * Fortbewegung auf dem Wasser ist ein Schiff (BSV Art. 2 Abs. 1 Bst. a Ziff. 1),
 * und in Zone II vor dem Reussdelta sind Schwimmkörper aller Art verboten
 * (10.5110, Art. 8). Gleicher Inhalt wie in windsurf-spots.ts, bitte zusammen
 * ändern.
 * Auch neu: Schwimmhilfe am Bodensee ab dem Ufer (Bodensee-Schifffahrts-Ordnung
 * Art. 13.20 Abs. 5, nennt Segelsurfbretter und ähnliche Geräte) und die Sperren
 * am oberen Zürichsee (LS 747.2, Art. 9, nennt nur Segelbretter).
 *
 * WICHTIG: Die BSV nennt den Wing nicht. Der Kanton Genf zählt ihn zu den
 * Segelbrettern (Seite vom 30.03.2026, gelesen am 28.12.2026). Für die übrige
 * Schweiz stehen die Regeln für Segelbretter hier als sichere Richtschnur, nicht
 * als amtliche Einordnung. So muss es auch formuliert bleiben, bis der Bund oder
 * weitere Kantone das klären.
 *
 * NICHT BEHAUPTET: Rangliste, eigene Tests aller Orte, Partnerschaften, Preise.
 */
export const WING_SPOTS_PATH = "/wingfoil/spots-schweiz";
export const WING_SPOTS_PUBLISHED = "2026-12-24";
/** Zugleich das Datum, an dem alle Quellen zuletzt gelesen wurden. */
export const WING_SPOTS_UPDATED = "2026-12-28";

type WingSpotsText = Omit<SpotsText, "zurichHeading" | "zurich"> & {
  localHeading: string;
  /** Je See ein Paar aus Überschrift und Text. */
  local: Pair[];
  sources: { label: string; href: string }[];
};

const URLS = {
  silvaplana: "https://www.kitesailing.ch/spot/spotinfos-wingfoil",
  urnersee: "https://www.windsurfing-urnersee.ch/wing-foil-kurse",
  alpnach: "https://www.surfstation-alpnachersee.ch/spotinfos",
  murten: "https://www.bisenoire.ch/wing-kurse/",
  nottwil: "https://www.caribbean-village.ch/windsurf-schule/wingfoil",
  gunten: "https://www.badhuus-gunten.ch/stand-up-paddle/wing-surf-kurse/",
  bsv: "https://www.fedlex.admin.ch/eli/cc/1979/337_337_337/de",
  bodensee: "https://www.fedlex.admin.ch/eli/cc/1976/1338_1338_1338/de",
  zurichsee:
    "https://www.zh.ch/de/politik-staat/gesetze-beschluesse/gesetzessammlung/zhlex-ls/erlass-747_2-1979_10_04-1980_06_01-091.html",
  bav: "https://www.bav.admin.ch/de/freizeitschifffahrt",
  zurich: "https://www.stadt-zuerich.ch/de/stadtleben/sport-und-erholung/gewaesser/windsurfen-kitesurfen.html",
  aargau: "https://www.lexfind.ch/tolv/239903/de",
  genf: "https://www.ge.ch/naviguer-geneve/paddle-windsurf-wingfoil-parawing-kitesurf",
  uri: "https://rechtsbuch.ur.ch/app/de/texts_of_law/50.2115",
  reussdelta: "https://rechtsbuch.ur.ch/app/de/texts_of_law/10.5110",
} as const;

export const WING_SPOTS_TEXT: Record<Lang, WingSpotsText> = {
  de: {
    title: "Wingfoil-Spots Schweiz: 6 Orte und Regeln",
    description:
      "Wo kannst du in der Schweiz wingfoilen? Sechs Orte von Silvaplana bis Murten, für wen sie passen, und welche Regeln auf Schweizer Seen gelten.",
    name: "Wingfoil-Spots Schweiz",
    heading: "WINGFOIL-SPOTS IN DER SCHWEIZ",
    lead: "Bekannte Orte zum Wingfoilen sind der Silvaplanersee mit dem Malojawind, der Urnersee und der Alpnachersee. Kurse gibt es auch am Murtensee, am Sempachersee und am Thunersee.",
    about:
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Diese Übersicht ist eine Auswahl, keine Rangliste. Die Angaben stammen von den Anbietern selbst. Schau vor jeder Session auf den Wind und frag vor Ort nach, wo du einsteigen darfst.",
    tableHeading: "Die sechs Orte im Überblick",
    columns: ["Ort", "Das prägt den Ort"],
    spotsHeading: "Was du über jeden Ort wissen musst",
    spots: [
      {
        name: "Silvaplana",
        lake: "Silvaplanersee",
        start: "Malojawind, klare Zonen, Versicherung nötig",
        text: "Hier weht der Malojawind, ein thermischer Wind, laut Windsurfing Silvaplana im Sommer fast täglich. Einsteigen darfst du nur an den bewilligten Stellen, der Zonenplan gilt für alle. Wer selbstständig fährt, braucht laut Swiss Kitesurf eine Haftpflichtversicherung, die Wingfoilen ausdrücklich einschliesst. Kurse und Mietmaterial gibt es bei Swiss Kitesurf und bei Windsurfing Silvaplana.",
        source: { label: "Swiss Kitesurf, Spotinfos Wingfoil", href: URLS.silvaplana },
      },
      {
        name: "Flüelen",
        lake: "Urnersee (Vierwaldstättersee)",
        start: "Kurse vom ersten Mal bis zur Halse, starker Föhn",
        text: "Die Schule Windsurfing Urnersee teilt den Einstieg auf: zuerst Wing und Board, dann Foilen hinter dem Boot, dann beides zusammen. Material kannst du mieten. Der Föhn, ein starker, böiger Wind über die Alpen, macht den See gefährlich: Die Schule nennt 8 bis 10 Beaufort und Wellen von 1 bis 2 Metern. Das ist nichts für den Anfang. Geh bei Föhn nie allein hinaus. Einige Ufer sind gesperrt, siehe unten.",
        source: { label: "Windsurfing Urnersee", href: URLS.urnersee },
      },
      {
        name: "Alpnach",
        lake: "Alpnachersee (Vierwaldstättersee)",
        start: "Thermik an sonnigen Tagen",
        text: "An sonnigen, wolkenlosen Tagen kommt laut Surfstation normalerweise zwischen 11 und 16 Uhr eine Brise mit 8 bis 15 Knoten. Beliebt ist der Einstieg bei der Tellikurve, dort ist es oft voll. Die Surfstation empfiehlt, beim Hafen Hauetli zu parkieren. Kommst du gegen den Wind noch nicht zum Start zurück, mach zuerst einen Kurs. Betreut wirst du dort vom Boot aus und per Funk.",
        source: { label: "Surfstation Alpnachersee, Spotinfos", href: URLS.alpnach },
      },
      {
        name: "Murten",
        lake: "Murtensee",
        start: "Einstieg zuerst ohne Foil",
        text: "Die Schule Bise Noire beginnt mit dem Wing auf einem Windsurfbrett oder SUP. Erst wenn du den Wing beherrschst und dich auf dem Wasser orientieren kannst, kommt das Foil dazu. Ohne Wind gibt es Foilen hinter dem Boot. Die Kurse laufen in der warmen Saison, neue Daten kommen laut Schule ab Ende März.",
        source: { label: "Bise Noire Murten", href: URLS.murten },
      },
      {
        name: "Nottwil",
        lake: "Sempachersee",
        start: "Kurs in zwei Schritten",
        text: "Die Schule Caribbean Village teilt den Kurs in zwei Teile, die du einzeln buchen kannst. Zuerst lernst du den Umgang mit dem Wing auf einem Windsurfbrett ohne Foil, dafür reichen 5 Knoten Wind. Du musst schwimmen können und mindestens 16 Jahre alt sein.",
        source: { label: "Caribbean Village Nottwil", href: URLS.nottwil },
      },
      {
        name: "Gunten",
        lake: "Thunersee",
        start: "Basiskurs ohne Foil, kleine Gruppe",
        text: "Die Schule Badhuus du Lac startet mit einem dreistündigen Basiskurs ohne Foil, ab 14 Jahren und mit höchstens 4 Personen. Danach kannst du ins Training oder in den Privatkurs mit Foil. Eine Haftpflicht- und eine Unfallversicherung sind Voraussetzung.",
        source: { label: "Badhuus du Lac Gunten", href: URLS.gunten },
      },
    ],
    chooseHeading: "Welcher Ort passt zu dir?",
    choose: [
      ["Du hast noch nie einen Wing gehalten", "Such dir einen Kurs in deiner Nähe. In Murten, Nottwil und Gunten beginnst du ohne Foil, das macht den Anfang einfacher."],
      ["Du fliegst schon, treibst aber mit dem Wind ab", "Am Urnersee gibt es dafür ein eigenes Training: Ein Boot bringt dich gegen den Wind hinaus, dort startest du deine Session."],
      ["Du fährst selbstständig", "Silvaplana und der Alpnachersee sind für ihre Thermik bekannt. Halte dich an die Einstiege und an die Zonen."],
    ],
    rulesHeading: "Wingfoil-Regeln in der Schweiz",
    rulesIntro:
      "Die Binnenschifffahrtsverordnung des Bundes nennt den Wing nicht. Sie kennt Segelbretter, also Windsurfboards, und Drachensegelbretter zum Kiten. Der Kanton Genf zählt Wingfoils zu den Segelbrettern. Eine Einordnung für die ganze Schweiz habe ich nicht gefunden. Halte dich darum an die Regeln für Segelbretter, dann bist du auf der sicheren Seite. Auf Grenzseen wie dem Bodensee und dem Genfersee gelten zusätzlich eigene Vorschriften.",
    rules: [
      ["Kein Vortritt", "Segelbretter weichen allen anderen Schiffen aus. Kursschiffe haben immer Vortritt."],
      ["Nur bei Tag", "Fahren ist bei Tag und klarer Sicht erlaubt, frühestens ab 8 Uhr und spätestens bis 21 Uhr."],
      ["Schwimmhilfe", "Weiter als 300 Meter vom Ufer und auf Flüssen musst du eine Schwimmhilfe nach der Norm SN EN ISO 12402-5 dabeihaben. Auf dem Bodensee gilt das schon ab dem Ufer. Zieh sie am besten schon an Land an."],
      ["Board anschreiben", "Ein Kennzeichen brauchst du nicht. Name und Adresse müssen aber gut sichtbar auf dem Board stehen."],
      ["Gesperrte Flächen", "Gelbe Bojen markieren gesperrte Flächen, zum Beispiel vor Badeanlagen und Naturschutzgebieten."],
      ["Sturmwarnung", "Blinkt das orange Licht etwa 40 Mal pro Minute, droht starker Wind mit Böen ab 25 Knoten. Bei etwa 90 Mal pro Minute droht Sturm mit Böen über 33 Knoten: sofort raus aus dem Wasser."],
      ["Kein Motor", "Surf- und Segelbretter dürfen in der Schweiz keinen Motor haben, egal ob mit oder ohne Foil."],
    ],
    localHeading: "Urnersee, Zürichsee und Hallwilersee",
    local: [
      ["Urnersee", "Vom 1. Juni bis 30. September sind zwei Ufer für Schiffe und Surfbretter gesperrt: die Liegewiese an der Isleten, südlich der Bachmündung, und das Strandbad Flüelen. Das gilt auch für die ersten 20 Meter im See. Du darfst dort weder starten noch landen, dein Material nicht lagern und dich nicht damit aufhalten. Das ganze Jahr gesperrt sind der Gruonbachstrand in Flüelen, das Harderband neben der Isleten und der See vor dem Reussdelta bis 150 Meter vom Ufer. Erlassen hat das der Regierungsrat des Kantons Uri. Den Wing nennen die Reglemente nicht. Sie verbieten aber Schiffe und Surfbretter, in Teilen der Zone vor dem Reussdelta sogar Schwimmkörper aller Art. Darum gelten die Sperren auch für dein Wingboard. Beachte die Tafeln. Wo die Sperren genau liegen, steht bei den [Windsurf-Spots Schweiz](/windsurfing/spots-schweiz)."],
      ["Zürichsee", "Auf Stadtgebiet ist Windsurfen nördlich der Linie Schiffstation Wollishofen bis Hafen Tiefenbrunnen verboten, ebenso im Umkreis von 150 Metern um Landungsstellen der Kursschiffe. Weiter oben am See sind noch mehr Flächen gesperrt, zum Beispiel der Frauenwinkel und der Umkreis der Inseln Ufenau und Lützelau. Auch diese Sperren stehen bei den Windsurf-Spots. Den Wing nennen weder die Stadt noch die Kantone in ihren Regeln. Fahr zur Sicherheit auch mit dem Wing nicht in diese Zonen, oder frag vorher bei der Wasserschutzpolizei nach."],
      ["Hallwilersee", "Segelschiffe mit Foil sind zugelassen. In der inneren Uferzone, also bis 150 Meter vom Ufer, ist das Foilen verboten. Du fährst dort mit dem Board im Wasser hinaus und hebst erst danach ab. Drei mit Bojen markierte Flächen und die ersten 150 Meter vor öffentlichen Badeanlagen sind für Schwimmkörper jeder Art gesperrt, also auch für dein Wingboard. Wo sie liegen, steht bei den Windsurf-Spots."],
    ],
    sources: [
      { label: "Bund: Binnenschifffahrtsverordnung", href: URLS.bsv },
      { label: "Bund: Bodensee-Schifffahrts-Ordnung", href: URLS.bodensee },
      { label: "Bundesamt für Verkehr: Freizeitschifffahrt", href: URLS.bav },
      { label: "Kanton Genf: Regeln zum Windsurfen, Wingfoilen und Kitesurfen (Französisch)", href: URLS.genf },
      { label: "Stadt Zürich: Wind- und Kitesurfen", href: URLS.zurich },
      { label: "Kantone Zürich, Schwyz, Glarus und St. Gallen: Schifffahrt auf dem Zürichsee und dem Walensee", href: URLS.zurichsee },
      { label: "Kanton Aargau: Verordnung über die Schifffahrt", href: URLS.aargau },
      { label: "Kanton Uri: Sperren an der Isleten und in Flüelen (Reglement 50.2115, mit Plänen)", href: URLS.uri },
      { label: "Kanton Uri: Schutzzone vor dem Reussdelta (Reglement 10.5110, mit Plan)", href: URLS.reussdelta },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      {
        q: "Wo kann man in der Schweiz wingfoilen?",
        a: "Zum Beispiel auf dem Silvaplanersee, dem Urnersee, dem Alpnachersee, dem Murtensee, dem Sempachersee und dem Thunersee. An allen sechs Seen gibt es Kurse. Beachte die gesperrten Zonen und die erlaubten Einstiege.",
        structured: true,
      },
      {
        q: "Ist Wingfoilen in der Schweiz erlaubt?",
        a: "Ein landesweites Verbot steht nicht in der Binnenschifffahrtsverordnung des Bundes. Sie nennt den Wing aber auch nicht ausdrücklich. Einzelne Seen haben eigene Regeln, zum Beispiel der Hallwilersee.",
        structured: true,
      },
      {
        q: "Brauche ich zum Wingfoilen eine Versicherung?",
        a: "In Silvaplana ja: Swiss Kitesurf verlangt eine Haftpflichtversicherung, die Wingfoilen ausdrücklich einschliesst. Für die Kurse in Gunten brauchst du eine Haftpflicht- und eine Unfallversicherung. Frag deine Versicherung, ob Wingfoilen eingeschlossen ist. Eine solche Versicherung ist auf jedem See sinnvoll.",
        structured: true,
      },
      {
        q: "Brauche ich beim Wingfoilen eine Schwimmweste?",
        a: "Für Segelbretter gilt: Weiter als 300 Meter vom Ufer und auf Flüssen ist eine genormte Schwimmhilfe Pflicht, auf dem Bodensee schon ab dem Ufer. Trag sie am besten immer. Auf anderen Grenzseen können eigene Regeln gelten.",
        structured: true,
      },
      {
        q: "Wie viel Wind brauche ich?",
        a: "Für die ersten Übungen mit dem Wing ohne Foil nennt die Schule in Nottwil 5 Knoten. Am Alpnachersee gelten 8 bis 15 Knoten als ideal für alle Foilsportarten.",
        structured: true,
      },
    ],
    moreHeading: "Weiter",
    missing: "Fehlt ein Ort oder stimmt etwas nicht mehr? Schreib mir, dann passe ich die Seite an.",
    updated: "Alle Angaben geprüft am",
  },
  en: {
    title: "Wingfoil Spots in Switzerland: 6 Places",
    description:
      "Where can you wingfoil in Switzerland? Six places from Silvaplana to Murten, who they suit, and which rules apply on Swiss lakes, checked at the source.",
    name: "Wingfoil spots Switzerland",
    heading: "WINGFOIL SPOTS IN SWITZERLAND",
    lead: "Well-known places to wingfoil are Lake Silvaplana with its Maloja wind, Lake Uri and Lake Alpnach. You can also take lessons on Lake Murten, Lake Sempach and Lake Thun.",
    about:
      "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. This is a selection, not a ranking. The details come from the providers themselves. Check the wind before every session and ask locally where you are allowed to launch.",
    tableHeading: "The six places at a glance",
    columns: ["Place", "What defines it"],
    spotsHeading: "What to know about each place",
    spots: [
      {
        name: "Silvaplana",
        lake: "Lake Silvaplana",
        start: "Maloja wind, clear zones, insurance required",
        text: "The Maloja wind, a thermal wind, blows here almost daily in summer according to Windsurfing Silvaplana. You may only launch at the approved entry points, and the zone plan applies to everyone. According to Swiss Kitesurf, independent riders need liability insurance that explicitly covers wingfoiling. Lessons and rental gear are available from Swiss Kitesurf and Windsurfing Silvaplana.",
        source: { label: "Swiss Kitesurf, wingfoil spot info (in German)", href: URLS.silvaplana },
      },
      {
        name: "Flüelen",
        lake: "Lake Uri (Lake Lucerne)",
        start: "Lessons from first try to jibe, strong foehn",
        text: "The Windsurfing Urnersee school teaches in steps: first wing and board, then foiling behind a boat, then both together. You can rent gear. The foehn, a strong, gusty wind that comes over the Alps, makes the lake dangerous: the school mentions 8 to 10 Beaufort and waves of 1 to 2 metres. That is no wind for beginners, and nobody should go out in it alone. Some shores are closed, see below.",
        source: { label: "Windsurfing Urnersee (in German)", href: URLS.urnersee },
      },
      {
        name: "Alpnach",
        lake: "Lake Alpnach (Lake Lucerne)",
        start: "Thermal wind on sunny days",
        text: "On sunny, cloudless days a breeze of 8 to 15 knots normally builds between 11 am and 4 pm, according to the Surfstation. The launch at Tellikurve is popular and often crowded. The Surfstation recommends parking at Hafen Hauetli. If you can't stay upwind yet, take a lesson first. You are coached from a boat and by radio.",
        source: { label: "Surfstation Alpnachersee, spot info (in German)", href: URLS.alpnach },
      },
      {
        name: "Murten",
        lake: "Lake Murten",
        start: "You start without a foil",
        text: "The Bise Noire school begins with the wing on a windsurf board or SUP. The foil comes later, once you can handle the wing and find your way on the water. With no wind you can foil behind a boat. Lessons run in the warm season, and the school publishes new dates from the end of March.",
        source: { label: "Bise Noire Murten (in German and French)", href: URLS.murten },
      },
      {
        name: "Nottwil",
        lake: "Lake Sempach",
        start: "Lessons in two steps",
        text: "The Caribbean Village school splits the course into two parts that you can book separately. First you learn to handle the wing on a windsurf board without a foil, and 5 knots of wind is enough for that. You must be able to swim and be at least 16 years old.",
        source: { label: "Caribbean Village Nottwil (in German)", href: URLS.nottwil },
      },
      {
        name: "Gunten",
        lake: "Lake Thun",
        start: "Basic course without a foil, small group",
        text: "The Badhuus du Lac school starts with a three-hour basic course without a foil, from age 14 and with a maximum of 4 people. After that you can join training sessions or take a private lesson with a foil. Liability and accident insurance are required.",
        source: { label: "Badhuus du Lac Gunten (in German)", href: URLS.gunten },
      },
    ],
    chooseHeading: "Which place suits you?",
    choose: [
      ["You have never held a wing", "Find a course near you. In Murten, Nottwil and Gunten you start without a foil, which makes the first steps easier."],
      ["You can fly but keep losing ground", "Lake Uri has a dedicated training session: a boat takes you upwind, and you start your session there."],
      ["You ride independently", "Silvaplana and Lake Alpnach are known for their thermal wind. Stick to the entry points and the zones."],
    ],
    rulesHeading: "Wingfoil rules in Switzerland",
    rulesIntro:
      "The federal inland navigation ordinance does not mention wings. It covers sailboards, meaning windsurf boards, and kiteboards. The canton of Geneva counts wingfoils as sailboards. I have not found a classification for the whole of Switzerland. So follow the sailboard rules to be on the safe side. Border lakes such as Lake Constance and Lake Geneva have additional regulations of their own.",
    rules: [
      ["No right of way", "Sailboards give way to all other vessels. Scheduled passenger boats always have priority."],
      ["Daytime only", "Riding is allowed in daylight and clear visibility, from 8 am at the earliest to 9 pm at the latest."],
      ["Buoyancy aid", "More than 300 metres from shore and on rivers you must carry a buoyancy aid that meets SN EN ISO 12402-5. On Lake Constance this applies right from the shore. It is best to put it on before you leave the beach."],
      ["Label your board", "You don't need a registration number. But your name and address must be clearly visible on the board."],
      ["Closed areas", "Yellow buoys mark closed areas, for example off bathing areas and nature reserves."],
      ["Storm warning", "If the orange light flashes about 40 times a minute, strong wind with gusts of 25 knots or more may be coming. At about 90 times a minute, expect a storm with gusts above 33 knots: get out of the water immediately."],
      ["No motor", "Surfboards and sailboards may not have a motor in Switzerland, with or without a foil."],
    ],
    localHeading: "Lake Uri, Lake Zurich and Lake Hallwil",
    local: [
      ["Lake Uri", "From 1 June to 30 September two shores are closed to boats and surfboards: the lawn at Isleten, south of the mouth of the stream, and the Flüelen lido. This includes the first 20 metres of the lake. You may not launch or land there, store your gear or stay there with it. Closed all year are Gruonbachstrand in Flüelen, Harderband next to Isleten and the lake off the Reuss delta, up to 150 metres from shore. The cantonal government of Uri issued these rules. They do not mention wings. But they ban boats and surfboards, and in parts of the zone off the Reuss delta they even ban floating craft of any kind. So the closures apply to your wing board too. Follow the signs. The guide to [windsurfing spots in Switzerland](/windsurfing/spots-schweiz) tells you exactly where the closures are."],
      ["Lake Zurich", "Within the city, windsurfing is banned north of the line from the Wollishofen landing stage to Tiefenbrunnen harbour, and within 150 metres of passenger boat landings. Further up the lake more areas are closed, for example Frauenwinkel and the waters around the islands of Ufenau and Lützelau. The windsurfing guide lists these closures too. Neither the city nor the cantons mention wings in their rules. To be on the safe side, stay out of these zones with a wing as well, or ask the water police first."],
      ["Lake Hallwil", "Sailing craft with foils are allowed. Foiling is banned in the inner shore zone, up to 150 metres from shore. You ride out with the board on the water and only take off after that. Three areas marked with buoys and the first 150 metres off public bathing areas are closed to floating craft of any kind, and that includes your wing board. The windsurfing guide tells you where they are."],
    ],
    sources: [
      { label: "Swiss Confederation: inland navigation ordinance (in German)", href: URLS.bsv },
      { label: "Swiss Confederation: Lake Constance navigation ordinance (in German)", href: URLS.bodensee },
      { label: "Federal Office of Transport: leisure boating (in German)", href: URLS.bav },
      { label: "Canton of Geneva: rules for windsurfing, wingfoiling and kitesurfing (in French)", href: URLS.genf },
      { label: "City of Zurich: windsurfing and kitesurfing (in German)", href: URLS.zurich },
      { label: "Cantons of Zurich, Schwyz, Glarus and St. Gallen: navigation on Lake Zurich and Walensee (in German)", href: URLS.zurichsee },
      { label: "Canton of Aargau: navigation ordinance (in German)", href: URLS.aargau },
      { label: "Canton of Uri: closures at Isleten and in Flüelen (regulation 50.2115 with maps, in German)", href: URLS.uri },
      { label: "Canton of Uri: protected zone off the Reuss delta (regulation 10.5110 with map, in German)", href: URLS.reussdelta },
    ],
    faqHeading: "Frequently asked questions",
    faq: [
      {
        q: "Where can you wingfoil in Switzerland?",
        a: "For example on Lake Silvaplana, Lake Uri, Lake Alpnach, Lake Murten, Lake Sempach and Lake Thun. You can take lessons on all six. Respect the closed zones and the permitted entry points.",
        structured: true,
      },
      {
        q: "Is wingfoiling allowed in Switzerland?",
        a: "The federal inland navigation ordinance contains no nationwide ban. But it does not explicitly mention wings either. Some lakes have their own rules, for example Lake Hallwil.",
        structured: true,
      },
      {
        q: "Do I need insurance for wingfoiling?",
        a: "In Silvaplana, yes: Swiss Kitesurf requires liability insurance that explicitly covers wingfoiling. For the courses in Gunten you need liability and accident insurance. Ask your insurer whether your policy covers wingfoiling. Such cover makes sense on any lake.",
        structured: true,
      },
      {
        q: "Do I need a life jacket for wingfoiling?",
        a: "For sailboards, an approved buoyancy aid is mandatory more than 300 metres from shore and on rivers, and on Lake Constance right from the shore. It is best to always wear one. Other border lakes may have their own rules.",
        structured: true,
      },
      {
        q: "How much wind do I need?",
        a: "For first exercises with the wing and no foil, the school in Nottwil mentions 5 knots. On Lake Alpnach, 8 to 15 knots is considered ideal for all foil sports.",
        structured: true,
      },
    ],
    moreHeading: "More",
    missing: "Is a place missing or something out of date? Write to me and I'll update the page.",
    updated: "All details checked on",
  },
};
