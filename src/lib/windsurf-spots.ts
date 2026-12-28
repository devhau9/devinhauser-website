import type { Pair } from "./guide";
import type { Lang } from "./i18n";
import type { SpotsText } from "./pumpfoil-spots";

/**
 * Windsurf-Spots Schweiz (seit 28.12.2026): Texte und Daten für Route, Sitemap
 * und Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLENLAGE, alle am 28.12.2026 gelesen:
 *   Orte und Kurse     Websites der Schulen und des Clubs, siehe URLS. Dazu ihre
 *                      Unterseiten: Urnersee (Camping, Vermietung), Bise Noire
 *                      (Startseite, Events), Nottwil (Materialmiete), Gunten
 *                      (Vermietung), ASVZ (Teilnahmeberechtigung).
 *   Wind               SRF Meteo (Malojawind 2024, Bise 2025), Windsurfing
 *                      Urnersee (Föhn), Interlaken Tourismus (Westwind)
 *   Urnersee           Reglemente des Regierungsrats, Urner Rechtsbuch 50.2115
 *                      (Fassung seit 01.02.2016) und 10.5110 (seit 01.10.2000).
 *                      Beide sind in Kraft. Die Lage der Sperren stammt aus den
 *                      Plänen im Anhang und der Karte von swisstopo.
 *   Zürichsee, Walensee  Vereinbarung der vier Kantone, LS 747.2, Art. 9
 *   Hallwilersee, Klingnauer Stausee  Kanton Aargau, SAR 997.111, § 10, § 10ter
 *                      (Foilen in den ersten 150 m) und § 11
 *   Regeln             Binnenschifffahrtsverordnung (BSV, SR 747.201.1): Art. 16,
 *                      37, 40, 44, 53, 54, 78, 134, 134a, 153.
 *                      Bodensee-Schifffahrts-Ordnung (SR 747.223.1): Art. 0.01,
 *                      12.01, 13.20
 *
 * JEDES FRÜHJAHR PRÜFEN: Kursdaten und Verbote. Beides ändert sich.
 *
 * NICHT BEHAUPTET: Rangliste, eigene Tests der Orte, Partnerschaften, Preise,
 * Kurse von Devin. Orte ohne Quelle einer Schule, eines Clubs oder einer Behörde
 * stehen nicht hier.
 */
export const WINDSURF_SPOTS_PATH = "/windsurfing/spots-schweiz";
export const WINDSURF_SPOTS_PUBLISHED = "2026-12-28";
/** Zugleich das Datum, an dem alle Quellen zuletzt gelesen wurden. */
export const WINDSURF_SPOTS_UPDATED = "2026-12-28";

type WindsurfSpotsText = Omit<SpotsText, "zurichHeading" | "zurich"> & {
  localHeading: string;
  /** Verbote: immer mit Ort, Zeitraum und Behörde. Der letzte Absatz verweist auf die Tafeln. */
  /** Je See ein Paar aus Überschrift und Text, am Schluss ein Satz ohne Überschrift. */
  local: (string | Pair)[];
  sources: { label: string; href: string }[];
};

const URLS = {
  silvaplana: "https://www.windsurfing-silvaplana.ch/",
  urnersee: "https://www.windsurfing-urnersee.ch/windsurfkurse",
  murten: "https://www.bisenoire.ch/school/",
  nottwil: "https://www.caribbean-village.ch/windsurf-schule/surfkurse",
  gunten: "https://www.badhuus-gunten.ch/windsurfen/windsurfkurse/",
  zurich: "https://asvz.ch/sport/45749-windsurfen",
  steckborn: "https://www.wscs.ch/",
  uri: "https://rechtsbuch.ur.ch/app/de/texts_of_law/50.2115",
  reussdelta: "https://rechtsbuch.ur.ch/app/de/texts_of_law/10.5110",
  zurichsee:
    "https://www.zh.ch/de/politik-staat/gesetze-beschluesse/gesetzessammlung/zhlex-ls/erlass-747_2-1979_10_04-1980_06_01-091.html",
  aargau: "https://gesetzessammlungen.ag.ch/app/de/texts_of_law/997.111",
  bsv: "https://www.fedlex.admin.ch/eli/cc/1979/337_337_337/de",
  bodensee: "https://www.fedlex.admin.ch/eli/cc/1976/1338_1338_1338/de",
  maloja:
    "https://www.srf.ch/meteo/meteo-stories/wassersportmekka-engadin-malojawind-der-verlaesslichste-engadiner-kommt-aus-dem-bergell",
  bise: "https://www.srf.ch/meteo/meteo-stories/tagesgang-der-bise-am-windigsten-ist-es-am-nachmittag",
  foehn: "https://www.windsurfing-urnersee.ch/wissen/foehnsturm",
  thunersee: "https://www.interlaken.swiss/erlebnisse/seen-wasserfaelle/wasseraktivitaeten/windsurfen",
  asvz: "https://asvz.ch/59443-teilnahmeberechtigung",
} as const;

export const WINDSURF_SPOTS_TEXT: Record<Lang, WindsurfSpotsText> = {
  de: {
    title: "Windsurf-Spots Schweiz: 7 Orte und Regeln",
    description:
      "Wo kannst du in der Schweiz windsurfen? Sieben Orte von Silvaplana bis Steckborn: für wen sie passen, wo es Kurse gibt und wo Windsurfen verboten ist.",
    name: "Windsurf-Spots Schweiz",
    heading: "WINDSURF-SPOTS IN DER SCHWEIZ",
    lead: "Windsurfen kannst du in der Schweiz zum Beispiel auf dem Silvaplanersee, dem Urnersee, dem Murtensee, dem Sempachersee, dem Thunersee, dem Zürichsee und dem Bodensee. An den ersten fünf Seen gibt es Windsurfschulen für alle, in Zürich Kurse des Hochschulsports. Überall starten darfst du nicht: Am Urnersee sind mehrere Ufer gesperrt, auf dem Zürichsee das untere Seebecken.",
    about:
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Im Sommer trainiere ich am meisten auf dem Silvaplanersee. Diese Übersicht ist eine Auswahl, keine Rangliste und kein Testbericht. Die Angaben zu den Orten stammen vor allem von den Schulen und Clubs selbst, die Verbote aus den Vorschriften von Bund und Kantonen.",
    tableHeading: "Die sieben Orte im Überblick",
    columns: ["Ort", "Das prägt den Ort"],
    spotsHeading: "Was du über jeden Ort wissen musst",
    spots: [
      {
        name: "Silvaplana",
        lake: "Silvaplanersee",
        start: "Malojawind meist ab kurz vor Mittag, zwei Stationen",
        text: "An sonnigen Sommertagen weht hier fast immer der Malojawind, meist ab kurz vor Mittag. Die Schule empfiehlt ihre Station in Silvaplana Fortgeschrittenen und jene in Sils Maria Anfängern. In Sils Maria gibt es kaum Wellen, der Wind weht aber vom Ufer weg. Geh dort am Anfang nur mit der Schule hinaus. Einstiege, Zonen und die gesperrten Seen in der Nähe findest du im [Ratgeber zu Silvaplana](/windsurfing/silvaplana).",
        source: { label: "Windsurfing Silvaplana", href: URLS.silvaplana },
      },
      {
        name: "Flüelen",
        lake: "Urnersee (Vierwaldstättersee)",
        start: "Kurse mit Motorboot, mehrere Ufer gesperrt",
        text: "Bei Windsurfing Urnersee beginnt der Grundkurs am Vormittag. Ihr seid höchstens zu viert, und ein Motorboot begleitet euch. Fortgeschrittene haben am Nachmittag Kurs, weil der Wind dann stärker ist. Mieten kannst du nur, wenn du zuverlässig Höhe hältst, also wieder dort ankommst, wo du gestartet bist. Der Strand beim Camping der Schule ist für den Wassersport reserviert. Andere Ufer in Flüelen und an der Isleten sind gesperrt, einige nur im Sommer, andere das ganze Jahr. Wo genau, steht unten bei den Verboten.",
        source: { label: "Windsurfing Urnersee, Windsurfkurse", href: URLS.urnersee },
      },
      {
        name: "Murten",
        lake: "Murtensee",
        start: "Strand beim Surfshop, Kurse im Sommer",
        text: "Der Surfshop Bise Noire liegt direkt am See und hat einen Strand. Grundkurse gibt es am Wochenende, Intensivkurse an vier Abenden hintereinander und für Kinder ab 10 Jahren eigene Kurse. 2026 liefen sie alle zwischen Mitte Juni und Mitte August. Neue Daten kommen laut Schule ab Ende März. Du musst sicher schwimmen können, und um die Versicherung kümmerst du dich selbst. Im Mai findet hier die Surfclassic statt, ein Anlass mit Windsurf-Regatta und Materialtest.",
        source: { label: "Bise Noire Murten, Windsurfkurse", href: URLS.murten },
      },
      {
        name: "Nottwil",
        lake: "Sempachersee",
        start: "Grundkurs in vier Teilen, Kinder ab 8 Jahren",
        text: "Der Grundkurs bei Caribbean Village hat vier Teile zu je 2,5 Stunden. Board, Segel, Anzug, Schwimmweste und Schuhe sind dabei, und für Rettungen steht ein Motorboot bereit. Am Schluss bekommst du den Schweizer Windsurf-Grundschein. Zum Ausprobieren gibt es Schnupperkurse, für Kinder ab 8 Jahren im Juli und August eigene Kurse. Board und Segel kannst du auch mieten. Zum Saisonstart nennt die Website zwei Daten, Mitte April und den 1. Mai. Frag darum im Frühling nach, bevor du hinfährst.",
        source: { label: "Caribbean Village Nottwil, Surfkurse", href: URLS.nottwil },
      },
      {
        name: "Gunten",
        lake: "Thunersee",
        start: "Kurse am Wochenende, im Sommer Westwind",
        text: "Der Basiskurs bei Badhuus du Lac ist am Wochenende. Er dauert 6 Stunden, mitmachen kannst du ab 10 Jahren. Im Aufbaukurs lernst du wenden und halsen. Du musst schwimmen können und brauchst eine Haftpflicht- und eine Unfallversicherung. Mieten kannst du nur Anfängermaterial und nur an Kurstagen, nach Absprache und mit Grundschein. Interlaken Tourismus beschreibt einen schönen Julitag so: Kurz nach Mittag kündigt sich in Thun der Westwind an, gegen Abend lässt er nach.",
        source: { label: "Badhuus du Lac Gunten, Windsurfkurse", href: URLS.gunten },
      },
      {
        name: "Zürich-Wollishofen",
        lake: "Zürichsee",
        start: "Kurse des Hochschulsports, Seebecken gesperrt",
        text: "In der Badi Wollishofen unterrichtet der ASVZ, der Zürcher Hochschulsport. Er nennt seine Windsurfschule die einzige am Zürichsee. Öffentlich ist sie nicht: Mitmachen darfst du, wenn du an einer Hochschule studierst oder studiert hast oder an einer Zürcher Hochschule arbeitest. Der Kurs für Einsteiger dauert 10 Stunden. Wer den Grundkurs schon hat, kann am Mittwochabend ins geleitete Training. Du musst 200 Meter im tiefen See schwimmen können. Der Wind ist hier laut ASVZ selten so stark, dass er Anfänger überfordert. Im unteren Seebecken ist Windsurfen verboten. Die Grenze findest du bei den Verboten.",
        source: { label: "ASVZ, Windsurfen", href: URLS.zurich },
      },
      {
        name: "Steckborn",
        lake: "Untersee (Bodensee)",
        start: "Öffentlicher Surfplatz, am besten bei Westwind",
        text: "Der Surfplatz im Feldbachareal ist öffentlich. Du baust auf dem Rasen auf und startest vom Kiesstrand. Das WC ist vom Frühling bis in den Herbst offen. Der Windsurfing-Club Steckborn nennt den Platz den wohl einfachsten und sichersten Zugang für Windsurfer am Untersee. Am besten läuft es bei Westwind. Bei Bise musst du zuerst durch etwa 100 Meter Windschatten. Achte auf die Park- und Fahrverbote. Parkieren kannst du im Feldbachareal und beim Strandbad, ab 18 Uhr und am Wochenende auch bei der Firma Bernina.",
        source: { label: "Windsurfing-Club Steckborn", href: URLS.steckborn },
      },
    ],
    chooseHeading: "Welcher Ort passt zu dir und zum Wind?",
    choose: [
      ["Du fängst gerade an", "Nimm eine Schule in deiner Nähe. Kurse für alle gibt es in Sils Maria, Flüelen, Murten, Nottwil und Gunten. Die ersten Schritte zeigt dir die Anleitung [Windsurfen lernen](/windsurfing)."],
      ["Du fährst sicher und willst gleiten", "Dann passen Silvaplana mit dem Malojawind und Steckborn bei Westwind. Welches Segel du bei welchem Wind brauchst, zeigt die [Tabelle zur Segelgrösse](/windsurfing/sail-size)."],
      ["Du hast viel Erfahrung und wartest auf Föhn", "Der Föhn ist ein starker, böiger Wind, der über die Alpen kommt. Am Urnersee weht er aus Süden bis Südosten. Die Schule in Flüelen nennt April, Mai, Oktober und November als beste Monate. Sie schreibt von 8 bis 10 Beaufort und Wellen von 1 bis 2 Metern. Am stärksten sind die Böen an der Isleten. Bei Seedorf und Bolzbach sind die Wellen kleiner, und der Wind ist etwas schwächer. Beim Strandbad Seedorf beginnt aber die Schutzzone vor dem Reussdelta. Geh nie allein hinaus. Ab 8 Beaufort ist es laut Schule auch für die Retter gefährlich, und bis sie da sind, dauert es einige Minuten. Blinkt die Sturmwarnung etwa 90 Mal pro Minute, bleib an Land."],
      ["Die Prognose sagt Bise", "Die Bise ist ein kalter Nordostwind. Im Mittelland weht sie laut SRF Meteo am Nachmittag am stärksten. Die Böen können 2- bis 2,5-mal so stark werden wie der angegebene Mittelwind. Nimm darum im Zweifel das kleinere Segel."],
    ],
    rulesHeading: "Windsurf-Regeln auf Schweizer Seen",
    rulesIntro:
      "Diese Regeln stehen in der Binnenschifffahrtsverordnung des Bundes. Ein Windsurfboard heisst dort Segelbrett. Auf dem Bodensee gilt eine eigene Ordnung, und einzelne Kantone und Gemeinden haben weitere Vorschriften.",
    rules: [
      ["Vortritt", "Du weichst allen anderen Schiffen aus. Kursschiffe haben immer Vortritt."],
      ["Zeit", "Fahren darfst du nur bei Tag und klarer Sicht, frühestens ab 8 Uhr und spätestens bis 21 Uhr."],
      ["Schwimmhilfe", "Weiter als 300 Meter vom Ufer und auf Flüssen musst du eine Schwimmhilfe nach der Norm SN EN ISO 12402-5 dabeihaben. Auf dem Bodensee, auch auf dem Untersee, gilt das schon ab dem Ufer. Zieh sie am besten immer an."],
      ["Name aufs Board", "Dein Name und deine Adresse müssen gut sichtbar darauf stehen. Ein Kennzeichen brauchst du nicht."],
      ["Gelbe Bojen", "Runde gelbe Bojen markieren gesperrte Flächen. Manchmal zeigt eine Tafel, für welche Schiffe das gilt."],
      ["Schilf und Seerosen", "Fahr nie hinein und halte in der Regel mindestens 25 Meter Abstand."],
      ["Sturmwarnung", "Blinkt das orange Licht etwa 40 Mal pro Minute, drohen Böen von 25 bis 33 Knoten. Etwa 90 Mal pro Minute heisst Sturm mit Böen über 33 Knoten. Geh dann sofort an Land, als Anfänger schon beim langsamen Blinken."],
    ],
    localHeading: "Wo Windsurfen verboten ist",
    local: [
      ["Urnersee, 1. Juni bis 30. September", "Gesperrt sind die Liegewiese an der Isleten, südlich der Bachmündung, und das Strandbad Flüelen an der Seestrasse. Du darfst dort weder starten noch landen, dein Board nicht lagern und dich nicht damit aufhalten. Das gilt auch für die ersten 20 Meter im See. Erlassen hat das Verbot der Regierungsrat des Kantons Uri."],
      ["Urnersee, das ganze Jahr", "Am Gruonbachstrand in Flüelen darfst du weder starten noch landen noch dich mit dem Board aufhalten. Der Strand beginnt keine 200 Meter nördlich der Surfschule, gleich nach der Mündung des Gruonbachs. Beim Harderband, am nordwestlichen Rand der Isleten, darfst du wegen Steinschlag weder schwimmen noch dich mit dem Board aufhalten. Vor dem Reussdelta ist der See zwischen dem Strandbad Seedorf und dem 300-m-Scheibenstand Flüelen für Surfbretter gesperrt, bis 150 Meter vom Ufer. Tafeln, Pfähle und Bojen zeigen diese Schutzzone an. Auch diese Verbote stammen vom Regierungsrat des Kantons Uri."],
      ["Zürichsee, das ganze Jahr", "In der Stadt Zürich ist das untere Seebecken gesperrt, also alles nördlich der Linie von der Schiffstation Wollishofen zum Hafen Tiefenbrunnen. Weiter oben am See sind auch das Naturschutzgebiet Frauenwinkel bei Pfäffikon SZ und der Umkreis von 300 Metern um die Inseln Ufenau und Lützelau gesperrt. Dazu kommen die Hafenbecken von Rapperswil, die Durchlässe im Seedamm zwischen Hurden und Rapperswil und der Schifffahrtskanal von Hurden. Auf dem ganzen See hältst du 150 Meter Abstand zu den Landungsstellen der Kursschiffe und bleibst weg von öffentlichen Badeanlagen und Hafeneinfahrten. Vereinbart haben das die Kantone Zürich, Schwyz, Glarus und St. Gallen."],
      ["Walensee, das ganze Jahr", "Gesperrt sind die Bucht von Weesen bis zur Linie von der Mündung des Flibachs zum Bootshafen Gäsi und das Hafenbecken von Walenstadt. Auf dem ganzen See hältst du 150 Meter Abstand zu den Landungsstellen der Kursschiffe und bleibst weg von öffentlichen Badeanlagen und Hafeneinfahrten. Auch das haben die Kantone Zürich, Schwyz, Glarus und St. Gallen vereinbart."],
      ["Hallwilersee, das ganze Jahr", "Gesperrt sind die mit Bojen markierten Flächen vor dem Boniswiler Ried, beim Ägelmoos und beim Erlenhölzli, dazu die ersten 150 Meter vor öffentlichen Badeanlagen. In Badeanlagen, Naturschutz-, Schilf- und Seerosengebieten darfst du mit dem Board weder starten noch landen. Legt ein Fahrgastschiff an oder ab, hältst du 150 Meter Abstand zur Landungsstelle. Mit Foil gilt zusätzlich: In den ersten 150 Metern vom Ufer darfst du nicht abheben. Das alles steht in der Schifffahrtsverordnung des Kantons Aargau."],
      ["Klingnauer Stausee, das ganze Jahr", "Hier ist Windsurfen ganz verboten. Auch das steht in der Schifffahrtsverordnung des Kantons Aargau."],
      "Diese Liste ist nicht vollständig. Es gelten immer die Tafeln und Bojen vor Ort. Frag an einem neuen See zuerst die Schule, den Club oder die Seepolizei.",
    ],
    sources: [
      { label: "Kanton Uri: Sperren an der Isleten und in Flüelen (Reglement 50.2115, mit Plänen)", href: URLS.uri },
      { label: "Kanton Uri: Schutzzone vor dem Reussdelta (Reglement 10.5110, mit Plan)", href: URLS.reussdelta },
      { label: "Kantone Zürich, Schwyz, Glarus und St. Gallen: Schifffahrt auf dem Zürichsee und dem Walensee", href: URLS.zurichsee },
      { label: "Kanton Aargau: Verordnung über die Schifffahrt", href: URLS.aargau },
      { label: "Bund: Binnenschifffahrtsverordnung", href: URLS.bsv },
      { label: "Bund: Bodensee-Schifffahrts-Ordnung", href: URLS.bodensee },
      { label: "SRF Meteo: Malojawind im Engadin", href: URLS.maloja },
      { label: "SRF Meteo: Bise am Nachmittag am stärksten", href: URLS.bise },
      { label: "Windsurfing Urnersee: Föhnsturm auf dem Urnersee", href: URLS.foehn },
      { label: "Interlaken Tourismus: Windsurfen auf dem Thunersee", href: URLS.thunersee },
      { label: "ASVZ: Wer teilnehmen darf", href: URLS.asvz },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      {
        q: "Wo kann man in der Schweiz windsurfen?",
        a: "Auf vielen Seen. Für geübte Windsurfer passt der Silvaplanersee mit dem Malojawind, bei Westwind auch der Untersee bei Steckborn. Für den Anfang nimmst du besser eine Schule, zum Beispiel am Murtensee, am Sempachersee oder am Thunersee. Überall starten darfst du nicht: Achte auf Tafeln und gelbe Bojen und frag vor Ort nach.",
        structured: true,
      },
      {
        q: "Welche Windsurfschulen gibt es in der Schweiz?",
        a: "Kurse für alle gibt es zum Beispiel in Sils Maria, Flüelen, Murten, Nottwil und Gunten. In Zürich unterrichtet der ASVZ, aber nur Studierende und Ehemalige von Hochschulen sowie Angestellte der Zürcher Hochschulen. Die Kurse laufen in der warmen Jahreszeit. Schau die Daten vorher auf der Website der Schule nach.",
        structured: true,
      },
      {
        q: "Wo ist Windsurfen in der Schweiz verboten?",
        a: "Mehrere Seen haben gesperrte Zonen. Am Urnersee sind die Liegewiese an der Isleten und das Strandbad Flüelen vom 1. Juni bis 30. September gesperrt. Das ganze Jahr gesperrt sind dort der Gruonbachstrand, das Harderband neben der Isleten und der See vor dem Reussdelta bis 150 Meter vom Ufer. Auf dem Zürichsee ist zum Beispiel das untere Seebecken gesperrt, auf dem Walensee die Bucht von Weesen. Auch auf dem Hallwilersee gibt es gesperrte Flächen. Auf dem Klingnauer Stausee darfst du gar nicht windsurfen. Es gelten immer die Tafeln und Bojen vor Ort.",
        structured: true,
      },
      {
        q: "Darf ich an der Isleten windsurfen?",
        a: "Vom 1. Juni bis 30. September nicht von der Liegewiese südlich der Bachmündung aus. Sie ist dann gesperrt, samt den ersten 20 Metern im See. Im Rest des Jahres gilt diese Sperre nicht. Das Harderband am nordwestlichen Rand ist immer gesperrt. Beachte die Tafeln vor Ort.",
        structured: true,
      },
      {
        q: "Brauche ich in der Schweiz einen Schein zum Windsurfen?",
        a: "Nein. Einen Führerausweis brauchst du erst bei mehr als 15 Quadratmetern Segelfläche, auf dem Bodensee bei mehr als 12. Für die Miete kann eine Schule aber den Grundschein verlangen, zum Beispiel in Gunten.",
        structured: true,
      },
      {
        q: "Brauche ich zum Windsurfen eine Versicherung?",
        a: "Der Bund schreibt für privates Windsurfen keine vor. Einzelne Schulen verlangen aber eine Haftpflicht- und eine Unfallversicherung, zum Beispiel in Gunten. Frag deine Haftpflichtversicherung, ob Windsurfen eingeschlossen ist.",
        structured: true,
      },
    ],
    moreHeading: "Weiter",
    missing: "Fehlt ein Ort oder stimmt etwas nicht mehr? Schreib mir, dann passe ich die Seite an.",
    updated: "Alle Angaben geprüft am",
  },
  en: {
    title: "Windsurfing Spots in Switzerland: 7 Places",
    description:
      "Where can you windsurf in Switzerland? Seven places from Silvaplana to Steckborn: who they suit, where to take lessons and where windsurfing is banned.",
    name: "Windsurfing spots Switzerland",
    heading: "WINDSURFING SPOTS IN SWITZERLAND",
    lead: "In Switzerland you can windsurf on Lake Silvaplana, Lake Uri, Lake Murten, Lake Sempach, Lake Thun, Lake Zurich and Lake Constance, for example. The first five have windsurfing schools for everyone, and in Zurich there are university sport courses. You can't launch everywhere: several shores of Lake Uri are closed, and so is the lower basin of Lake Zurich.",
    about:
      "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. In summer I train mostly on Lake Silvaplana. This is a selection, not a ranking and not a test. The details about the places come mainly from the schools and clubs themselves, the bans from federal and cantonal regulations.",
    tableHeading: "The seven places at a glance",
    columns: ["Place", "What defines it"],
    spotsHeading: "What to know about each place",
    spots: [
      {
        name: "Silvaplana",
        lake: "Lake Silvaplana",
        start: "Maloja wind usually from just before noon, two school locations",
        text: "On sunny summer days the Maloja wind almost always blows here, usually from just before noon. The school recommends its station in Silvaplana for advanced riders and the one in Sils Maria for beginners. The water in Sils Maria is flat, but the wind blows away from the shore. As a beginner, only go out there with the school. You will find the launch spots, the zones and the closed lakes nearby in the [guide to Silvaplana](/windsurfing/silvaplana).",
        source: { label: "Windsurfing Silvaplana (in German)", href: URLS.silvaplana },
      },
      {
        name: "Flüelen",
        lake: "Lake Uri (Lake Lucerne)",
        start: "Lessons with a motor boat, several shores closed",
        text: "At Windsurfing Urnersee the basic course starts in the morning. Groups have four people at most, and a motor boat goes with you. Advanced windsurfers have their lesson in the afternoon, because the wind is stronger then. You can only rent equipment if you reliably stay upwind, meaning you get back to where you started. The beach at the school's campsite is reserved for water sports. Other shores in Flüelen and at Isleten are closed, some only in summer, others all year. The section on bans below tells you exactly where.",
        source: { label: "Windsurfing Urnersee, windsurfing courses (in German)", href: URLS.urnersee },
      },
      {
        name: "Murten",
        lake: "Lake Murten",
        start: "Beach at the surf shop, lessons in summer",
        text: "The surf shop Bise Noire is right on the lake and has a beach. There are basic courses at weekends, intensive courses on four evenings in a row and separate courses for children from age 10. In 2026 they all took place between mid-June and mid-August. The school publishes new dates from the end of March. You must be able to swim confidently, and you arrange your own insurance. In May the Surfclassic takes place here, an event with a windsurfing regatta and equipment tests.",
        source: { label: "Bise Noire Murten, windsurfing courses (in German and French)", href: URLS.murten },
      },
      {
        name: "Nottwil",
        lake: "Lake Sempach",
        start: "Basic course in four parts, children from age 8",
        text: "The basic course at Caribbean Village has four parts of 2.5 hours each. Board, sail, wetsuit, life jacket and shoes are included, and a motor boat is ready for rescues. At the end you get the Swiss basic windsurfing certificate. There are taster courses if you just want to try it, and children from age 8 have their own courses in July and August. You can also rent a board and sail. The website gives two dates for the start of the season, mid-April and 1 May. So ask in spring before you travel.",
        source: { label: "Caribbean Village Nottwil, windsurfing courses (in German)", href: URLS.nottwil },
      },
      {
        name: "Gunten",
        lake: "Lake Thun",
        start: "Weekend courses, west wind in summer",
        text: "The basic course at Badhuus du Lac is at the weekend. It takes 6 hours, and you can join from age 10. In the follow-up course you learn to tack and jibe. You must be able to swim, and you need liability and accident insurance. You can only rent beginner equipment, and only on course days, by arrangement and with a basic windsurfing certificate. Interlaken Tourism describes a fine day in July like this: shortly after noon the first signs of the west wind appear in Thun, and towards evening it eases.",
        source: { label: "Badhuus du Lac Gunten, windsurfing courses (in German)", href: URLS.gunten },
      },
      {
        name: "Zürich-Wollishofen",
        lake: "Lake Zurich",
        start: "University sport courses, lake basin closed",
        text: "At the Wollishofen lido, lessons are run by ASVZ, the Zurich university sports association. It calls its windsurfing school the only one on Lake Zurich. It is not open to the public: you can take part if you study or have studied at a university, or if you work at one of the Zurich universities. The course for beginners takes 10 hours. If you have already done a basic course, you can join the guided training session on Wednesday evenings. You must be able to swim 200 metres in deep water. According to ASVZ, the wind here is rarely too strong for beginners. Windsurfing is banned in the lower lake basin. The section on bans gives the boundary.",
        source: { label: "ASVZ, windsurfing (in German)", href: URLS.zurich },
      },
      {
        name: "Steckborn",
        lake: "Untersee (Lake Constance)",
        start: "Public launch spot, best in west wind",
        text: "The launch spot at the Feldbach site is open to the public. You rig on the grass and start from the gravel beach. The toilet is open from spring to autumn. The Steckborn windsurfing club says this is probably the easiest and safest place for windsurfers to launch on the Untersee. It works best in a west wind. When the Bise, a cold north-east wind, is blowing, you first have to get through about 100 metres of wind shadow. Parking and driving are restricted there, so follow the signs. You can park at the Feldbach site and at the lido. From 6 pm and at weekends you can also park at the Bernina company.",
        source: { label: "Windsurfing-Club Steckborn (in German)", href: URLS.steckborn },
      },
    ],
    chooseHeading: "Which place suits you and the wind?",
    choose: [
      ["You are just starting", "Pick a school near you. Sils Maria, Flüelen, Murten, Nottwil and Gunten have courses for everyone. The guide [How to windsurf](/windsurfing) shows you the first steps."],
      ["You sail confidently and want to plane", "Silvaplana with its Maloja wind suits you, and so does Steckborn in a west wind. The [sail size chart](/windsurfing/sail-size) shows which sail you need in which wind."],
      ["You are very experienced and waiting for foehn", "The foehn is a strong, gusty wind that comes over the Alps. On Lake Uri it blows from the south to south-east. The school in Flüelen names April, May, October and November as the best months. It mentions 8 to 10 Beaufort and waves of 1 to 2 metres. The gusts are strongest at Isleten. At Seedorf and Bolzbach the waves are smaller and the wind is a little weaker. But the protected zone off the Reuss delta begins at the Seedorf lido. Never go out alone. From 8 Beaufort it is dangerous for the rescuers too, the school says, and it takes them several minutes to reach you. If the storm warning flashes about 90 times a minute, stay ashore."],
      ["The forecast says Bise", "The Bise is a cold north-east wind. On the Swiss Plateau, the lower land between the Jura and the Alps, it blows hardest in the afternoon, according to SRF Meteo. Gusts can reach 2 to 2.5 times the average wind in the forecast. So take the smaller sail if in doubt."],
    ],
    rulesHeading: "Windsurfing rules on Swiss lakes",
    rulesIntro:
      "These rules are in the federal inland navigation ordinance, which calls a windsurf board a sailboard. Lake Constance has its own ordinance, and some cantons and municipalities have further rules.",
    rules: [
      ["Right of way", "You give way to all other vessels. Scheduled passenger boats always have priority."],
      ["Time", "You may only sail in daylight and clear visibility, from 8 am at the earliest to 9 pm at the latest."],
      ["Buoyancy aid", "More than 300 metres from shore and on rivers you must carry a buoyancy aid that meets SN EN ISO 12402-5. On Lake Constance, including the Untersee, this applies right from the shore. It's best to wear it all the time."],
      ["Name on the board", "Your name and address must be clearly visible on it. You don't need a registration number."],
      ["Yellow buoys", "Round yellow buoys mark closed areas. Sometimes a sign shows which vessels the closure applies to."],
      ["Reeds and water lilies", "Never sail into them, and as a rule keep at least 25 metres away."],
      ["Storm warning", "If the orange light flashes about 40 times a minute, gusts of 25 to 33 knots are possible. About 90 times a minute means a storm with gusts over 33 knots. Then get ashore immediately, and as a beginner do so as soon as the slow flashing starts."],
    ],
    localHeading: "Where windsurfing is banned",
    local: [
      ["Lake Uri, 1 June to 30 September", "The lawn at Isleten, south of the mouth of the stream, and the Flüelen lido on Seestrasse are closed. You may not launch or land there, store your board or stay there with it. This includes the first 20 metres of the lake. The ban was issued by the cantonal government of Uri."],
      ["Lake Uri, all year", "At Gruonbachstrand in Flüelen you may not launch, land or stay with your board. This beach begins less than 200 metres north of the windsurfing school, just past the mouth of the Gruonbach stream. At Harderband, on the north-western edge of Isleten, you may neither stay with your board nor swim, because of falling rocks. Off the Reuss delta the lake is closed to surfboards up to 150 metres from shore. The zone runs from the Seedorf lido to the targets of the 300-metre rifle range in Flüelen. Signs, posts and buoys mark this protected zone. These bans were also issued by the cantonal government of Uri."],
      ["Lake Zurich, all year", "In the city of Zurich the lower lake basin is closed, meaning everything north of the line from the Wollishofen landing stage to Tiefenbrunnen harbour. Further up the lake the Frauenwinkel nature reserve near Pfäffikon (canton of Schwyz) and the area within 300 metres of the islands of Ufenau and Lützelau are closed too. So are the harbour basins of Rapperswil, the openings in the causeway between Hurden and Rapperswil and the Hurden shipping canal. On the whole lake you must keep 150 metres away from the landing stages of the passenger boats and stay clear of public bathing areas and harbour entrances. The cantons of Zurich, Schwyz, Glarus and St. Gallen agreed on this."],
      ["Walensee, all year", "The bay of Weesen is closed up to the line from the mouth of the Flibach stream to the Gäsi boat harbour. The harbour basin of Walenstadt is closed too. On the whole lake you must keep 150 metres away from the landing stages of the passenger boats and stay clear of public bathing areas and harbour entrances. The cantons of Zurich, Schwyz, Glarus and St. Gallen agreed on this too."],
      ["Lake Hallwil, all year", "The areas marked with buoys off Boniswiler Ried, at Ägelmoos and at Erlenhölzli are closed, and so are the first 150 metres off public bathing areas. You may not launch or land your board in bathing areas, nature reserves, reeds or water lilies. When a passenger boat docks or departs, keep 150 metres away from the landing stage. With a foil there is one more rule: you may not fly within 150 metres of the shore. All of this is in the navigation ordinance of the canton of Aargau."],
      ["Klingnau reservoir, all year", "Windsurfing is banned here completely. This too is in the navigation ordinance of the canton of Aargau."],
      "This list is not complete. The signs and buoys on site always apply. At a new lake, ask the school, the club or the lake police first.",
    ],
    sources: [
      { label: "Canton of Uri: closures at Isleten and in Flüelen (regulation 50.2115 with maps, in German)", href: URLS.uri },
      { label: "Canton of Uri: protected zone off the Reuss delta (regulation 10.5110 with map, in German)", href: URLS.reussdelta },
      { label: "Cantons of Zurich, Schwyz, Glarus and St. Gallen: navigation on Lake Zurich and Walensee (in German)", href: URLS.zurichsee },
      { label: "Canton of Aargau: navigation ordinance (in German)", href: URLS.aargau },
      { label: "Swiss Confederation: inland navigation ordinance (in German)", href: URLS.bsv },
      { label: "Swiss Confederation: Lake Constance navigation ordinance (in German)", href: URLS.bodensee },
      { label: "SRF Meteo: the Maloja wind in the Engadin (in German)", href: URLS.maloja },
      { label: "SRF Meteo: the Bise blows hardest in the afternoon (in German)", href: URLS.bise },
      { label: "Windsurfing Urnersee: foehn storms on Lake Uri (in German)", href: URLS.foehn },
      { label: "Interlaken Tourism: windsurfing on Lake Thun (in German)", href: URLS.thunersee },
      { label: "ASVZ: who can take part (in German)", href: URLS.asvz },
    ],
    faqHeading: "Frequently asked questions",
    faq: [
      {
        q: "Where can you windsurf in Switzerland?",
        a: "On many lakes. Lake Silvaplana with its Maloja wind suits confident windsurfers, and so does the Untersee at Steckborn in a west wind. To start with, pick a school instead, for example on Lake Murten, Lake Sempach or Lake Thun. You can't launch everywhere, so look for signs and yellow buoys and ask locally.",
        structured: true,
      },
      {
        q: "Which windsurfing schools are there in Switzerland?",
        a: "There are courses for everyone in Sils Maria, Flüelen, Murten, Nottwil and Gunten, for example. In Zurich ASVZ runs courses, but only for university students and graduates, and for staff of the Zurich universities. The courses take place in the warm season. Check the dates on the school's website first.",
        structured: true,
      },
      {
        q: "Where is windsurfing banned in Switzerland?",
        a: "Several lakes have closed zones. On Lake Uri the lawn at Isleten and the Flüelen lido are closed from 1 June to 30 September. Gruonbachstrand, Harderband next to Isleten and the lake off the Reuss delta, up to 150 metres from shore, are closed all year. On Lake Zurich the lower lake basin is closed, for example, and on Walensee the bay of Weesen. Lake Hallwil has closed areas too. On the Klingnau reservoir you may not windsurf at all. The signs and buoys on site always apply.",
        structured: true,
      },
      {
        q: "Can I windsurf at Isleten?",
        a: "Not from the lawn south of the mouth of the stream between 1 June and 30 September. It is closed then, including the first 20 metres of the lake. For the rest of the year this closure does not apply. Harderband on the north-western edge is always closed. Follow the signs on site.",
        structured: true,
      },
      {
        q: "Do I need a licence to windsurf in Switzerland?",
        a: "No. You only need a boating licence for a sail area of more than 15 square metres, or more than 12 on Lake Constance. But a school may ask for a basic windsurfing certificate before it rents to you, for example in Gunten.",
        structured: true,
      },
      {
        q: "Do I need insurance for windsurfing?",
        a: "Federal law does not require any for private windsurfing. But some schools ask for liability and accident insurance, for example in Gunten. Ask your liability insurer whether windsurfing is included.",
        structured: true,
      },
    ],
    moreHeading: "More",
    missing: "Is a place missing or something out of date? Write to me and I'll update the page.",
    updated: "All details checked on",
  },
};
