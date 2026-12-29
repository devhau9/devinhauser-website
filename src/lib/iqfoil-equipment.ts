import type { Lang } from "./i18n";
import type { IqfoilRulesText } from "./iqfoil-rules";

/**
 * iQFOiL-Material nach Altersklasse, mit Prüfliste für gebrauchtes Material
 * (seit 30.12.2026). Bewusst nur mit `import type`: Die Tests laden diese Datei
 * direkt.
 *
 * QUELLEN (gelesen am 29. und 30.12.2026):
 *   Material U17 und U19, Alter,       World Sailing, Youth & Junior Class Rules,
 *   Mindestgewicht 85, Reparaturen     gültig ab 06.05.2026 (C.2.3, C.3.3, C.6.2, C.7, C.8, E, F, G)
 *   Material U23 und Elite,            World Sailing, Class Rules, gültig ab
 *   Mindestgewicht 95, Zertifikat      01.01.2027 (gleiche Punkte)
 *   Jahrgänge 2027, U15, Strafpunkte   Ausschreibung International Games Torbole 2027
 *   Masse und Volumen der Boards       Starboard; Patrik nennt fürs 85er 150 statt 153 l. Beim Namen des
 *                                      85ers schreibt Starboard 210 cm, in der Tabelle 215 cm (so auch Patrik)
 *   Vorliek, Gabelbaum, Mast           Severne (5,0 bis 7,0), Patrik (7,3 und 8,0)
 *   Fuselage lang oder kurz            Starboard, Trimming Guide 85
 *   Foil-Zertifikat WM 2027            World Sailing, Mitteilung vom 28.12.2026
 *   Ob ein Foilteil bestanden hat      iQFOiL Class, Technikseite mit der Suche «Find your foil». Bewusst
 *                                      nicht die Adresse der Suche selbst (fremde Adresse)
 *   Jahr in der Seriennummer           iQFOiL Class, Liste der Frontflügel vom November 2026
 *   Hersteller                         Klassenberichte 2025 (Boards, Segel) und 2024 (dazu Foil, Mast, Gabelbaum),
 *                                      Preisliste 2025 der Klasse (Finnen von Drake)
 *   Schliff bis aufs Carbon            iQFOiL Class, Technical Committee Guidance Nr. 1
 *   Fuselage 2 mm, drei in Weymouth    iQFOiL Class, Protokoll vom 26.11.2026
 *   Weiche Böden, zwei 7,0er           Youth & Junior Class, Protokoll vom 02.12.2025
 *   Carbon-Gabelbaum U19 abgelehnt     Youth & Junior Class, Protokoll vom 03.12.2026
 *   Carbonmast U17, 7,3 für U19 Frauen Youth & Junior Class, Protokoll vom 15.04.2024
 *   Nationale Serien erlauben mehr     surf Magazin, 18.12.2024
 *   Fuselage «plus», Heckflügel −2°    beide Regelbücher, E.1.1 (gleich auf der Regelseite)
 *   Ähnliche Teile ohne Zulassung      windfoilen.nl (Starboard 2022, plus-Fuselages), Severne (HGO, FGO, HyperGlide 4)
 *   Logos anderer Marken               iQFOiL Class, White Label Project
 *   HGO heisst «HyperGlide Olympics»   Severne, Notizen des Testers 2021
 *   Patrik: Foil, Mast, Gabelbaum      Patrik, Shopseite «iQFOiL Class»
 *   iQFOiL 85 S2A                      Starboard, Produktseite; das Regelbuch nennt es nicht
 *   Körpergewicht                      Studie zur EM 2021 (165 Befragte)
 *
 * NICHT BEHAUPTET: Preise, Gewicht des Foils (nennt niemand), Gewicht des 85ers
 * laut Starboard («TBC»), welches Material Devin gerade fährt, Segelgrösse der
 * U17 nach Kilo (keine offizielle Tabelle).
 *
 * NACHTRÄGE: nach der WM im Januar 2027 Stand des Foil-Zertifikats prüfen; bei
 * neuen Klassenregeln Tabelle 1 und 2.
 */
export const IQFOIL_EQUIPMENT_PATH = "/iqfoil/equipment";
export const IQFOIL_EQUIPMENT_PUBLISHED = "2026-12-30";
export const IQFOIL_EQUIPMENT_UPDATED = "2026-12-30";

const CLASS_PDF = "https://www.iqfoilclassofficial.org/_files/ugd/";
const YOUTH_PDF = "https://www.iqfoilyouthjuniorclass.org/_files/ugd/";

const HREF = {
  youthRules: "https://www.sailing.org/wp-content/uploads/2022/02/IQFYJ_CR_2025-05May-06.pdf",
  seniorRules: "https://www.sailing.org/wp-content/uploads/2022/03/iQF_CR_2027-01-JAN2027-final-draft.pdf",
  torbole: "https://2027iqyjgamestorbole.sailti.com/uploaded_files/Document_160688_20261218102649_en.pdf",
  certificates: "https://dam.sailing.org/ws-01maydt9p7cp6snzewpryr5vf0/original.pdf",
  foilSearch: "https://www.iqfoilclassofficial.org/technical",
  frontWings: `${CLASS_PDF}297cf0_2df40a528dba47d8b5dcb70b1c32d2f6.pdf`,
  foilGuidance: `${CLASS_PDF}297cf0_a67bca9340a647559e5fbcf9771d3607.pdf`,
  foilQuestions: `${CLASS_PDF}297cf0_cbd96b4a35574c0bbf325d60957f8fee.pdf`,
  report2024: "https://media.sailing.org/sailing/wp-content/uploads/2025/03/04121903/2024-Class-Report-iQF.pdf",
  report: "https://media.sailing.org/sailing/wp-content/uploads/2026/03/10113807/2025-Class-Report-iQFOiL-Youth-Junior.pdf",
  minutesClass: `${CLASS_PDF}297cf0_4292ac1db0734437b7eaf9e09e6ae675.pdf`,
  minutesYouth2026: `${YOUTH_PDF}297cf0_236f7af3578249bdac9a3cdfede675ea.pdf`,
  minutesYouth2025: `${YOUTH_PDF}297cf0_ee5c43ac2f8f4f8584111c63e1554399.pdf`,
  minutesYouth2024: `${YOUTH_PDF}297cf0_43f2645fff8c4afcb3e1d10538a34667.pdf`,
  prices: `${CLASS_PDF}297cf0_0abf5ff3b91d420cae11e723bceb98e2.pdf`,
  board95: "https://iqfoil.star-board.com/equipment/iqfoil-class/",
  board85: "https://iqfoil.star-board.com/equipment/iqfoil-junior/",
  s2a: "https://star-board.com/products/iqfoil-85-s2a-windfoil-board",
  whiteLabel: `${CLASS_PDF}297cf0_86cd7385e2df4597b4d495e84510b169.pdf`,
  evolution: "https://www.windfoilen.nl/en/starboard-wind-foils-2022/",
  hgo: "https://www.severnesails.com/sails/hgo-hyper-glide-iqfoil/",
  hyperGlide: "https://www.severnesails.com/sails/hyperglide-4/",
  hgoName: "https://www.severnesails.com/2021-race-sails-head-testers-notes/",
  trimming: "https://iqfoil.star-board.com/wp-content/uploads/2020/09/iQFoil85-Board-Trimming-Guide.pdf",
  care: "https://iqfoil.star-board.com/index.php/product-care/",
  warranty: "https://iqfoil.star-board.com/index.php/warranty/",
  severne: "https://www.severnesails.com/sails/fgo/",
  patrik: "https://www.patrikinternational.com/en/shop/iqfoil-class/patrik-iq-sail.html",
  patrikClass: "https://www.patrikinternational.com/en/shop/iqfoil-class/",
  study: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12121070/",
  surfRules: "https://www.surf-magazin.de/windsurfen/szene-und-events/regelaenderung-segel-im-iqfoil-werden-kleiner/",
  surfRulesEn: "https://www.surf-magazin.de/en/windsurfing/scene-and-events/rule-change-sails-in-the-iqfoil-are-getting-smaller/",
  surfTest: "https://www.surf-magazin.de/en/windsurfing/windsurf-boards/foilboards/quick-check-of-the-new-olympiaboard-iqfoil/",
};

/** Bereich ohne Zeilenumbruch am Strich, für schmale Tabellenzellen. */
const to = (from: number, until: number) => `${from}\u2060–\u2060${until}`;

export const IQFOIL_EQUIPMENT_TEXT: Record<Lang, IqfoilRulesText> = {
  de: {
    title: "iQFOiL-Material: Board, Segel und Foil",
    description:
      "Welches Board, Segel und Foil gilt im iQFOiL für U17, U19 und Elite? Masse und Gewicht der Boards, Segelgrössen und Checkliste für gebrauchtes Material.",
    name: "iQFOiL-Material",
    parent: "Was ist iQFOiL?",
    heading: "iQFOiL-MATERIAL FÜR U17, U19 UND ERWACHSENE",
    lead: "Im iQFOiL gibt es zwei Boards. Das iQFOiL 95 für U23 und Elite ist 220 cm lang, 95 cm breit und hat 196 Liter. Das iQFOiL 85 für Junior (U17) und Youth (U19) ist 215 cm lang, 85 cm breit und hat 153 Liter. Das Foil ist ab der U19 für alle gleich, in der U17 ist nur der Frontflügel kleiner. Hier stehen alle Teile mit ihren Grössen und was du bei gebrauchtem Material prüfst.",
    sections: [
      {
        heading: "Das Material nach Altersklasse",
        texts: [
          "Die U17 heisst im Regelbuch Junior, die U19 heisst Youth. Elite sind die Erwachsenen, und die U23 fährt mit dem gleichen Material. Gefahren wird mit dem Foil oder mit der Finne, das steht in der Ausschreibung oder in den Segelanweisungen. Pro Event darfst du jedes Teil einmal anmelden, dazu beide Fuselages. In der U17 sind ein zweites Segel und ein zweiter Mast erlaubt. Mehr zum Material der Elite steht bei den [iQFOiL-Regeln](/iqfoil/rules).",
        ],
        table: {
          head: ["Teil", "Junior U17", "Youth U19", "U23 und Elite"],
          rows: [
            ["Board", "iQFOiL 85", "iQFOiL 85", "iQFOiL 95"],
            ["Segel Männer (m²)", "5,0 / 6,0 / 7,0", "8,0", "8,0"],
            ["Segel Frauen (m²)", "5,0 / 6,0 / 7,0", "7,3", "7,3"],
            ["Mast (cm)", "460", "490", "490"],
            ["Gabelbaum (cm)", `Alu ${to(170, 220)} oder ${to(186, 236)}`, `Alu ${to(186, 236)}`, `Carbon ${to(210, 250)}`],
            ["Finne Männer (cm)", "56", "56", "68"],
            ["Finne Frauen (cm)", "56", "56", "66"],
            ["Frontflügel (cm²)", "800", "900", "900"],
            ["Heckflügel (cm²)", "255 (−2°)", "255 (−2°)", "255 (−2°)"],
            ["Foilmast (cm)", "95", "95", "95"],
            ["Fuselage (cm)", "95 plus oder 115 plus", "95 plus oder 115 plus", "95 plus oder 115 plus"],
            ["Fussschlaufen", "4 bis 8", "4 bis 8", "2 bis 8"],
            ["Trapez, höchstens (kg)", "2,5", "2,5", "4"],
          ],
          note: "In der U17 gilt für Mädchen und Jungen das Gleiche. Dazu kommen für alle eine Mastverlängerung von 36 cm und der Mastfuss. Stand: Klassenregeln Youth und Junior vom 6. Mai 2026, Klassenregeln der Elite ab 1. Januar 2027.",
        },
      },
      {
        heading: "Welche Altersklasse für welchen Jahrgang",
        texts: [
          "Es zählt dein Alter am 31. Dezember des Wettkampfjahres. Rechne also Wettkampfjahr minus Jahrgang. Wer jünger ist, darf laut Regelbuch auch in einer höheren Altersklasse starten, dann aber mit deren Material. Es gilt immer die Ausschreibung.",
          "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Ich startete 2023 in der U17 und 2025 in der U19. Wann die nächsten Regatten sind, steht im [iQFOiL-Kalender](/iqfoil/calendar).",
        ],
        table: {
          head: ["Altersklasse", "Alter am 31. Dezember", "Jahrgänge für 2027"],
          rows: [
            ["U15", "höchstens 14", "2013 und jünger"],
            ["U17", "höchstens 16", "2011 und jünger"],
            ["U19", "höchstens 18", "2009 und jünger"],
            ["U23", "höchstens 22", "2005 und jünger"],
          ],
          note: "Jahrgänge laut Ausschreibung der International Games 2027 in Torbole. Die U15 ist nur eine eigene Wertung. Sie fährt zusammen mit der U17 und mit deren Material.",
        },
      },
      {
        heading: "iQFOiL-Board: Länge, Breite, Volumen und Gewicht",
        texts: [
          "Das kleinere Board ist nicht das leichtere. Das iQFOiL 85 muss mindestens 11,60 kg wiegen, das iQFOiL 95 nur 11,10 kg. Das gilt trocken und ohne Fussschlaufen. Nass und mit Schlaufen sind es 12,15 und 11,65 kg.",
          "Im iQFOiL wählst du das Board nicht nach deinem Gewicht. Für andere Boards hilft dir die Tabelle zur [Windsurfboard-Grösse](/windsurfing/board-size).",
        ],
        table: {
          head: ["Angabe", "iQFOiL 85", "iQFOiL 95"],
          rows: [
            ["Für", "U17 und U19", "U23 und Elite"],
            ["Länge", "215 cm", "220 cm"],
            ["Breite", "85 cm", "95 cm"],
            ["Volumen", "153 l", "196 l"],
            ["Dicke", "15,3 cm", "16 cm"],
            ["Breite am Heck", "73,7 cm", "85,6 cm"],
            ["Mindestgewicht", "11,60 kg", "11,10 kg"],
            ["Bauweise", "Holz, Glas, Carbon", "Carbon-Sandwich"],
          ],
          note: "Masse laut Hersteller Starboard, Mindestgewicht laut Klassenregeln. Beim 95er nennt Starboard 11,25 kg mit 150 g Toleranz, beim 85er noch kein Gewicht. Der Hersteller Patrik gibt für sein 85er 150 Liter an.",
        },
      },
      {
        heading: "Segelgrössen und Masten",
        texts: [
          "In der U17 darfst du für einen Event zwei Segelgrössen anmelden, dazu einen zweiten Mast. Ab der U19 fährst du bei jedem Wind dieselbe Grösse. Beim normalen Windsurfen richtet sich die [Segelgrösse](/windsurfing/sail-size) nach Gewicht und Wind.",
        ],
        table: {
          head: ["Segel", "Vorliek", "Gabelbaum", "Mast"],
          rows: [
            ["5,0 m²", "432 cm", "172 cm", "430"],
            ["6,0 m²", "464 cm", "188 cm", "460"],
            ["7,0 m²", "488 cm", "204 cm", "460"],
            ["7,3 m²", "502 cm", "212 cm", "490"],
            ["8,0 m²", "522 cm", "220 cm", "490"],
          ],
          note: "Das Vorliek ist die Seite des Segels am Mast. Werte für 5,0 bis 7,0 m² vom Segelhersteller Severne, für 7,3 und 8,0 m² von Patrik. Achtung beim 5,0er: Severne nennt einen 430er-Mast, die Klassenregeln führen für die U17 nur den 460er auf. Klär das vor dem Kauf mit der iQFOiL Youth & Junior Class, dem Verband für den Nachwuchs.",
        },
      },
      {
        heading: "Was du beim Wechsel der Altersklasse behältst",
        texts: [
          "Beim Wechsel in die U19 bleibt das Board. Beim Wechsel zu den Erwachsenen bleiben Foil, Segel und Mast. Nur Erwachsene brauchen das iQFOiL 95, die Finne mit 66 oder 68 cm und den Carbon-Gabelbaum.",
          "An Regatten nach den Klassenregeln ist das iQFOiL 85 erlaubt bis Ende des Jahres, in dem du 18 wirst. Der Frontflügel 800 und die Segel bis 7,0 m² sind erlaubt bis Ende des Jahres, in dem du 16 wirst.",
        ],
        table: {
          head: ["Wechsel", "Das bleibt", "Das ist neu"],
          rows: [
            ["U17 zu U19", "Board, Finne, Foilmast aus Carbon, Fuselage, Heckflügel", "Segel, Mast, Verlängerung, Frontflügel 900"],
            ["U19 zu Elite", "Foil, Segel, Mast, Verlängerung", "Board 95, Finne, Carbon-Gabelbaum"],
          ],
          note: "Die Tabelle beruht auf einem Vergleich der beiden Regelbücher. Der Alu-Gabelbaum 186–236 ist in U17 und U19 erlaubt, der 170–220 nur in der U17.",
        },
        points: [
          ["Gabelbaum für die U17", "Pro Event darfst du nur einen anmelden. Das 5,0er braucht 172 cm, dafür ist der 186–236 zu lang. Fährst du 5,0 und dazu 6,0 oder 7,0 m², brauchst du darum den 170–220. Für 6,0 und 7,0 m² allein passt auch der 186–236, und du behältst ihn in der U19."],
          ["Verlängerung", "Die U17 fährt einen dünnen Mast (RDM), ab der U19 ist er dicker (SDM). Darum passt die alte Verlängerung nicht mehr."],
          ["Carbon-Gabelbaum", "In der U19 ist er an Regatten nicht erlaubt. Ein Antrag dafür wurde im Dezember 2026 abgelehnt."],
        ],
      },
      {
        heading: "Das Foil: Zahlen und Material",
        texts: [
          "Das Foil besteht aus Mast, Frontflügel, Fuselage und Heckflügel. Bei den Flügeln steht die Zahl für die Fläche in cm², bei Mast und Fuselage für die Länge in cm. Mast und Flügel sind aus Carbon, die Fuselage ist aus Metall. Unbekannte Wörter erklärt das [Foil-Glossar](/foil-glossar).",
        ],
        points: [
          ["Frontflügel 800 oder 900", "In der U17 ist nur der 800er erlaubt, ab der U19 nur der 900er."],
          ["Fuselage 115 plus oder 95 plus", "Die Fuselage ist das Längsrohr zwischen den beiden Flügeln. Eine genügt, anmelden darfst du beide. Die lange ist laut Starboard für Rennen gegen den Wind und wieder zurück. Die kurze ist für viel Wind, für Strecken quer zum Wind und für lange Rennen."],
          ["Keile am Heckflügel", "Mit den dünnen Keilen änderst du den Winkel des Heckflügels und damit den Auftrieb. Erlaubt sind fünf, von −1 bis +1 Grad. In den Sets von Starboard liegen auch −1,5 und −2 Grad. Diese beiden stehen nicht im Regelbuch. Die −2 Grad beim Heckflügel 255 sind fest eingebaut und erlaubt."],
        ],
      },
      {
        heading: "iQFOiL gebraucht kaufen: für Regatten",
        texts: [
          "An Regatten nach den Klassenregeln muss jedes Teil zum Regelbuch passen. Nationale Serien können mehr erlauben, das steht in der Ausschreibung. Fährst du nur zum Spass, spielen diese Punkte keine Rolle.",
        ],
        points: [
          ["Hersteller", "Board, Finne, Foil, Mast, Verlängerung, Mastfuss, Gabelbaum, Segel und Latten müssen von einem lizenzierten Hersteller stammen. Der Klassenbericht 2025 nennt für Boards Starboard und Patrik, für Segel Severne und Patrik. Für Foils nennt der Bericht 2024 Starboard und Patrik, für Masten und Gabelbäume Severne und Patrik. Die Finnen in der Preisliste der Klasse sind von der Marke Drake. Die Klasse lässt zu, dass andere Marken iQFOiL-Teile mit eigenem Logo anbieten. Fussschlaufen und Trapeztampen darfst du frei wählen. Nass müssen alle Schlaufen samt Befestigung mindestens 350 g wiegen."],
          ["Leicht zu verwechseln", "Gleiche Marke und gleiche Grösse genügen nicht. Im Regelbuch stehen nur die Fuselages «95 plus» und «115 plus» und der Heckflügel 255 mit −2 Grad. Es gibt auch ältere Fuselages ohne «plus». Starboard verkauft seit 2022 zudem Foils mit dem Namen Evolution, auch mit 800er- und 900er-Frontflügel. Auch das HyperGlide 4 von Severne gibt es mit 7,0 und 8,0 m², es ist aber kein Klassensegel. Die Klassensegel heissen dort HGO, FGO oder iQFOiL. HGO steht für «HyperGlide Olympics». Verlass dich auf den QR-Kleber."],
          ["Alte Teile", "Foilmasten aus Alu sind seit 2025 in keiner Altersklasse mehr erlaubt. Auch das 9,0er der Männer und der 530er-Mast sind vorbei. Frauen fahren seit 2025 in U19 und Elite das 7,3er, ein gebrauchtes 8,0er passt für sie nicht mehr. Vom 7,0er gibt es eine alte und eine verstärkte neue Fassung. Beide sind erlaubt."],
          ["iQFOiL 85 S2A", "Dieses Board hat in der Mitte einen zweiten Kasten für eine Finne. Laut Starboard ist es an allen Regatten von Youth und Junior erlaubt. Das Regelbuch nennt es nicht einzeln. Frag darum vor dem Kauf bei der iQFOiL Youth & Junior Class nach."],
          ["QR-Kleber", "Der Hersteller bringt auf jedem Teil einen QR-Kleber von World Sailing an: auf Board, Finne, Foilmast, beiden Flügeln, Fuselage, Mast, Gabelbaum und Segel. Beim Segel klebt er unten beim Mast. Kauf für Regatten kein Teil, das nie einen hatte. Ging einer verloren, kann das technische Komitee der iQFOiL-Klasse, also des Verbands, eine Bescheinigung ausstellen. Ohne Kleber gibt es an den International Games Strafpunkte. Beim Scannen sieht die Kontrolle, auf wen das Teil registriert ist. Frag auch danach."],
          ["Foil-Zertifikat", "Es bestätigt, dass ein Teil am Tag der Kontrolle den Vorgaben entsprach. Wird das Teil später verändert oder repariert, kann das Zertifikat ungültig werden. Ab 2027 kann eine Regatta der Elite es für Foilmast, Frontflügel und Heckflügel verlangen. An der WM 2027 ist es Pflicht. Ob ein Teil bestanden hat, zeigt die Suche «Find your foil» auf der Website der iQFOiL-Klasse. Der Link ist bei den Quellen. Such zuerst mit der Seriennummer und dann mit der Nummer auf dem QR-Kleber. Manchmal ist nur eine davon erfasst. «Pass» heisst bestanden, bei «No pass» gibt es kein Zertifikat. Durchgefallen sind auch Foilmasten und Heckflügel. Findest du das Teil dort nicht, ist es vermutlich noch nicht geprüft."],
          ["Seriennummern", "Lass dir Fotos von allen Nummern schicken. Jede Regatta der Elite kann verlangen, dass sie an Foilmast, Frontflügel und Heckflügel gut lesbar sind. Ohne lesbare Nummer gibt es für die WM 2027 kein Zertifikat. Auf dem Frontflügel stehen eine dreistellige und eine längere Nummer. Die ersten zwei Ziffern der längeren zeigen in der Liste der iQFOiL-Klasse das Jahr. 25 steht für 2025."],
          ["Reparaturen", "Lass dir die schriftliche Bewilligung zeigen, dazu Fotos vom Schaden und von der Reparatur. Ohne Bewilligung dürfen an Board, Foil und Finne nur kleine Schäden geflickt sein. Am Board heisst das unter 20 cm Länge, an Foil und Finne unter 10 × 10 mm. Am Foilkasten, am Mast und am Carbon-Gabelbaum braucht jede Reparatur eine Bewilligung. Ein geflicktes Segel braucht keine, wenn Form, Funktion und Aussehen gleich geblieben sind."],
          ["Schliff und Beschichtung", "An Foil und Finne darf zur Pflege nur der Lack geschliffen werden. Ist dabei das Carbon sichtbar geworden, ist das Teil an Regatten nicht mehr erlaubt. Eine Ausnahme ist der Fuss des Foilmasts: Die Seiten, die im Foilkasten stecken, darf man schleifen. Eine neue Beschichtung ist nur als Teil einer erlaubten Reparatur zulässig. Für das Board nennt das Regelbuch als Pflege nur das Reinigen. Carbon kann auch durch Abnützung sichtbar werden. Dafür gibt es noch keine festen Grenzen."],
          ["Gewicht des Boards", "Ein zu leichtes Board bekommt Blei, höchstens 200 g. Blei, das ab Werk montiert ist, darfst du nicht entfernen."],
          ["Segelnummer", "Du brauchst in der Regel dein Länderkürzel und deine eigene Segelnummer. An Meisterschaften und an den International Games 2027 kommen Flagge und Klassenzeichen dazu, bei der Elite auch an weiteren grossen Regatten. Bei 5,0 und 6,0 m² verlangt das Regelbuch diese beiden nicht."],
        ],
      },
      {
        heading: "iQFOiL gebraucht kaufen: der Zustand",
        texts: [
          "Diese Punkte zählen auch ohne Regatten. Wie du ein gebrauchtes Board prüfst, steht bei der [Windsurfboard-Grösse](/windsurfing/board-size).",
        ],
        points: [
          ["Schrauben", "Lass dir das Foil zerlegen. Wird es nach dem Fahren nicht gespült und zerlegt, können die Schrauben korrodieren und festsitzen."],
          ["Fuselage", "Sie muss gerade sein. Die iQFOiL-Klasse prüft sie an Events mit einer Messvorrichtung und lässt hinten höchstens 2 mm Abweichung zu. An der WM 2026 in Weymouth fielen drei durch. Schau bei älteren auch nach Korrosion."],
          ["Boden beim iQFOiL 85", "Drück mit der Hand an mehreren Stellen auf die Unterseite und such nach weichen Stellen. Laut Protokoll der iQFOiL Youth & Junior Class vom Dezember 2025 hatten frühere Youth-Boards weiche Böden. Bei neueren gilt das als behoben."],
          ["Mast und Mastfuss", "Schau dir den Mast dort genau an, wo der Gabelbaum sitzt. Ein zu fest geschlossener Gabelbaumkopf kann den Mast dort reissen lassen. Bieg das Gelenk am Mastfuss in mehrere Richtungen und such nach Rissen."],
          ["Alu-Gabelbaum", "Er hält weniger lang als einer aus Carbon. Rechne damit, dass du einen gebrauchten eher ersetzen musst."],
          ["Segel", "Sonne schadet dem Monofilm, der durchsichtigen Folie im Segel. Frag darum, wie es gelagert wurde."],
          ["Garantie", "Beim Board und beim Foil von Starboard und beim Rigg von Severne gilt sie ein Jahr ab Kauf. Bei Board und Rigg gilt sie nur für die erste Besitzerin oder den ersten Besitzer. Für alle drei brauchst du den originalen Kaufbeleg."],
        ],
      },
      {
        heading: "Körpergewicht: Gibt es ein Idealgewicht?",
        texts: [
          "Eine Vorgabe gibt es nicht. Kein Regelbuch nennt ein Mindest- oder Höchstgewicht für Fahrerinnen und Fahrer. An der EM 2021 waren die befragten Männer im Schnitt 183 cm gross und 80 kg schwer, die Frauen 167 cm und 64 kg. Das zeigt eine Studie mit 165 Startenden.",
          "Damals waren die Segel noch grösser. Seit 2025 fahren Männer 8,0 statt 9,0 m² und Frauen 7,3 statt 8,0 m². Die iQFOiL-Klasse wollte damit auch den Druck senken, für iQFOiL stark zuzunehmen. In der U17 wählst du die Segelgrösse nach Gewicht und Können. Eine Tabelle nach Kilo steht nicht im Regelbuch.",
        ],
      },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Welches iQFOiL-Board fahren Jugendliche?", a: "Das iQFOiL 85. Es gilt in der U17 und in der U19, für Mädchen und Jungen gleich. Das iQFOiL 95 ist für die U23 und die Elite.", structured: true },
      { q: "Wie gross und schwer ist ein iQFOiL-Board?", a: "Das iQFOiL 95 ist 220 cm lang, 95 cm breit, hat 196 Liter und wiegt mindestens 11,10 kg. Das iQFOiL 85 ist 215 cm lang, 85 cm breit, hat 153 Liter und wiegt mindestens 11,60 kg.", structured: true },
      { q: "Welche Segelgrössen sind in der U17 und U19 erlaubt?", a: "In der U17 sind es 5,0, 6,0 und 7,0 m², höchstens zwei Grössen pro Event. In der U19 fahren die Männer 8,0 m² und die Frauen 7,3 m².", structured: true },
      { q: "Kann ich mein Juniorset aus der U17 in der U19 weiterfahren?", a: "Teilweise. Board, Finne, Fuselage und Heckflügel bleiben, der Foilmast nur, wenn er aus Carbon ist. Neu brauchst du den Frontflügel 900, das grössere Segel, den 490er-Mast und die Verlängerung. Der Gabelbaum 170–220 ist in der U19 nicht erlaubt.", structured: true },
      { q: "Ist ein Foilmast aus Alu im iQFOiL noch erlaubt?", a: "An Regatten nach den Klassenregeln nicht mehr. In der U17 gilt der Carbonmast seit 2025, in der U19 schon länger. Ohne Regatten kannst du einen Alumast weiterfahren.", structured: true },
      { q: "Darf ich mit einem gebrauchten Foil an Regatten starten?", a: "Ja, wenn daran nur geändert wurde, was das Regelbuch erlaubt. Es muss alle QR-Kleber tragen, und grössere Reparaturen müssen bewilligt sein. Bei der Elite kann die Regatta dazu ein Zertifikat verlangen. Auch ältere Foils können eines bekommen.", structured: true },
      { q: "Lohnt sich iQFOiL-Material ohne Regatten?", a: "Es ist für Rennen gebaut. Willst du bei wenig Wind foilen und windsurfen, rät das surf Magazin eher zu einem grossen Slalom- oder Freerideboard. Der Finnenkasten muss aber für ein Foil verstärkt sein («foil ready»). Sonst kann er brechen.", structured: true },
      { q: "Was kostet ein iQFOiL-Board?", a: "Hier stehen keine Preise, weil sie sich ändern. Die iQFOiL-Klasse veröffentlicht eine Preisliste für Elite und Youth, der Link steht bei den Quellen. Segel und Mast der U17 fehlen dort. Die Preise darin sind ohne Mehrwertsteuer und Transport.", structured: false },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "World Sailing: Klassenregeln Youth und Junior 2026 (PDF, Englisch)", href: HREF.youthRules },
      { label: "World Sailing: Klassenregeln der Elite ab Januar 2027 (PDF, Englisch)", href: HREF.seniorRules },
      { label: "iQFOiL Youth & Junior Class: Ausschreibung Torbole 2027 (PDF, Englisch)", href: HREF.torbole },
      { label: "World Sailing: Foil-Zertifikate an der WM 2027 (PDF, Englisch)", href: HREF.certificates },
      { label: "iQFOiL Class: Suche «Find your foil» auf der Technikseite (Englisch)", href: HREF.foilSearch },
      { label: "iQFOiL Class: Liste der geprüften Frontflügel vom November 2026 (PDF, Englisch)", href: HREF.frontWings },
      { label: "iQFOiL Class: Hinweise zu Schliff und Reparatur (PDF, Englisch)", href: HREF.foilGuidance },
      { label: "iQFOiL Class: Fragen und Antworten zum Zertifikat (PDF, Englisch)", href: HREF.foilQuestions },
      { label: "World Sailing: Klassenbericht 2025 (PDF, Englisch)", href: HREF.report },
      { label: "World Sailing: Klassenbericht 2024 (PDF, Englisch)", href: HREF.report2024 },
      { label: "iQFOiL Class: Protokoll vom November 2026 (PDF, Englisch)", href: HREF.minutesClass },
      { label: "iQFOiL Youth & Junior Class: Protokoll vom Dezember 2026 (PDF, Englisch)", href: HREF.minutesYouth2026 },
      { label: "iQFOiL Youth & Junior Class: Protokoll vom Dezember 2025 (PDF, Englisch)", href: HREF.minutesYouth2025 },
      { label: "iQFOiL Youth & Junior Class: Protokoll vom April 2024 (PDF, Englisch)", href: HREF.minutesYouth2024 },
      { label: "iQFOiL Class: Preisliste 2025 (PDF, Englisch)", href: HREF.prices },
      { label: "Starboard: iQFOiL 95 (Englisch)", href: HREF.board95 },
      { label: "Starboard: iQFOiL 85 und Juniorset (Englisch)", href: HREF.board85 },
      { label: "Starboard: iQFOiL 85 S2A (Englisch)", href: HREF.s2a },
      { label: "iQFOiL Class: Teile mit dem Logo anderer Marken (PDF, Englisch)", href: HREF.whiteLabel },
      { label: "windfoilen.nl: Foils von Starboard ab 2022 (Englisch)", href: HREF.evolution },
      { label: "Severne: HGO, das Segel der iQFOiL-Klasse (Englisch)", href: HREF.hgo },
      { label: "Severne: HyperGlide 4, kein Klassensegel (Englisch)", href: HREF.hyperGlide },
      { label: "Severne: Woher der Name HGO kommt (Englisch)", href: HREF.hgoName },
      { label: "Starboard: Trimmguide zum iQFOiL 85 (PDF, Englisch)", href: HREF.trimming },
      { label: "Starboard: Pflege des Materials (Englisch)", href: HREF.care },
      { label: "Starboard und Severne: Garantie (Englisch)", href: HREF.warranty },
      { label: "Severne: Segel 5,0 bis 7,0 (Englisch)", href: HREF.severne },
      { label: "Patrik: Segel 7,0 bis 8,0 (Englisch)", href: HREF.patrik },
      { label: "Patrik: alle Teile für die iQFOiL-Klasse (Englisch)", href: HREF.patrikClass },
      { label: "BMC Sports Science: Studie zur EM 2021 (Englisch)", href: HREF.study },
      { label: "surf Magazin: Segel im iQFOiL werden kleiner", href: HREF.surfRules },
      { label: "surf Magazin: Kurztest des iQFOiL (Englisch)", href: HREF.surfTest },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "iQFOiL Equipment and Board Dimensions",
    description:
      "Which board, sail and foil do junior, youth and senior iQFOiL sailors use? Board dimensions and weight, sail sizes and a checklist for used equipment.",
    name: "iQFOiL equipment",
    parent: "What is iQFOiL?",
    heading: "iQFOiL EQUIPMENT FOR U17, U19 AND ADULTS",
    lead: "iQFOiL has two boards. The iQFOiL 95 for U23 and seniors is 220 cm long, 95 cm wide and has 196 litres. The iQFOiL 85 for juniors (U17) and youth sailors (U19) is 215 cm long, 85 cm wide and has 153 litres. From U19 on the foil is the same for everyone, and in the U17 only the front wing is smaller. Here are all the parts with their sizes, and what to check on used equipment.",
    sections: [
      {
        heading: "Equipment by division",
        texts: [
          "The rule book calls the U17 Junior and the U19 Youth. Seniors are the adults, and the U23 use the same equipment. You race with either the foil or the fin. The notice of race or the sailing instructions say which. For each event you may register one of each part, plus both fuselages. The U17 may add a second sail and a second mast. The [iQFOiL rules](/iqfoil/rules) have more on the senior equipment.",
        ],
        table: {
          head: ["Part", "Junior U17", "Youth U19", "U23 and senior"],
          rows: [
            ["Board", "iQFOiL 85", "iQFOiL 85", "iQFOiL 95"],
            ["Sail, men (m²)", "5.0 / 6.0 / 7.0", "8.0", "8.0"],
            ["Sail, women (m²)", "5.0 / 6.0 / 7.0", "7.3", "7.3"],
            ["Mast (cm)", "460", "490", "490"],
            ["Boom (cm)", `Aluminium ${to(170, 220)} or ${to(186, 236)}`, `Aluminium ${to(186, 236)}`, `Carbon ${to(210, 250)}`],
            ["Fin, men (cm)", "56", "56", "68"],
            ["Fin, women (cm)", "56", "56", "66"],
            ["Front wing (cm²)", "800", "900", "900"],
            ["Tail wing (cm²)", "255 (−2°)", "255 (−2°)", "255 (−2°)"],
            ["Foil mast (cm)", "95", "95", "95"],
            ["Fuselage (cm)", "95 plus or 115 plus", "95 plus or 115 plus", "95 plus or 115 plus"],
            ["Foot straps", "4 to 8", "4 to 8", "2 to 8"],
            ["Harness, at most (kg)", "2.5", "2.5", "4"],
          ],
          note: "In the U17 girls and boys use the same equipment. Everyone also needs a 36 cm mast extension and a mast base. Based on the youth and junior class rules dated 6 May 2026 and the senior class rules that apply from 1 January 2027.",
        },
      },
      {
        heading: "Which division are you in?",
        texts: [
          "Your age on 31 December of the competition year counts. So take the competition year and subtract your birth year. According to the rule book, younger sailors may also enter a higher division, but then with the equipment of that division. The notice of race always has the final say.",
          "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. I raced in the U17 in 2023 and in the U19 in 2025. The next regattas are in the [iQFOiL calendar](/iqfoil/calendar).",
        ],
        table: {
          head: ["Division", "Age on 31 December", "Birth years for 2027"],
          rows: [
            ["U15", "14 at most", "2013 or later"],
            ["U17", "16 at most", "2011 or later"],
            ["U19", "18 at most", "2009 or later"],
            ["U23", "22 at most", "2005 or later"],
          ],
          note: "Birth years from the notice of race for the 2027 International Games in Torbole. The U15s only have a ranking of their own. They race with the U17s and use the same equipment.",
        },
      },
      {
        heading: "iQFOiL board dimensions, volume and weight",
        texts: [
          "The smaller board is not the lighter one. The iQFOiL 85 has to weigh at least 11.60 kg, the iQFOiL 95 only 11.10 kg. That is the weight when dry and without foot straps. When wet and with straps, the minimum is 12.15 and 11.65 kg.",
          "In iQFOiL you do not choose the board by your weight. For other boards, use the chart for [windsurf board size](/windsurfing/board-size).",
        ],
        table: {
          head: ["Detail", "iQFOiL 85", "iQFOiL 95"],
          rows: [
            ["For", "U17 and U19", "U23 and senior"],
            ["Length", "215 cm", "220 cm"],
            ["Width", "85 cm", "95 cm"],
            ["Volume", "153 l", "196 l"],
            ["Thickness", "15.3 cm", "16 cm"],
            ["Tail width", "73.7 cm", "85.6 cm"],
            ["Minimum weight", "11.60 kg", "11.10 kg"],
            ["Construction", "Wood, glass, carbon", "Carbon sandwich"],
          ],
          note: "Dimensions from the maker Starboard, minimum weight from the class rules. For the 95, Starboard states 11.25 kg with a tolerance of 150 g. It gives no weight for the 85 yet. The maker Patrik gives 150 litres for its 85.",
        },
      },
      {
        heading: "Sail sizes and masts",
        texts: [
          "In the U17 you may register two sail sizes for an event, plus a second mast. From the U19 on you have one size, whatever the wind. In normal windsurfing the [sail size](/windsurfing/sail-size) depends on your weight and the wind.",
        ],
        table: {
          head: ["Sail", "Luff", "Boom", "Mast"],
          rows: [
            ["5.0 m²", "432 cm", "172 cm", "430"],
            ["6.0 m²", "464 cm", "188 cm", "460"],
            ["7.0 m²", "488 cm", "204 cm", "460"],
            ["7.3 m²", "502 cm", "212 cm", "490"],
            ["8.0 m²", "522 cm", "220 cm", "490"],
          ],
          note: "The luff is the side of the sail along the mast. Figures for 5.0 to 7.0 m² from the sail maker Severne, for 7.3 and 8.0 m² from Patrik. Take care with the 5.0: Severne lists a 430 mast, but the class rules only list the 460 for the U17. Before you buy a mast for it, check with the iQFOiL Youth & Junior Class, the association for these divisions.",
        },
      },
      {
        heading: "What you keep as you move up",
        texts: [
          "When you move up to the U19, you keep the board. When you move up to the adults, you keep the foil, sail and mast. Only adults need the iQFOiL 95, the 66 or 68 cm fin and the carbon boom.",
          "At regattas under the class rules you can race the iQFOiL 85 until the end of the year in which you turn 18. The front wing 800 and the sails up to 7.0 m² are allowed until the end of the year in which you turn 16.",
        ],
        table: {
          head: ["Step", "You keep", "You need"],
          rows: [
            ["U17 to U19", "Board, fin, carbon foil mast, fuselage, tail wing", "Sail, mast, extension, front wing 900"],
            ["U19 to senior", "Foil, sail, mast, extension", "Board 95, fin, carbon boom"],
          ],
          note: "Worked out by comparing the two rule books. The 186–236 aluminium boom is allowed in the U17 and U19, the 170–220 only in the U17.",
        },
        points: [
          ["Boom for the U17", "You may register only one per event. The 5.0 needs 172 cm, so the 186–236 is too long for it. If you race the 5.0 together with the 6.0 or 7.0, you need the 170–220. For the 6.0 and 7.0 alone, the 186–236 also fits, and you keep it in the U19."],
          ["Extension", "U17 sailors use a thin mast (RDM). From the U19 on it is thicker (SDM), so the old extension no longer fits."],
          ["Carbon boom", "It is not allowed for racing in the U19. A proposal to change that was rejected in December 2026."],
        ],
      },
      {
        heading: "The foil: numbers and material",
        texts: [
          "The foil consists of the mast, front wing, fuselage and tail wing. For the wings the number is the area in cm², for the mast and fuselage it is the length in cm. The mast and wings are made of carbon, the fuselage is metal. The [foil glossary](/foil-glossar) explains words you do not know.",
        ],
        points: [
          ["Front wing 800 or 900", "In the U17 only the 800 is allowed, from U19 on only the 900."],
          ["Fuselage 115 plus or 95 plus", "The fuselage is the bar between the two wings. One is enough, and you may register both. According to Starboard, the long one is for racing upwind and back down. The short one is for strong wind, for racing across the wind and for long races."],
          ["Tail wing spacers (shims)", "These thin wedges set the angle of the tail wing and with it the lift. Five are allowed, from −1 to +1 degree. The Starboard sets also contain −1.5 and −2 degrees. These two are not in the rule book. The −2 degrees of the 255 tail wing are built in and allowed."],
        ],
      },
      {
        heading: "Buying used iQFOiL equipment: for racing",
        texts: [
          "At regattas under the class rules, every part has to match the rule book. National series can allow more, and the notice of race tells you. If you only sail for fun, these points do not matter.",
        ],
        points: [
          ["Manufacturers", "The board, fin, foil, mast, extension, mast base, boom, sail and battens have to come from a licensed manufacturer. The 2025 class report lists Starboard and Patrik for boards, and Severne and Patrik for sails. The 2024 report lists Starboard and Patrik for foils, and Severne and Patrik for masts and booms. The fins in the class price list are from the brand Drake. The class lets other brands offer iQFOiL parts under their own logo. You are free to choose foot straps and harness lines. When wet, all the straps with their fittings have to weigh at least 350 g."],
          ["Easy to mix up", "The same brand and size are not enough. The rule book only lists the “95 plus” and “115 plus” fuselages and the 255 tail wing with −2 degrees. There are older fuselages without “plus”. Since 2022 Starboard has also sold foils called Evolution, including ones with an 800 or 900 front wing. Severne's HyperGlide 4 also comes in 7.0 and 8.0, but it is not a class sail. The Severne class sails are called HGO, FGO or iQFOiL. HGO stands for “HyperGlide Olympics”. Go by the QR sticker."],
          ["Old parts", "Aluminium foil masts have not been allowed in any division since 2025. The men's 9.0 sail and the 530 mast are out as well. Since 2025 women in the U19 and senior divisions have used the 7.3, so a used 8.0 is no longer right for them. There is an old and a reinforced new version of the 7.0. Both are allowed."],
          ["iQFOiL 85 S2A", "This board has a second fin box in the middle. Starboard says it may be used at all youth and junior regattas. The rule book does not mention it separately. So check with the iQFOiL Youth & Junior Class before you buy."],
          ["QR stickers", "The maker puts a World Sailing QR sticker on each part: board, fin, foil mast, both wings, fuselage, mast, boom and sail. On the sail it is at the bottom near the mast. For racing, do not buy a part that never had one. If a sticker was lost, the technical committee of the class association can confirm that part in writing. Without a sticker you get penalty points at the International Games. Inspectors scan the sticker and see who the part is registered to. Ask about that too."],
          ["Foil certificate", "It confirms that a part met the criteria on the day it was checked. If the part is altered or repaired later, the certificate can become invalid. From 2027 a senior event can require one for the foil mast, front wing and tail wing. At the 2027 Worlds it is mandatory. The “Find your foil” search on the iQFOiL Class website shows whether a part has passed. The link is in the sources. Search by serial number first and then by the number on the QR sticker. Sometimes only one of them is recorded. “Pass” means it passed, and a part with “No pass” gets no certificate. Foil masts and tail wings have failed too. If you cannot find the part there, it has probably not been checked yet."],
          ["Serial numbers", "Ask for photos of all numbers. Any senior event can require them to be clearly legible on the foil mast, front wing and tail wing. Without a legible number there is no certificate for the 2027 Worlds. The front wing has a three-digit number and a longer one. In the class list, the first two digits of the longer one show the year. 25 means 2025."],
          ["Repairs", "Ask to see the written approval, plus photos of the damage and the repair. Without approval, only small damage to the board, foil and fin may be repaired. That means under 20 cm long on the board, and under 10 × 10 mm on the foil and fin. Any repair to the foil box, the mast or a carbon boom needs approval. A repaired sail does not, as long as its shape, function and look are unchanged."],
          ["Sanding and coating", "For maintenance, only the paint on the foil and fin may be sanded. If sanding has exposed the carbon, the part is no longer allowed for racing. The base of the foil mast is an exception: the sides that fit into the foil box may be sanded. A new coating is only allowed as part of a permitted repair. For the board, the only maintenance the rule book lists is cleaning. Carbon can also show through wear. There are no fixed limits for that yet."],
          ["Board weight", "If a board is too light, lead weights are fitted, 200 g at most. Lead fitted at the factory has to stay on."],
          ["Sail number", "You usually need your national letters and your own sail number. At championships and at the 2027 International Games you also need the national flag and class insignia. Seniors need them at other major regattas too. The rule book does not ask for the flag and insignia on the 5.0 and 6.0."],
        ],
      },
      {
        heading: "Buying used iQFOiL equipment: the condition",
        texts: [
          "These points matter even if you do not race. How to check a used board is explained under [windsurf board size](/windsurfing/board-size).",
        ],
        points: [
          ["Screws", "Ask the seller to take the foil apart. If it is not rinsed and taken apart after sailing, the screws can corrode and get stuck."],
          ["Fuselage", "It has to be straight. The iQFOiL Class checks it at events with a jig and allows a deviation of 2 mm at most at the tail. Three failed at the 2026 Worlds in Weymouth. On older ones, look for corrosion too."],
          ["Underside of the iQFOiL 85", "Press the underside with your hand in several places and feel for soft spots. According to the minutes of the iQFOiL Youth & Junior Class from December 2025, earlier youth boards had a soft underside. The class considers this fixed on newer ones."],
          ["Mast and mast base", "Look at the spot where the boom sits. A boom head that is closed too tightly can crack the mast there. Bend the joint of the mast base in several directions and look for cracks."],
          ["Aluminium boom", "It does not last as long as a carbon one. Expect to replace a used one sooner."],
          ["Sail", "Sun damages monofilm, the clear film in the sail. So ask how the sail was stored."],
          ["Warranty", "For the Starboard board and foil and the Severne rig it lasts one year from purchase. For the board and rig it only covers the first owner. For all three you need the original proof of purchase."],
        ],
      },
      {
        heading: "Body weight: is there an ideal weight?",
        texts: [
          "The iQFOiL Class sets no ideal weight. Neither rule book gives a minimum or maximum for sailors. At the 2021 Europeans the men surveyed were 183 cm tall and weighed 80 kg on average, the women 167 cm and 64 kg. That comes from a study of 165 competitors.",
          "The sails were still larger then. Since 2025 men have used 8.0 instead of 9.0 m² and women 7.3 instead of 8.0 m². With the smaller sails, the class also wanted to reduce the pressure to gain a lot of weight for iQFOiL. In the U17 you choose the sail size by weight and skill. The rule book has no chart by body weight.",
        ],
      },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "Which iQFOiL board do young riders use?", a: "The iQFOiL 85. It is used in the U17 and the U19, by girls and boys alike. The iQFOiL 95 is for the U23 and seniors.", structured: true },
      { q: "What are the dimensions and weight of an iQFOiL board?", a: "The iQFOiL 95 is 220 cm long, 95 cm wide, has 196 litres and weighs at least 11.10 kg. The iQFOiL 85 is 215 cm long, 85 cm wide, has 153 litres and weighs at least 11.60 kg.", structured: true },
      { q: "Which sail sizes are allowed in the U17 and U19?", a: "In the U17 they are 5.0, 6.0 and 7.0 m², with two sizes at most per event. In the U19 the men use 8.0 m² and the women 7.3 m².", structured: true },
      { q: "Can I keep using my junior set (U17) in the U19?", a: "Partly. You keep the board, fin, fuselage and tail wing, and the foil mast only if it is carbon. You have to buy the front wing 900, the larger sail, the 490 mast and a new extension. The 170–220 boom is not allowed in the U19.", structured: true },
      { q: "Is an aluminium foil mast still allowed in iQFOiL?", a: "Not at regattas under the class rules. The carbon mast has been the rule in the U17 since 2025, and in the U19 for longer. If you do not race, you can keep using an aluminium mast.", structured: true },
      { q: "Can I race with a used iQFOiL foil?", a: "Yes, if it has only been changed in ways the rule book allows. It has to carry all its QR stickers, and larger repairs must have been approved. Senior events can also require a certificate. Older foils can still get one.", structured: true },
      { q: "Is iQFOiL equipment worth it if I do not race?", a: "It is built for racing. The German surf Magazin recommends a large slalom or freeride board if you want to foil and windsurf in light wind. But its fin box has to be reinforced for a foil (“foil ready”). Otherwise it can break.", structured: true },
      { q: "How much does an iQFOiL board cost?", a: "There are no prices here because they change. The iQFOiL Class publishes a price list for senior and youth equipment, and the link is in the sources. The U17 sails and mast are not on it. The prices do not include VAT and shipping.", structured: false },
    ],
    moreHeading: "Read more",
    sourcesHeading: "Sources",
    sources: [
      { label: "World Sailing: Youth and Junior Class Rules 2026 (PDF)", href: HREF.youthRules },
      { label: "World Sailing: Senior Class Rules from January 2027 (PDF)", href: HREF.seniorRules },
      { label: "iQFOiL Youth & Junior Class: notice of race Torbole 2027 (PDF)", href: HREF.torbole },
      { label: "World Sailing: foil certificates at the 2027 Worlds (PDF)", href: HREF.certificates },
      { label: "iQFOiL Class: “Find your foil” search on the technical page", href: HREF.foilSearch },
      { label: "iQFOiL Class: list of scanned front wings, November 2026 (PDF)", href: HREF.frontWings },
      { label: "iQFOiL Class: guidance on sanding and repairs (PDF)", href: HREF.foilGuidance },
      { label: "iQFOiL Class: questions and answers on certificates (PDF)", href: HREF.foilQuestions },
      { label: "World Sailing: class report 2025 (PDF)", href: HREF.report },
      { label: "World Sailing: class report 2024 (PDF)", href: HREF.report2024 },
      { label: "iQFOiL Class: minutes from November 2026 (PDF)", href: HREF.minutesClass },
      { label: "iQFOiL Youth & Junior Class: minutes from December 2026 (PDF)", href: HREF.minutesYouth2026 },
      { label: "iQFOiL Youth & Junior Class: minutes from December 2025 (PDF)", href: HREF.minutesYouth2025 },
      { label: "iQFOiL Youth & Junior Class: minutes from April 2024 (PDF)", href: HREF.minutesYouth2024 },
      { label: "iQFOiL Class: price list 2025 (PDF)", href: HREF.prices },
      { label: "Starboard: iQFOiL 95", href: HREF.board95 },
      { label: "Starboard: iQFOiL 85 and junior set", href: HREF.board85 },
      { label: "Starboard: iQFOiL 85 S2A", href: HREF.s2a },
      { label: "iQFOiL Class: parts under other brands' logos (PDF)", href: HREF.whiteLabel },
      { label: "windfoilen.nl: Starboard foils from 2022", href: HREF.evolution },
      { label: "Severne: HGO, the iQFOiL class sail", href: HREF.hgo },
      { label: "Severne: HyperGlide 4, not a class sail", href: HREF.hyperGlide },
      { label: "Severne: where the name HGO comes from", href: HREF.hgoName },
      { label: "Starboard: trimming guide for the iQFOiL 85 (PDF)", href: HREF.trimming },
      { label: "Starboard: product care", href: HREF.care },
      { label: "Starboard and Severne: warranty", href: HREF.warranty },
      { label: "Severne: 5.0 to 7.0 sails", href: HREF.severne },
      { label: "Patrik: 7.0 to 8.0 sails", href: HREF.patrik },
      { label: "Patrik: all equipment for the iQFOiL Class", href: HREF.patrikClass },
      { label: "BMC Sports Science: study of the 2021 Europeans", href: HREF.study },
      { label: "surf Magazin: smaller sails in iQFOiL", href: HREF.surfRulesEn },
      { label: "surf Magazin: quick check of the iQFOiL", href: HREF.surfTest },
    ],
    updated: "Updated on",
  },
};
