import type { GuidePhotoData } from "./guide";

/**
 * Fotos der Lernseiten (seit 28.12.2026). Alle stammen aus den eigenen Alben
 * unter /media und sind für diese Website freigegeben (Rechteklasse
 * «licensed-use», docs/media-library.md). Darum gilt hier wie im Album:
 * Credit immer sichtbar, kein ImageObject, keine Bild-Sitemap, kein
 * Vorschaubild für geteilte Links. tests/guide-links.test.ts prüft Credit und
 * Dateigrösse gegen das Album.
 *
 * Personen stehen nur dort mit Namen, wo Segelnummer oder Name im Bild zu sehen
 * sind oder das Album sie nennt.
 */
const photo = (
  file: string,
  source: string,
  credit: string,
  text: { alt: [de: string, en: string]; caption: [de: string, en: string] },
  [width, height]: [number, number] = [1200, 800],
): GuidePhotoData => ({
  src: `/images/guides/${file}.webp`,
  width,
  height,
  alt: { de: text.alt[0], en: text.alt[1] },
  caption: { de: text.caption[0], en: text.caption[1] },
  credit,
  source: `/media/${source}.jpg`,
});

const MEIER = "Photo: Tobias Meier";
const SAILING_ENERGY = "© Sailing Energy";

export const GUIDE_PHOTOS = {
  foilUpsideDown: photo("foil-mast-and-wings-cremia-2026", "cremia-2026/2026-06-27_cremia_wingfoil_005", MEIER, {
    alt: [
      "Fahrer steht im Wasser neben einem umgedrehten Foilboard, Mast und zwei Flügel ragen in die Luft",
      "Rider standing in the water next to an upturned foil board, the mast and two wings sticking up into the air",
    ],
    caption: [
      "Das Board liegt verkehrt herum im Wasser. So siehst du das ganze Foil: den Mast und oben die beiden Flügel.",
      "The board is lying upside down in the water. That lets you see the whole foil: the mast and, at the top, both wings.",
    ],
  }),
  devinFoiling: photo("devin-hauser-foiling-lanzarote-2026", "lanzarote-2026/2026-02-07_lanzarote_iqfoil_001", SAILING_ENERGY, {
    alt: [
      "Devin Hauser foilt vor Lanzarote, das Board ist in der Luft, der Foilmast schneidet durchs Wasser",
      "Devin Hauser foiling off Lanzarote, the board in the air and the foil mast cutting through the water",
    ],
    caption: [
      "Ich auf dem Foil vor Lanzarote, Februar 2026. Das Board ist in der Luft, nur das Foil ist noch im Wasser.",
      "Me on the foil off Lanzarote, February 2026. The board is in the air, and only the foil is still in the water.",
    ],
  }),
  windfoil: photo("windfoil-cremia-2026", "cremia-2026/2026-06-27_cremia_wingfoil_003", MEIER, {
    alt: [
      "Windfoiler steht aufrecht auf einem blauen Board, das über dem Wasser schwebt, hinten ist der Foilmast zu sehen",
      "Windfoiler standing upright on a blue board hovering above the water, with the foil mast visible at the back",
    ],
    caption: [
      "Windfoilen: Das Segel steht vor dem Fahrer auf dem Board, der Mast des Foils sitzt hinten.",
      "Windfoiling: the sail is in front of the rider, and the foil mast is at the back of the board.",
    ],
  }),
  wingNeutral: photo("wingfoil-neutral-wing-cremia-2026", "cremia-2026/2026-06-27_cremia_wingfoil_008", MEIER, {
    alt: [
      "Wingfoiler steht auf dem Foil und hält den Wing mit einer Hand waagrecht neben sich",
      "Wingfoiler up on the foil, holding the wing level to one side with one hand",
    ],
    caption: [
      "Neutral: Der Wing hängt nur an einer Hand und zieht kaum. Dieses Gefühl übst du zuerst an Land.",
      "Neutral: the wing hangs from one hand and barely pulls. Get this feeling on land first.",
    ],
  }),
  carryWingAndBoard: photo("carrying-wing-and-board-cremia-2026", "cremia-2026/2026-06-27_cremia_wingfoil_012", MEIER, {
    alt: [
      "Fahrer geht über den Strand, den Wing über dem Kopf und ein oranges Board unter dem Arm",
      "Rider walking across the beach with the wing overhead and an orange board under one arm",
    ],
    caption: [
      "So bleiben Wing und Board getrennt: der Wing in der einen Hand, das Board unter dem anderen Arm.",
      "Keeping wing and board apart: the wing in one hand, the board under the other arm.",
    ],
  }),
  wingfoil: photo("wingfoil-cremia-2026", "cremia-2026/2026-06-27_cremia_wingfoil_001", MEIER, {
    alt: [
      "Wingfoiler lehnt sich weit nach hinten und hält einen weiss-pinken Wing, das Board ist in der Luft",
      "Wingfoiler leaning well back while holding a white and pink wing, the board up in the air",
    ],
    caption: ["Wingfoil: Du hältst den Wing frei in den Händen.", "Wingfoil: you hold the wing freely in your hands."],
  }),
  windfoilRedSail: photo("windfoil-red-sail-cremia-2026", "cremia-2026/2026-06-27_cremia_wingfoil_002", MEIER, {
    alt: [
      "Windfoiler mit rotem Segel auf dem Comersee, dahinter ein Dorf am anderen Ufer",
      "Windfoiler with a red sail on Lake Como, with a village on the far shore behind",
    ],
    caption: ["Windfoil: Das Segel ist mit dem Board verbunden.", "Windfoil: the sail is attached to the board."],
  }),
  markRounding: photo("iqfoil-mark-lanzarote-2026", "lanzarote-games-2026/2026-12-12_lanzarote_iqfoil_004", "© Sailing Energy / iQfoil Class", {
    alt: [
      "Devin Hauser foilt dicht an einer gelben Bahnmarke vorbei, die Unterseite des Boards und der Foilmast sind zu sehen",
      "Devin Hauser foiling close past a yellow mark, the underside of the board and the foil mast showing",
    ],
    caption: [
      "Ich an der Bahnmarke vor Lanzarote, Dezember 2026. Das ganze Board ist in der Luft, nur das Foil ist noch im Wasser.",
      "Me at the mark off Lanzarote, December 2026. The whole board is in the air, and only the foil is still in the water.",
    ],
  }),
  raceStart: photo("iqfoil-start-cadiz-2026", "cadiz-2026/2026-03-10_cadiz_iqfoil_014", SAILING_ENERGY, {
    alt: [
      "Dichte Startlinie mit iQFOiL-Segeln aus vielen Nationen, dahinter Hafenkräne",
      "Tight start line of iQFOiL sails from many nations, with harbour cranes behind",
    ],
    caption: [
      "Start an den iQFOiL Games in Cádiz, März 2026: Alle fahren gleichzeitig los.",
      "A start at the iQFOiL Games in Cádiz, March 2026: everyone sets off at the same time.",
    ],
  }),
  riggingArea: photo(
    "iqfoil-rigging-area-silvaplana-2024",
    "silvaplana-worlds-2024/2024-08-20_silvaplana_iqfoil_005",
    SAILING_ENERGY,
    {
      alt: [
        "Luftaufnahme einer Wiese mit vielen gleichen roten iQFOiL-Segeln und blauen Boards",
        "Aerial view of a meadow covered with matching red iQFOiL sails and blue boards",
      ],
      caption: [
        "Einheitsklasse von oben: die Riggfläche an der U23-WM in Silvaplana 2024.",
        "One design from above: the rigging area at the 2024 U23 Worlds in Silvaplana.",
      ],
    },
    // Sehr detailreich, darum etwas kleiner als die anderen.
    [1000, 749],
  ),
  carryRig: photo("carrying-windsurf-rig-silvaplana-2025", "silvaplana-2025/2025-08-19_silvaplana_iqfoil_015", SAILING_ENERGY, {
    alt: [
      "Fahrer trägt ein Rigg mit Mast, Segel und Gabelbaum über dem Kopf am Ufer des Silvaplanersees",
      "Sailor carrying a rig with mast, sail and boom overhead on the shore of Lake Silvaplana",
    ],
    caption: [
      "Mast, Segel und Gabelbaum zusammen heissen Rigg. Das hier ist ein Rennsegel, deins ist am Anfang viel kleiner.",
      "Mast, sail and boom together are called the rig. This is a racing sail. Yours will be much smaller at first.",
    ],
  }),
  beforeStart: photo(
    "devin-hauser-before-start-silvaplana-2026",
    "silvaplana-sm-2026/2026-08-29_silvaplana_iqfoil_001",
    "Photo: Luca Fumagalli",
    {
      alt: [
        "Devin Hauser steht lachend auf seinem Board mit dem Segel SUI 134, dahinter Berge und das Startboot",
        "Devin Hauser standing on his board and laughing, sail number SUI 134, with mountains and the start boat behind",
      ],
      caption: [
        "Ich vor dem Start an der Schweizermeisterschaft in Silvaplana, August 2026. Ohne Tempo schwimmt auch ein Foilboard.",
        "Me before the start at the Swiss Championship in Silvaplana, August 2026. Without speed, a foil board floats like any other.",
      ],
    },
  ),
  harnessLine: photo("windsurf-harness-line-silvaplana-2025", "silvaplana-2025/2025-08-19_silvaplana_iqfoil_006", SAILING_ENERGY, {
    alt: [
      "Devin Hauser hängt im Trapez, der Tampen spannt sich zwischen Gabelbaum und Haken, das Board ist auf dem Foil",
      "Devin Hauser hanging in the harness, the line tight between boom and hook, the board up on the foil",
    ],
    caption: [
      "Ich eingehakt auf dem Silvaplanersee: Der Tampen führt vom Gabelbaum zum Haken am Trapez, die Arme bleiben gestreckt.",
      "Me hooked in on Lake Silvaplana: the line runs from the boom to the harness hook, and the arms stay straight.",
    ],
  }),
  notPlaning: photo("foiling-not-planing-silvaplana-2025", "silvaplana-2025/2025-08-19_silvaplana_iqfoil_007", SAILING_ENERGY, {
    alt: [
      "Devin Hauser foilt mit Tempo über den Silvaplanersee, das Board schwebt über dem Wasser, der Hintergrund ist verwischt",
      "Devin Hauser foiling at speed across Lake Silvaplana, the board clear of the water and the background blurred",
    ],
    caption: [
      "Das ist kein Gleiten mehr: Auf dem Foil berührt das Board das Wasser nicht.",
      "This is no longer planing: on a foil the board does not touch the water.",
    ],
  }),
  lakeSilvaplana: photo(
    "lake-silvaplana-regatta-2025",
    "silvaplana-2025/2025-08-19_silvaplana_iqfoil_013",
    SAILING_ENERGY,
    {
      alt: [
        "Fünf iQFOiL-Segel auf dem türkisen Silvaplanersee, dahinter bewaldete Berge",
        "Five iQFOiL sails on turquoise Lake Silvaplana with forested mountains behind",
      ],
      caption: [
        "Blick über den Silvaplanersee während einer iQFOiL-Regatta, August 2025.",
        "View across Lake Silvaplana during an iQFOiL regatta, August 2025.",
      ],
    },
    [1200, 899],
  ),
} satisfies Record<string, GuidePhotoData>;
