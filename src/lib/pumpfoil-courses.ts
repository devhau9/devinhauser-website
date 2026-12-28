import type { Lang } from "./i18n";

/**
 * Kursseite «Pumpfoil-Kurse Sommer 2027», nur zum Interesse melden.
 *
 * Freigabe Devin, 28.12.2026: veröffentlichen ohne Preis und ohne Buchung.
 * Der Lektionsblock auf /pumpfoil verweist nur hierher.
 *
 * GRUNDLAGE: Texte und Plan der Schul-Vorschau (Stand 10.11.2026). Alle Zeiten
 * sind geplant und noch nicht in Testlektionen gemessen.
 *
 * REGION: Zürichsee, Entscheid Devin 27.12.2026. Ein Steg ist noch nicht
 * zugesagt, darum steht überall «geplant».
 *
 * KEIN ANTWORTVERSPRECHEN: Termine und Preis kommen auf diese Seite. Die
 * E-Mail-Angaben dienen nur der Anfrage, so wie es die Datenschutzerklärung sagt.
 *
 * NICHT BEHAUPTET: genauer Kursort, Preis, Termine, Versicherung, Lehrqualifikation,
 * Bewertungen und ein Lernerfolg. Kein Course-, Event- oder Offer-Markup.
 */
export const COURSES_PATH = "/pumpfoil/kurse";
export const COURSES_UPDATED = "2026-12-28";

type Pair = [title: string, text: string];
type Offer = { title: string; meta: string; text: string; points: string[] };

export type CoursesText = {
  title: string;
  description: string;
  name: string;
  parent: string;
  heading: string;
  lead: string;
  cta: string;
  ctaNote: string;
  statusHeading: string;
  status: Pair[];
  offersHeading: string;
  offersIntro: string;
  offers: Offer[];
  flowHeading: string;
  flowIntro: string;
  flow: Pair[];
  levelsHeading: string;
  levelsIntro: string;
  levels: Pair[];
  needHeading: string;
  need: Pair[];
  safetyHeading: string;
  safety: Pair[];
  aboutHeading: string;
  about: string;
  videoHeading: string;
  video: string;
  faqHeading: string;
  faq: { q: string; a: string }[];
  joinHeading: string;
  join: string[];
  privacyLink: string;
  readHeading: string;
  read: { href: string; label: string }[];
  updated: string;
  mail: { subject: string; body: string[] };
};

export const COURSES_TEXT: Record<Lang, CoursesText> = {
  de: {
    title: "Pumpfoil-Kurse Sommer 2027",
    description:
      "Pumpfoil lernen am Zürichsee mit Devin Hauser: Einzellektionen, geplant für Sommer 2027. Ablauf, Voraussetzungen, Sicherheit und Interesse melden.",
    name: "Pumpfoil-Kurse",
    parent: "Pumpfoil lernen",
    heading: "PUMPFOIL-KURSE SOMMER 2027",
    lead: "Lern Pumpfoilen in einer Einzellektion mit mir. Geplant ist der Start im Sommer 2027 am Zürichsee. Der genaue Ort, der Preis und die Termine sind noch offen. Sobald sie feststehen, findest du sie auf dieser Seite.",
    cta: "Interesse per E-Mail melden",
    ctaNote: "Unverbindlich. Keine Buchung und kein reservierter Platz.",
    statusHeading: "Stand der Planung",
    status: [
      ["Angebot", "Einzellektionen, geplant"],
      ["Start", "geplant im Sommer 2027"],
      ["Region", "Zürichsee, geplant"],
      ["Genauer Ort", "noch offen"],
      ["Preis", "noch offen"],
      ["Buchung", "noch nicht möglich"],
    ],
    offersHeading: "Zwei Lektionen sind geplant",
    offersIntro: "Beide finden eins zu eins statt. So sehe ich jeden Versuch und kann dir sofort sagen, was du ändern kannst.",
    offers: [
      {
        title: "Einstiegslektion",
        meta: "geplant · ca. 90 Minuten vor Ort",
        text: "Für dich, wenn du noch nie oder erst wenige Male auf einem Pumpfoil gestanden bist.",
        points: ["Board, Foil und Sicherheit kennenlernen", "Stand, Absprung und Pumpen an Land üben", "Erste Starts vom Steg versuchen"],
      },
      {
        title: "Technikcoaching",
        meta: "geplant · ca. 60 Minuten vor Ort",
        text: "Für dich, wenn du schon fliegst und länger oder sauberer pumpen willst. Du bringst dein eigenes Material mit.",
        points: ["Ein Ziel, das wir vorher festlegen", "Ich filme dich und wir schauen es zusammen an", "Ein bis zwei klare Punkte zum Weiterüben"],
      },
    ],
    flowHeading: "So läuft die Einstiegslektion ab",
    flowIntro: "Die Zeiten sind geplant und können sich nach den Testlektionen noch ändern.",
    flow: [
      ["Ankommen", "Wir reden kurz über deine Erfahrung und passen Helm und Weste an."],
      ["An Land üben", "Du lernst das Material kennen und übst Stand, Absprung und das Fallen weg vom Foil."],
      ["Ins Wasser ohne Board", "Du testest die Weste und schwimmst selbst zum Steg zurück."],
      ["Starts vom Steg", "Du startest in kurzen Serien und machst dazwischen Pausen. Nach jedem Versuch bekommst du eine Rückmeldung."],
      ["Besprechung", "Wir schauen, was gut ging und was du als Nächstes übst."],
    ],
    levelsHeading: "Wie weit kommst du?",
    levelsIntro: "Das kann ich dir nicht versprechen. Es hängt von deiner Erfahrung, dem Material und dem Wasser ab. Am Anfang fällst du oft, das gehört dazu.",
    levels: [
      ["Sicher im Wasser", "Du fällst seitlich und kommst weg vom Foil wieder hoch."],
      ["Starten und gleiten", "Du landest vom Steg auf dem Board und gleitest ein paar Sekunden."],
      ["Erste Pumps", "Das Board hebt nach dem Start kurz ab."],
      ["Erster Flug", "Du fliegst einige Sekunden und steigst kontrolliert ab."],
    ],
    needHeading: "Was du brauchst",
    need: [
      ["Alter", "Mindestens 18 Jahre, zumindest in der ersten Saison."],
      ["Schwimmen", "Du schwimmst sicher 50 Meter im offenen Wasser."],
      ["Erfahrung", "Du stehst schon auf einem Board, zum Beispiel SUP, Windsurf, Wing, Wakeboard, Snowboard oder Skateboard."],
      ["Fitness", "Pumpen ist kurz, aber sehr anstrengend. Bist du unsicher, frag zuerst deine Ärztin oder deinen Arzt."],
      ["Material", "Für die Einstiegslektion sollen Board, Foil, Helm und Prallschutzweste gestellt werden. Neopren ist noch offen."],
    ],
    safetyHeading: "Sicherheit",
    safety: [
      ["Helm und Prallschutzweste", "Beides ist in jeder Lektion Pflicht."],
      ["Freie Bahn", "Gestartet wird nur, wo keine Badenden und keine Boote sind."],
      ["Wetter", "Passt das Wetter nicht, findet die Lektion nicht statt."],
      ["Du kannst jederzeit aufhören", "Ohne Begründung."],
    ],
    aboutHeading: "Wer dich unterrichtet",
    about: "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Foilen ist mein Alltag, und beim Pumpfoil treibst du das Board nur mit deinem Körper an. Ich zeige dir, was mir selbst geholfen hat.",
    videoHeading: "Schau es dir vorher an",
    video: "In diesem Video zeige ich, wie du Pumpfoilen Schritt für Schritt lernst.",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Kann ich schon buchen?", a: "Nein. Zuerst müssen der Steg, die Versicherung und die Kursbedingungen geklärt sein. Danach stehen Termine und Preise auf dieser Seite." },
      { q: "Was passiert, wenn ich mein Interesse melde?", a: "Ich sehe, wie viele Leute lernen möchten und wann sie Zeit haben. Das hilft mir beim Planen. Du gehst damit keine Verpflichtung ein." },
      { q: "Gibt es Lektionen für Kinder oder Gruppen?", a: "Zum Start nicht geplant. Schreib mir trotzdem, wenn du dir das wünschst. So sehe ich, wie gross das Interesse ist." },
      { q: "Brauche ich Wind oder Wellen?", a: "Nein. Beim Pumpfoil startest du vom Steg und treibst das Board mit deinem Körper an. Am besten ist ruhiges Wasser." },
    ],
    joinHeading: "Interesse melden",
    join: [
      "Schreib mir, ob der Zürichsee für dich passt, welche Erfahrung du hast und wann du Zeit hättest. So kann ich besser planen.",
      "Deine Angaben nutze ich nur für deine Anfrage zu den Kursen. Du kommst in keinen Verteiler, und auf Wunsch lösche ich sie.",
    ],
    privacyLink: "Datenschutzerklärung",
    readHeading: "Bis dahin zum Lesen",
    read: [
      { href: "/pumpfoil", label: "Pumpfoil lernen: Anleitung für Anfänger" },
      { href: "/pumpfoil/spots-schweiz", label: "Pumpfoil-Spots in der Schweiz" },
    ],
    updated: "Stand",
    mail: {
      subject: "Interesse an Pumpfoil-Kursen Sommer 2027",
      body: ["Hallo Devin", "", "ich interessiere mich für deine Pumpfoil-Kurse.", "", "Einstieg oder Technikcoaching: ", "Zürichsee passt für mich (ja/nein): ", "Meine Erfahrung auf dem Wasser oder Board: ", "Wann ich im Sommer Zeit hätte: ", "Ich bin mindestens 18 (ja/nein): ", "", "Gruss"],
    },
  },
  en: {
    title: "Pump Foil Lessons Summer 2027",
    description:
      "Learn to pump foil on Lake Zurich with Devin Hauser: one-to-one lessons planned for summer 2027. How they work, what you need and how to show interest.",
    name: "Pump foil lessons",
    parent: "Learn to pump foil",
    heading: "PUMP FOIL LESSONS SUMMER 2027",
    lead: "Learn to pump foil in a one-to-one lesson with me. I plan to start in summer 2027 on Lake Zurich. The exact spot, the price and the dates are still open. You will find them on this page once they are settled.",
    cta: "Register interest by email",
    ctaNote: "No obligation. This is not a booking and does not reserve a place.",
    statusHeading: "Where the planning stands",
    status: [
      ["Offer", "one-to-one lessons, planned"],
      ["Start", "planned for summer 2027"],
      ["Area", "Lake Zurich, planned"],
      ["Exact spot", "not decided"],
      ["Price", "not decided"],
      ["Booking", "not possible yet"],
    ],
    offersHeading: "Two lessons are planned",
    offersIntro: "Both are one to one. That way I see every attempt and can tell you straight away what to change.",
    offers: [
      {
        title: "Intro lesson",
        meta: "planned · about 90 minutes on site",
        text: "For you if you have never stood on a pump foil, or only a few times.",
        points: ["Get to know the board, the foil and the safety rules", "Practise stance, jump and pumping on land", "Try your first starts from the dock"],
      },
      {
        title: "Technique coaching",
        meta: "planned · about 60 minutes on site",
        text: "For you if you already fly and want to pump longer or more cleanly. You bring your own gear.",
        points: ["One goal that we agree on beforehand", "I film you and we look at it together", "One or two clear points to keep practising"],
      },
    ],
    flowHeading: "How the intro lesson works",
    flowIntro: "The times are planned and may change after the test lessons.",
    flow: [
      ["Arrival", "We talk briefly about your experience and fit your helmet and vest."],
      ["Practice on land", "You get to know the gear and practise your stance, the jump and falling away from the foil."],
      ["Into the water without a board", "You test the vest and swim back to the dock yourself."],
      ["Starts from the dock", "You start in short series with breaks in between. You get feedback after every attempt."],
      ["Debrief", "We look at what went well and what to practise next."],
    ],
    levelsHeading: "How far will you get?",
    levelsIntro: "I can't promise you that. It depends on your experience, the gear and the water. You will fall a lot at first, and that is part of it.",
    levels: [
      ["Safe in the water", "You fall sideways and come up away from the foil."],
      ["Start and glide", "You land on the board from the dock and glide for a few seconds."],
      ["First pumps", "The board lifts briefly after the start."],
      ["First flight", "You fly for a few seconds and get off in control."],
    ],
    needHeading: "What you need",
    need: [
      ["Age", "At least 18, for the first season anyway."],
      ["Swimming", "You can safely swim 50 metres in open water."],
      ["Experience", "You already ride some kind of board, such as SUP, windsurf, wing, wakeboard, snowboard or skateboard."],
      ["Fitness", "Pumping is short but very intense. If you are unsure, ask your doctor first."],
      ["Gear", "For the intro lesson, the plan is to provide board, foil, helmet and impact vest. Wetsuits are not decided yet."],
    ],
    safetyHeading: "Safety",
    safety: [
      ["Helmet and impact vest", "Both are compulsory in every lesson."],
      ["Clear water", "You only start where there are no swimmers and no boats."],
      ["Weather", "If the weather isn't right, the lesson doesn't take place."],
      ["You can stop at any time", "No reason needed."],
    ],
    aboutHeading: "Who teaches you",
    about: "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. Foiling is part of my everyday life, and on a pump foil you drive the board with nothing but your body. I will show you what helped me.",
    videoHeading: "Take a look first",
    video: "In this video I show you how to learn pump foiling step by step.",
    faqHeading: "Common questions",
    faq: [
      { q: "Can I book already?", a: "No. The dock, insurance and terms have to be settled first. After that, dates and prices will be on this page." },
      { q: "What happens when I register my interest?", a: "I can see how many people want to learn and when they have time. That helps me plan. You are not committing to anything." },
      { q: "Are there lessons for children or groups?", a: "Not planned for the start. Write to me anyway if you would like that, so I can see how much interest there is." },
      { q: "Do I need wind or waves?", a: "No. On a pump foil you start from a dock and drive the board with your body. Calm water is best." },
    ],
    joinHeading: "Register your interest",
    join: [
      "Tell me whether Lake Zurich works for you, what experience you have and when you would be free. That helps me plan.",
      "I only use your details for your enquiry about the lessons. You are not added to a mailing list, and I will delete them if you ask.",
    ],
    privacyLink: "Privacy policy",
    readHeading: "Something to read until then",
    read: [
      { href: "/pumpfoil", label: "Learn to pump foil: a beginner's guide" },
      { href: "/pumpfoil/spots-schweiz", label: "Pump foil spots in Switzerland" },
    ],
    updated: "As of",
    mail: {
      subject: "Interest in pump foil lessons summer 2027",
      body: ["Hi Devin,", "", "I'm interested in your pump foil lessons.", "", "Intro lesson or technique coaching: ", "Lake Zurich works for me (yes/no): ", "My experience on water or boards: ", "When I'd be free in summer: ", "I'm at least 18 (yes/no): ", "", "Best regards"],
    },
  },
};

export function coursesMailto(email: string, lang: Lang): string {
  const { subject, body } = COURSES_TEXT[lang].mail;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.join("\n"))}`;
}
