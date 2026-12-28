import type { Lang } from "./i18n";

/**
 * Eigene YouTube-Videos, die auf dieser Website eingebettet sind.
 *
 * Titel, Dauer und Datum stehen exakt so, wie YouTube sie öffentlich ausgibt.
 * Ändert Devin einen Titel auf YouTube, hier nachziehen.
 *
 * Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 */
export type SiteVideo = {
  id: string;
  title: string;
  /** Anzeige wie «5:15». */
  duration: string;
  isoDuration: string;
  uploadDate: string;
  /** `unoptimized`: Datei direkt ausliefern, ohne Vercel-Bildumrechnung (Kontingent). */
  poster: { src: string; width: number; height: number; unoptimized?: boolean };
  description: Record<Lang, string>;
};

// BELEGT (geprüft 12.11.2026, ca. 23:40 Zürich):
// - oEmbed (youtube.com/oembed, url=youtu.be/BU6nU6cB2lo): öffentlich auf dem
//   Kanal @devin.hauser, Titel exakt «How Does a Windsurf Foil Board Fly Above
//   Water?».
// - Videoseite: isPrivate false, isUnlisted false; uploadDate/datePublished
//   2026-11-12T14:34:07-08:00 (= 12.11.2026, 23:34 Zürich).
// - Dauer: approxDurationMs 315 320 (5:15,32), lengthSeconds 315; der Player
//   zeigt 5:15. Die Metaangabe der Seite rundet auf PT5M16S — hier bewusst
//   PT5M15S wie die tatsächliche Länge und der Master (5:15,32).
//
// Vorschaubild: Thumbnail A v03 aus dem eigenen Projekt «07-How-a-Foil-Flies»
// (T7, PB_How_a_Foil_Flies_THUMB_A_v03_4K.jpg), auf 1600×900 verkleinert, ohne
// Metadaten — kein Abruf von YouTube-Servern. Das Bild stammt aus den eigenen
// Aufnahmen. Öffentliche Verwendung von Devin am 12.11.2026, 23:45, im Chat
// ausdrücklich bestätigt («ja darf verwendet werden»).
export const VIDEO_FOIL_FLIES: SiteVideo = {
  id: "BU6nU6cB2lo",
  title: "How Does a Windsurf Foil Board Fly Above Water?",
  duration: "5:15",
  isoDuration: "PT5M15S",
  uploadDate: "2026-11-12T14:34:07-08:00",
  poster: { src: "/images/video/how-a-foil-flies-2026.jpg", width: 1600, height: 900 },
  description: {
    de: "Erklärvideo von Devin Hauser: wie ein Windsurf-Foilboard über dem Wasser fliegt.",
    en: "Explainer by Devin Hauser: how a windsurf foil board flies above the water.",
  },
};

// BELEGT (Videoseite, geprüft 23.12.2026): öffentlich, nicht «unlisted»,
// lengthSeconds 187, uploadDate 2026-12-13T09:43:32-08:00.
// Vorschaubild: selbst gezeichnete Grafik, bewusst NICHT das YouTube-Thumbnail
// (zeigt Personen; Freigabe für die Website nicht belegt).
export const VIDEO_PUMPFOIL_STEPS: SiteVideo = {
  id: "ZtCKBrGfHEg",
  title: "How to Learn Pump Foiling in 5 Easy Steps",
  duration: "3:07",
  isoDuration: "PT3M7S",
  uploadDate: "2026-12-13T09:43:32-08:00",
  poster: { src: "/images/video/pumpfoil-5-steps-2026.jpg", width: 1600, height: 900 },
  description: {
    de: "Pumpfoil lernen in fünf Schritten: Bauchstart, Start auf den Füssen, Gleiten, erste Pumps und alles zusammen. Von Devin Hauser.",
    en: "Learn pump foiling in five steps: belly start, starting on your feet, gliding, the first pumps and putting it together. By Devin Hauser.",
  },
};

// BELEGT: Titel per oEmbed geprüft 25.12.2026; öffentlich, 16:06. Videoseite,
// geprüft 28.12.2026: uploadDate 2026-10-18T12:31:15-07:00, lengthSeconds 966.
// Vorschaubild: Einzelbild aus dem eigenen Video, kein Abruf von YouTube-Servern.
export const VIDEO_PARAWING: SiteVideo = {
  id: "qtws3inEID0",
  title: "Parawing on Lake Uri, Switzerland – Raw & Uncut POV",
  duration: "16:06",
  isoDuration: "PT16M6S",
  uploadDate: "2026-10-18T12:31:15-07:00",
  poster: { src: "/images/video/parawing-urnersee-2026.jpg", width: 1600, height: 900, unoptimized: true },
  description: {
    de: "Parawing-Session auf dem Urnersee aus der Sicht von Devin Hauser, ungeschnitten.",
    en: "A parawing session on Lake Uri from Devin Hauser's point of view, uncut.",
  },
};

/* ────────────────────────────────────────────────────────────────────────────
   VIDEOSEITEN /videos/<slug>
   ────────────────────────────────────────────────────────────────────────────
   Eine Seite pro Lehrvideo. Die Texte fassen zusammen, was Devin im Video sagt
   (Transkripte und Kapitel gelesen am 23.12.2026) — nichts dazuerfinden, keine
   Winkel, Windstärken oder Tempi ergänzen. Zeitangaben sind die Kapitel des
   Videos. Vorschaubilder: selbst gezeichnete Grafiken; die YouTube-Thumbnails
   zeigen Aufnahmen Dritter und liegen deshalb nicht hier.
   Ausnahme X-15, Material: Das Video verkürzt («same range of wings»). Der Text
   folgt darum den Klassenregeln (World Sailing, Änderungen ab 1.1.2026, gelesen am
   28.12.2026): Board, erlaubte Frontflügel und Wing-Grössen je Kategorie.
   ────────────────────────────────────────────────────────────────────────── */

/** Letzte inhaltliche Änderung der Videoseiten. */
export const VIDEOS_UPDATED = "2026-12-28";

export type VideoStep = { at: string; title: string; text: string };

export type VideoText = {
  /** Seitentitel ohne « | Devin Hauser». */
  title: string;
  /** Meta-Beschreibung, 110–160 Zeichen. */
  meta: string;
  heading: string;
  /** Kurze Antwort auf die Frage hinter dem Titel. */
  answer: string;
  stepsHeading: string;
  steps: VideoStep[];
  extra?: { heading: string; items: string[] };
  faq: { q: string; a: string }[];
};

export type VideoPage = {
  slug: string;
  /** Passende Lernseite zum Weiterlesen. */
  guide: "/windfoil" | "/wingfoil" | "/pumpfoil";
  video: SiteVideo;
  text: Record<Lang, VideoText>;
};

function drawnPoster(name: string): SiteVideo["poster"] {
  return { src: `/images/video/${name}.jpg`, width: 1280, height: 720, unoptimized: true };
}

/**
 * Lehrvideos, die auf YouTube gerade NICHT öffentlich sind. Ihre Videoseite,
 * Einbettung, Karte, Verweise und Sitemap-Einträge fallen automatisch weg.
 *
 * learn-pump-foiling: nicht öffentlich (oEmbed 403, geprüft 28.12.2026).
 * Wieder öffentlich: Eintrag hier löschen UND die zwei Weiterleitungen in
 * next.config.mjs entfernen. tests/seo.test.ts prüft, dass beides zusammenpasst.
 */
export const PRIVATE_VIDEO_SLUGS: readonly string[] = ["learn-pump-foiling"];

/** Alle Lehrvideos, auch die gerade privaten. Für Seiten immer VIDEO_PAGES nehmen. */
export const ALL_VIDEO_PAGES: VideoPage[] = [
  {
    slug: "foil-jibe",
    guide: "/windfoil",
    video: {
      id: "ofby1WrqboY",
      title: "How to Foil Jibe a Windsurf Board – Step by Step",
      duration: "6:40",
      isoDuration: "PT6M40S",
      uploadDate: "2026-11-14T23:43:00-08:00",
      poster: drawnPoster("foil-jibe"),
      description: {
        de: "Die Foil-Halse auf dem iQFOiL-Board in sechs Schritten, dazu Übungen und die vier häufigsten Fehler. Von Devin Hauser.",
        en: "The foil jibe on an iQFOiL board in six steps, plus how to practise it and the four most common mistakes. By Devin Hauser.",
      },
    },
    text: {
      de: {
        title: "Foil-Halse lernen: Schritt für Schritt",
        meta: "So gelingt die Halse auf dem Windsurf-Foil: sechs Schritte von der Einfahrt bis zum Ausgang, Übungen für den Anfang und die vier häufigsten Fehler, mit Video.",
        heading: "FOIL-HALSE LERNEN",
        answer:
          "Eine Foil-Halse gelingt mit genug Tempo vor der Kurve: abfallen, das Board wie ein Velo in die Kurve lehnen, das Segel umschlagen, die Füsse ruhig wechseln und weiterfliegen. Die meisten Halsen gehen schon vor der Kurve schief, weil das Tempo fehlt.",
        stepsHeading: "Die Halse in 6 Schritten",
        steps: [
          { at: "1:27", title: "Tempo, hintere Hand, Blick", text: "Aus dem Trapez aushängen, die hintere Hand am Gabelbaum etwas nach hinten schieben und dorthin schauen, wo du hinwillst. Nicht auf die Füsse und nicht aufs Board." },
          { at: "1:47", title: "Abfallen und vorne belasten", text: "Beim Abfallen will das Board steigen. Gib etwas mehr Druck auf den vorderen Fuss, gerade genug, um es unten zu halten. Zu viel Druck, und du bist wieder im Wasser." },
          { at: "2:03", title: "In die Kurve lehnen", text: "Das Board lehnen, nicht nur steuern. Bleibt es flach, rutscht es weg und du verlierst das Tempo." },
          { at: "2:24", title: "Segel umschlagen", text: "Etwa in der Mitte der Kurve die hintere Hand lösen, das Segel vorne herumschwingen lassen und den Gabelbaum auf der neuen Seite fassen." },
          { at: "2:39", title: "Füsse wechseln", text: "Schnell, aber weich. Jeder harte Tritt geht direkt ins Foil. Also nicht springen, nur umsteigen." },
          { at: "2:57", title: "Ausgang", text: "Auf der neuen Seite ins Gleichgewicht kommen, das Segel dichtnehmen, wenn nötig ein, zwei Mal pumpen und weiterfliegen." },
        ],
        extra: {
          heading: "So übst du die Halse",
          items: [
            "Zuerst nur die Kurve üben: drehen und lehnen, noch ohne ans Segel zu denken.",
            "Aufsetzen ist am Anfang in Ordnung. Fahr die Kurve fertig, schlag das Segel um und starte neu.",
            "Das Umschlagen des Segels am Strand üben, bis die Hände es von selbst können.",
            "Gute Bedingungen wählen: mittlerer Wind und wenig Wellen.",
          ],
        },
        faq: [
          { q: "Warum falle ich bei der Foil-Halse ins Wasser?", a: "Meist aus einem von vier Gründen: zu langsam in die Kurve, das Board zu flach, der Blick auf den Füssen oder ein zu harter Fusswechsel." },
          { q: "Zuerst das Segel oder zuerst die Füsse?", a: "Bei mir kommt zuerst das Segel auf die neue Seite, danach wechsle ich die Füsse." },
        ],
      },
      en: {
        title: "How to Foil Jibe: Step by Step",
        meta: "Learn the windsurf foil jibe: six steps from entry to exit, simple drills for your first attempts and the four most common mistakes, with video.",
        heading: "HOW TO FOIL JIBE",
        answer:
          "A foil jibe works when you bring enough speed into the turn: bear away, lean the board like a bike in a corner, flip the sail, switch your feet quietly and keep flying. Most jibes go wrong before the turn even starts, because the speed is missing.",
        stepsHeading: "The jibe in 6 steps",
        steps: [
          { at: "1:27", title: "Speed, back hand, look", text: "Unhook from the harness, slide your back hand further back on the boom and look where you want to go. Not at your feet and not at the board." },
          { at: "1:47", title: "Bear away, front foot pressure", text: "As you bear away the board wants to climb. Put a bit more pressure on the front foot, just enough to keep it down. Push too hard and you are back in the water." },
          { at: "2:03", title: "Lean into the carve", text: "Lean the board, don't just steer it. If it stays flat it slides around and you lose your speed." },
          { at: "2:24", title: "Flip the sail", text: "Around the middle of the turn, let go with the back hand, let the sail swing around the front and catch the boom on the new side." },
          { at: "2:39", title: "Switch your feet", text: "Quick but smooth. Every stomp goes straight into the foil, so don't jump, just step." },
          { at: "2:57", title: "Exit", text: "Find your balance on the new side, sheet in, add one or two pumps if you need them and fly away." },
        ],
        extra: {
          heading: "How to practise it",
          items: [
            "Start with the carve only: turn and lean, without thinking about the sail.",
            "Touching down is fine at first. Finish the turn, flip the sail and take off again.",
            "Practise the sail flip on the beach until your hands know what to do.",
            "Pick good conditions: medium wind and not too much chop.",
          ],
        },
        faq: [
          { q: "Why do I fall in the foil jibe?", a: "Usually for one of four reasons: too slow going in, the board too flat in the turn, looking down at your feet, or stomping when you switch." },
          { q: "Sail first or feet first?", a: "In my jibe the sail comes across first, and then I move my feet." },
        ],
      },
    },
  },
  {
    slug: "foil-jibe-without-touchdown",
    guide: "/windfoil",
    video: {
      id: "4l49-HsAIJA",
      title: "How to Foil Jibe Without Touching Down",
      duration: "4:23",
      isoDuration: "PT4M23S",
      uploadDate: "2026-11-29T07:57:04-08:00",
      poster: drawnPoster("foil-jibe-without-touchdown"),
      description: {
        de: "Warum das Board in der Foil-Halse aufsetzt und woran du arbeiten kannst: Tempo, gleichmässige Kurve, ruhige Hände und Füsse. Von Devin Hauser.",
        en: "Why the board touches down in a foil jibe and what to work on: speed, a steady carve, quiet hands and feet. By Devin Hauser.",
      },
    },
    text: {
      de: {
        title: "Foil-Halse ohne Aufsetzen: 3 Tipps",
        meta: "Dein Board setzt in der Foil-Halse auf? Drei Stellen, an denen du Höhe verlierst, und wie du mit deinem eigenen Video herausfindest, woran es liegt.",
        heading: "FOIL-HALSE OHNE AUFSETZEN",
        answer:
          "Das Board sinkt oft schon, bevor man den Spritzer sieht. Achte auf den Abstand zwischen Board und Wasser: Wird er vor dem Segelwechsel kleiner, fehlt meist Tempo oder die Kurve stockt. Wird er erst beim Fusswechsel kleiner, ist der Schritt zu gross oder zu hart.",
        stepsHeading: "3 Stellen, an denen du Höhe verlierst",
        steps: [
          { at: "0:27", title: "Tempo in die Kurve mitnehmen", text: "Frag dich vor der Kurve, ob du geradeaus bequem weiterfliegen könntest. Such sauberes Wasser, fall weich ab und lass das Board zuerst beschleunigen. Eine mittlere Flughöhe gibt dir Spielraum nach oben und unten." },
          { at: "1:16", title: "Die Kurve in Bewegung halten", text: "In der Mitte der Halse wird das Segel leichter, und viele warten hier zu lange. Schau zum Ausgang, halte die Knie weich und fahr eine einzige runde Kurve. Kleine Korrekturen früh, nicht das ganze Gewicht nach hinten werfen." },
          { at: "2:05", title: "Ruhige Hände und Füsse", text: "Halte das Rigg nah am Körper, damit du beim Umgreifen nicht weit langen musst. Bau den Druck im Segel weich wieder auf und mach den Schritt kürzer und leichter." },
        ],
        extra: {
          heading: "Für die nächste Session",
          items: [
            "Lass dich filmen und such die erste Stelle, an der der Abstand zum Wasser kleiner wird.",
            "Wähl nur einen der drei Punkte und gib ihm drei Versuche.",
            "Wenn du aufsetzt: Kurve trotzdem fertig fahren, Tempo aufbauen und wieder abheben.",
          ],
        },
        faq: [
          { q: "Warum setzt mein Board beim Segelwechsel auf?", a: "Schau, wie weit du nach dem Gabelbaum greifst und wie schnell du das Segel wieder belastest. Wenn du dich nach vorne streckst, geht der Körper mit, und das Board reagiert sofort." },
          { q: "Wie hoch soll ich in die Halse fliegen?", a: "Im mittleren Bereich. Zu tief hast du keinen Platz zum Absinken, zu hoch kommt das Foil nahe an die Oberfläche." },
        ],
      },
      en: {
        title: "Foil Jibe Without Touching Down",
        meta: "Does your board touch down in the foil jibe? Three places where you lose height, and how to use your own video to find out which one it is.",
        heading: "FOIL JIBE WITHOUT TOUCHING DOWN",
        answer:
          "The board is often sinking well before you see the splash. Watch the gap between board and water: if it closes before the sail flip, you are usually short of speed or pausing in the carve. If it closes when you change feet, the step is too long or too heavy.",
        stepsHeading: "3 places where you lose height",
        steps: [
          { at: "0:27", title: "Carry speed into the turn", text: "Before you turn, ask yourself whether you could comfortably keep flying in a straight line. Find clean water, bear away smoothly and let the board accelerate first. A medium ride height gives you room both ways." },
          { at: "1:16", title: "Keep the carve moving", text: "Halfway through, the sail feels lighter and many riders wait too long. Look towards the exit, keep your knees soft and draw one smooth curve. Make small corrections early instead of throwing your weight back." },
          { at: "2:05", title: "Quiet hands and feet", text: "Keep the rig close so you can switch hands without reaching. Build the power back in smoothly and take a shorter, lighter step." },
        ],
        extra: {
          heading: "For your next session",
          items: [
            "Get filmed and look for the first moment the gap to the water starts to shrink.",
            "Pick only one of the three points and give it three attempts.",
            "If you touch down, finish the turn anyway, build speed and lift back onto the foil.",
          ],
        },
        faq: [
          { q: "Why does my board touch down during the sail flip?", a: "Look at how far you reach for the boom and how quickly you load the sail again. If you lunge, your body goes with you and the board reacts straight away." },
          { q: "How high should I fly into the jibe?", a: "Somewhere in the middle. Too low and there is no room to drop, too high and the foil gets close to the surface." },
        ],
      },
    },
  },
  {
    slug: "foil-light-wind",
    guide: "/windfoil",
    video: {
      id: "rxaIZAPOq04",
      title: "How to Get on Foil in Light Wind | iQFOiL",
      duration: "6:34",
      isoDuration: "PT6M34S",
      uploadDate: "2026-12-03T10:54:19-08:00",
      poster: drawnPoster("foil-light-wind"),
      description: {
        de: "Bei wenig Wind aufs Foil kommen: Böe erkennen, abfallen, Segel bauchiger trimmen, mit Beinen und Armen pumpen. Von Devin Hauser.",
        en: "Getting on foil in light wind: spot the gust, bear away, give the sail more shape, pump with legs and arms. By Devin Hauser.",
      },
    },
    text: {
      de: {
        title: "Bei wenig Wind aufs Windfoil kommen",
        meta: "Das Board klebt bei wenig Wind am Wasser? So kommst du mit dem Windfoil ins Fliegen: Böe erkennen, abfallen, Segel trimmen und richtig pumpen, mit Video.",
        heading: "BEI WENIG WIND AUFS FOIL",
        answer:
          "Bevor du härter pumpst, schau, wann du startest und wohin das Board zeigt. Warte auf die Böe, fall deutlich ab, gib dem Segel mehr Bauch und pumpe mit Beinen und Armen gleichzeitig.",
        stepsHeading: "Der Start in 4 Schritten",
        steps: [
          { at: "0:38", title: "Hochschauen und auf die Böe warten", text: "Der nächste Wind liegt draussen auf dem Wasser, oft als dunklerer Fleck. Schau, wohin er zieht. Wer zu früh loslegt, verbraucht die Kraft in der Flaute." },
          { at: "1:23", title: "Deutlich abfallen", text: "Vom Board aus fühlt sich eine kleine Drehung gross an. Gib dir Platz, fall richtig ab und spüre, ob das Board zwischen den Pumpbewegungen zu laufen beginnt." },
          { at: "2:06", title: "Segel bauchiger trimmen", text: "Den Outhaul am Ende des Gabelbaums etwas lösen. Das vollere Profil gibt dir mehr Druck zum Pumpen." },
          { at: "2:54", title: "Mit Beinen und Armen pumpen", text: "Kräftig mit den Beinen drücken und gleichzeitig mit den Armen ziehen. Viele ziehen nur mit den Armen, weil man das sofort spürt." },
        ],
        extra: {
          heading: "Woran lag es?",
          items: [
            "Gepumpt, bevor der Wind da war: am Timing arbeiten.",
            "Wind war da, aber kaum Kursänderung: am Abfallen arbeiten.",
            "Kurs gut, aber nur die Arme müde: von der Seite filmen und auf die Beine schauen.",
          ],
        },
        faq: [
          { q: "Warum komme ich bei wenig Wind nicht aufs Foil?", a: "Oft liegt es nicht an der Kraft, sondern an den Sekunden davor: zu früh gepumpt, zu wenig abgefallen oder nur mit den Armen gearbeitet." },
          { q: "Was bringt es, das Segel bauchiger zu trimmen?", a: "Ein volleres Segel gibt mehr Druck, mit dem du beim Pumpen arbeiten kannst. Vergleiche zwei Einstellungen in derselben Session bei ähnlichem Wind." },
        ],
      },
      en: {
        title: "How to Get on Foil in Light Wind",
        meta: "Board stuck to the water in light wind? How to get your windfoil flying: spot the gust, bear away, give the sail more shape and pump properly, with video.",
        heading: "GET ON FOIL IN LIGHT WIND",
        answer:
          "Before you try to pump harder, look at when you start and where the board is pointing. Wait for the gust, bear away properly, give the sail more shape and pump with your legs and arms together.",
        stepsHeading: "The start in 4 steps",
        steps: [
          { at: "0:38", title: "Look up and wait for the gust", text: "The next bit of wind is out on the water, often visible as a darker patch. Watch where it is moving. If you go hard too early, you burn your energy in the lull." },
          { at: "1:23", title: "Bear away properly", text: "A small turn feels big when you are on the board. Give yourself room, turn far enough downwind and feel whether the board starts to run between pumps." },
          { at: "2:06", title: "Give the sail more shape", text: "Ease the outhaul at the back of the boom a little. The fuller sail gives you more power to work with when you pump." },
          { at: "2:54", title: "Pump with legs and arms", text: "Press hard with your legs and pull with your arms at the same time. Many riders only pull with their arms, because that is the part they feel." },
        ],
        extra: {
          heading: "What went wrong?",
          items: [
            "Pumping before the breeze arrived: work on the timing.",
            "Breeze was there but hardly any change of course: work on bearing away.",
            "Good turn but only your arms are tired: film from the side and check your legs.",
          ],
        },
        faq: [
          { q: "Why can't I get on foil in light wind?", a: "Often it is not about strength but about the seconds before: pumping too early, not bearing away enough, or only using your arms." },
          { q: "What does easing the outhaul do?", a: "It makes the sail fuller, which gives you more power to work with when you pump. Compare two settings in one session, in similar wind." },
        ],
      },
    },
  },
  {
    slug: "how-a-foil-board-flies",
    guide: "/windfoil",
    video: VIDEO_FOIL_FLIES,
    text: {
      de: {
        title: "Wie funktioniert ein Foilboard? Mit Video",
        meta: "Wie funktioniert ein Foilboard? Mast, Frontflügel, Stabilisator, Auftrieb und der Moment des Abhebens, einfach erklärt am Windsurf-Foil, mit Video.",
        heading: "WIE FLIEGT EIN FOILBOARD?",
        answer:
          "Unter dem Board hängt ein Mast mit einem grossen Flügel vorne und einem kleineren hinten. Fährt das Board, strömt Wasser an den Flügeln vorbei und erzeugt Auftrieb. Ist das Tempo hoch genug, hebt sich das Board aus dem Wasser. Die Flügel bleiben unten.",
        stepsHeading: "Was passiert, Schritt für Schritt",
        steps: [
          { at: "0:49", title: "Das Foil unter Wasser", text: "Vom Board führt der Mast senkrecht nach unten. Am Ende sitzen der grosse Frontflügel und dahinter der kleinere Stabilisator." },
          { at: "1:08", title: "Auftrieb entsteht", text: "Im Stand schwimmt das Board. Sobald es fährt, erzeugen die Form des Flügels und sein Winkel zum Wasser Auftrieb. Mit dem Tempo trägt das Foil immer mehr Gewicht." },
          { at: "1:43", title: "Das Abheben", text: "Zuerst sprüht hinten noch Wasser weg, dann siehst du einen Spalt unter dem Board. Das ist der Moment des Abhebens." },
          { at: "2:30", title: "Die richtige Höhe halten", text: "Zu tief, und das Board berührt das Wasser. Zu hoch, und der Flügel kommt nahe an die Oberfläche und verliert Auftrieb. Dazwischen steuert man mit kleinen Bewegungen der Füsse und des Segels." },
        ],
        faq: [
          { q: "Warum fliegt man nicht einfach höher?", a: "Weil der Frontflügel unter Wasser bleiben muss. Kommt er zu nahe an die Oberfläche, kann er Auftrieb verlieren." },
          { q: "Schwebt das ganze Board über dem Wasser?", a: "Ja, das Board ist in der Luft. Nur Mast und Flügel sind noch im Wasser, und dort entsteht der Auftrieb." },
        ],
      },
      en: {
        title: "How Does a Hydrofoil Board Work? With Video",
        meta: "How does a hydrofoil board work? Foil mast, front wing, stabiliser, lift and the moment of takeoff, explained simply on a windsurf foil, with video.",
        heading: "HOW DOES A FOIL BOARD FLY?",
        answer:
          "Below the board is a mast with a big wing at the front and a smaller one behind it. As the board moves, water flows past the wings and creates lift. With enough speed the board rises clear of the surface, while the wings stay in the water.",
        stepsHeading: "What happens, step by step",
        steps: [
          { at: "0:49", title: "The foil under water", text: "The mast goes straight down from the board. At the end sit the big front wing and, behind it, the smaller stabiliser." },
          { at: "1:08", title: "Lift builds up", text: "Standing still, the board floats. Once it moves, the shape of the wing and its angle to the water create lift. The faster you go, the more weight the foil carries." },
          { at: "1:43", title: "The takeoff", text: "First you still see spray coming off the tail, then a little daylight under the board. That is the takeoff." },
          { at: "2:30", title: "Holding the right height", text: "Too low and the board touches the water. Too high and the wing gets close to the surface and loses lift. In between, you balance with small movements of your feet and the sail." },
        ],
        faq: [
          { q: "Why not just fly higher?", a: "Because the front wing has to stay under water. If it gets too close to the surface, it can lose lift." },
          { q: "Is the whole board above the water?", a: "Yes, the board is in the air. Only the mast and the wings are still in the water, and that is where the lift comes from." },
        ],
      },
    },
  },
  {
    slug: "x-15-wingfoil-racing",
    guide: "/wingfoil",
    video: {
      id: "5YXvlqIqM4c",
      title: "The First X-15 World Championships in Detail | Ibiza 2026",
      duration: "6:39",
      isoDuration: "PT6M39S",
      uploadDate: "2026-11-21T09:11:04-08:00",
      poster: drawnPoster("x-15-wingfoil-racing"),
      description: {
        de: "So funktioniert Wingfoil-Racing in der X-15-Klasse: Material, Start, Taktik und Halse, mit Aufnahmen von der ersten WM in Ibiza. Von Devin Hauser.",
        en: "How X-15 wingfoil racing works: equipment, start, tactics and jibe, with footage from the first World Championships in Ibiza. By Devin Hauser.",
      },
    },
    text: {
      de: {
        title: "X-15: So funktioniert Wingfoil-Racing",
        meta: "Was ist die X-15-Klasse? Einheitliches Material, Start, Taktik gegen den Wind und Halsen im Wingfoil-Racing einfach erklärt, mit Video von der WM in Ibiza.",
        heading: "X-15 WINGFOIL-RACING",
        answer:
          "X-15 ist eine Wingfoil-Rennklasse mit vorgeschriebenem Material. Für jede Kategorie sind das Board, das Foil mit seinen erlaubten Frontflügeln und die Wing-Grössen festgelegt. So entscheiden Technik, Fitness, Setup und Taktik. Die erste Weltmeisterschaft fand vom 4. bis 8. November 2026 in Ibiza statt.",
        stepsHeading: "Worauf du in einem Rennen achten kannst",
        steps: [
          { at: "1:35", title: "Das Material", text: "Den Wing hält man frei in den Händen. Unter dem Board sitzt das Foil mit Frontflügel und Stabilisator. Weil das Material in jeder Kategorie vorgeschrieben ist, zählt, was man daraus macht." },
          { at: "2:16", title: "Der Start", text: "Niemand wartet still hinter der Linie. Alle fahren schon und wollen beim Signal mit vollem Tempo, viel Platz und knapp hinter der Linie sein." },
          { at: "3:07", title: "Gegen den Wind", text: "Direkt gegen den Wind geht nicht, also fährt man im Zickzack. Mehr Wind auf einer Seite, ein Winddreher oder freie Luft können wichtiger sein als der kürzeste Weg." },
          { at: "4:22", title: "Boje und Halse", text: "An den Bojen treffen alle fast gleichzeitig ein. Wer auf dem Foil bleibt, nimmt das Tempo in den nächsten Abschnitt mit. Schau darum, wer die Boje am schnellsten verlässt." },
        ],
        faq: [
          { q: "Was heisst One-Design?", a: "Die Klassenregeln schreiben das Material vor. Innerhalb einer Kategorie fahren alle dasselbe Board und dieselben Wing-Grössen. Beim Foil sind mehrere Frontflügel erlaubt." },
          { q: "Was ist der Unterschied zwischen X-15 und iQFOiL?", a: "X-15 fährt man mit einem Wing, den man frei in den Händen hält. iQFOiL ist die olympische Windsurf-Klasse, dort ist das Segel mit einem Mast am Board befestigt." },
        ],
      },
      en: {
        title: "X-15 Wingfoil Racing Explained",
        meta: "What is the X-15 class? One-design equipment, starts, upwind tactics and flying jibes in wingfoil racing explained, with video from the Worlds in Ibiza.",
        heading: "X-15 WINGFOIL RACING",
        answer:
          "X-15 is a one-design wingfoil racing class. For each division, the rules fix the board, the foil with its permitted front wings and the wing sizes. That leaves technique, fitness, setup and tactics to decide. The first World Championships took place in Ibiza from 4 to 8 November 2026.",
        stepsHeading: "What to watch for in a race",
        steps: [
          { at: "1:35", title: "The equipment", text: "The wing is held freely in your hands. Below the board sits the foil with its front wing and stabiliser. Since the equipment is fixed for each division, it is about what you make of it." },
          { at: "2:16", title: "The start", text: "Nobody waits behind the line. Everyone is already moving and wants to be at full speed, with space around them and just behind the line when the signal goes." },
          { at: "3:07", title: "Going upwind", text: "You can't sail straight into the wind, so you zigzag. More pressure on one side, a wind shift or clear air can matter more than the shortest distance." },
          { at: "4:22", title: "Marks and jibes", text: "At the marks everyone arrives at almost the same moment. If you stay on the foil, you carry your speed into the next leg. So watch who leaves the mark fastest." },
        ],
        faq: [
          { q: "What does one-design mean?", a: "The class rules fix the equipment. Within a division, everyone races the same board and the same wing sizes. Several front wings are permitted for the foil." },
          { q: "What is the difference between X-15 and iQFOiL?", a: "In X-15 you hold a wing freely in your hands. iQFOiL is the Olympic windsurfing class, where the sail is attached to the board with a mast." },
        ],
      },
    },
  },
  {
    slug: "learn-pump-foiling",
    guide: "/pumpfoil",
    video: VIDEO_PUMPFOIL_STEPS,
    text: {
      de: {
        title: "Pumpfoil lernen im Video: 5 Schritte",
        meta: "Vom Bauchstart bis zu drei kontrollierten Pumps: die fünf Schritte aus meinem Pumpfoil-Video zum Nachlesen, mit Zeitmarken und Tipps für den nächsten Versuch.",
        heading: "PUMPFOIL LERNEN IM VIDEO",
        answer:
          "Fang auf dem Bauch an. Danach startest du vom Steg direkt auf die Füsse, gleitest zuerst ohne zu pumpen und suchst erst dann den Rhythmus. Ein gutes Ziel für die erste Session sind drei kontrollierte Pumps.",
        stepsHeading: "Die 5 Schritte im Video",
        steps: [
          { at: "0:18", title: "Bauchstart", text: "Such dir einen niedrigen Steg mit genug Tiefe und freiem Platz fürs Foil. Kräftig abstossen, auf dem Bauch gleiten und das Board flach halten. Die Nase soll nicht nach oben schiessen." },
          { at: "0:54", title: "Start auf den Füssen", text: "Vom Steg direkt auf die Füsse. Hebt sich die Nase plötzlich oder kippt das Board zur Seite, versuch es beim nächsten Mal ruhiger. Dann nach vorne schauen und kurz stabil werden." },
          { at: "1:12", title: "Zuerst gleiten", text: "Mach einen Versuch, bei dem du nur das Gleiten spüren willst. Schwankt das Board schon vor dem ersten Pump auf und ab, übe den Abgang vom Steg und das Aufspringen." },
          { at: "1:42", title: "Den Rhythmus finden", text: "Pumpen, gleiten, pumpen. Beginne mit kleinen Bewegungen und gib dem Board Zeit, nach vorne zu laufen. Geht die Nase bei jedem Pump weit hoch, verlierst du Tempo." },
          { at: "2:12", title: "Alles zusammensetzen", text: "Kurz gleiten, dann pumpen. Ändere zwischen zwei Versuchen immer nur eine Sache und schau, was sich anders anfühlt." },
        ],
        extra: {
          heading: "Darauf achte ich bei jedem Versuch",
          items: [
            "Wie lange gleitet das Board vor dem ersten Pump?",
            "Was macht die Nase zwischen den Pumps?",
            "Film dich von der Seite. So siehst du beides viel besser.",
          ],
        },
        faq: [
          { q: "Warum zuerst auf dem Bauch?", a: "So spürst du, wie sich Board und Foil bewegen, bevor du auch noch stehen musst. Reinfallen gehört dazu." },
          { q: "Warum wird mein Pumpfoil so schnell langsam?", a: "Oft sind die Bewegungen zu gross. Geht die Nase bei jedem Pump weit nach oben, wird die Fahrt unruhig und du verlierst Tempo. Versuch es kleiner und lass das Board dazwischen gleiten." },
        ],
      },
      en: {
        title: "How to Pump Foil: 5 Steps on Video",
        meta: "From the belly start to three controlled pumps: the five steps from my pump foil video written out, with time stamps, transcript and tips for your next try.",
        heading: "HOW TO PUMP FOIL, ON VIDEO",
        answer:
          "Start on your belly. Then go from the dock straight onto your feet, glide first without pumping, and only then look for the rhythm. A good target for your first session is three controlled pumps.",
        stepsHeading: "The 5 steps in the video",
        steps: [
          { at: "0:18", title: "Belly start", text: "Use a low dock with enough depth and clear space for the foil. Push off hard, glide on your belly and keep the board level. You don't want the nose shooting up." },
          { at: "0:54", title: "Start on your feet", text: "From the dock straight onto your feet. If the nose lifts suddenly or the board tips to one side, make the next attempt quieter. Then look ahead and give yourself a moment to settle." },
          { at: "1:12", title: "Glide first", text: "Do one attempt where your only goal is to feel the board glide. If it keeps pitching up and down before the first pump, work on leaving the dock and getting onto your feet." },
          { at: "1:42", title: "Find your rhythm", text: "Pump, glide, pump. Start with small movements and give the board time to travel forward. If every pump sends the nose way up, you lose speed." },
          { at: "2:12", title: "Put it all together", text: "A moment to glide, then start pumping. Change only one thing between attempts and see what feels different." },
        ],
        extra: {
          heading: "What I watch in every attempt",
          items: [
            "How long does the board glide before the first pump?",
            "What happens to the nose between pumps?",
            "Film yourself from the side. You'll see both much more clearly.",
          ],
        },
        faq: [
          { q: "Why start on your belly?", a: "You feel how the board and foil move before you also have to stand. Falling in is part of it." },
          { q: "Why does my pump foil slow down so quickly?", a: "Often the movements are too big. If every pump sends the nose way up, the ride gets bouncy and you lose speed. Try smaller movements and let the board glide in between." },
        ],
      },
    },
  },
];

/** Lehrvideos, die öffentlich sind und auf der Website stehen. */
export const VIDEO_PAGES: VideoPage[] = ALL_VIDEO_PAGES.filter((page) => !PRIVATE_VIDEO_SLUGS.includes(page.slug));

export function getVideoPage(slug: string): VideoPage | undefined {
  return VIDEO_PAGES.find((page) => page.slug === slug);
}

/** «2:06» -> 126 */
export function toSeconds(time: string): number {
  return time.split(":").reduce((sum, part) => sum * 60 + Number(part), 0);
}

/* ────────────────────────────────────────────────────────────────────────────
   SESSIONS OHNE KOMMENTAR
   ────────────────────────────────────────────────────────────────────────────
   Eigene Onboard-Aufnahmen auf YouTube, auf /videos nur verlinkt. Öffentlich
   und mit genau dieser Dauer geprüft am 23.12.2026. Bewusst nur Videos, die
   laut Beschreibung onboard gefilmt sind: Drohnenfilme anderer brauchen zuerst
   einen geklärten Bildnachweis.
   ────────────────────────────────────────────────────────────────────────── */
export const SESSION_VIDEOS: { id: string; duration: string; title: Record<Lang, string> }[] = [
  { id: "xB6_aFXa5ww", duration: "17:49", title: { de: "iQFOiL-Training aus meiner Sicht", en: "iQFOiL training from my point of view" } },
  { id: "15G5Qcyb6KI", duration: "4:39", title: { de: "Wingfoil-Session aus meiner Sicht", en: "Wingfoil session from my point of view" } },
  { id: "SR-75m-Oed4", duration: "4:09", title: { de: "Wingfoil-Start vom Boot", en: "Wingfoil start from a boat" } },
  { id: "qtws3inEID0", duration: "16:06", title: { de: "Parawing auf dem Urnersee, ungeschnitten", en: "Parawing on Lake Uri, raw and uncut" } },
  { id: "eenWLv0Wg10", duration: "4:00", title: { de: "Parawing-Session, Teil 2", en: "Parawing session, part 2" } },
  { id: "4sl0rquHVg8", duration: "3:58", title: { de: "Parawing: Sturz und Neustart", en: "Parawing: crash and relaunch" } },
];
