/**
 * Meta-Beschreibung auf höchstens `max` Zeichen kürzen.
 *
 * Google zeigt in den Ergebnissen rund 150–160 Zeichen; was darüber liegt,
 * wird mitten im Wort abgeschnitten (gemessen 31.10.2026: Albumtexte bis 336
 * Zeichen, Startseite 200). Gekürzt wird nur die Meta-Angabe, der Text auf der
 * Seite bleibt vollständig. Bevorzugt an Satzende, sonst an einer Wortgrenze
 * mit «…».
 *
 * KORREKTUR 23.12.2026: Ein Satz endet nur an einem Satzzeichen MIT Leerraum
 * danach. Vorher galt auch der Punkt in «www.devinhauser.com» als Satzgrenze,
 * und der Text davor ging verloren — die englische Datenschutzseite stand mit
 * «com — how Devin Hauser collects …» live. Eine Ordnungszahl («19. bis 24.
 * August») beendet ebenfalls keinen Satz.
 *
 * Eigene Datei ohne Importe, damit `node --test` sie direkt laden kann.
 */
export function metaDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  let end = 0;
  for (const match of clean.matchAll(/(?<!\d)[.!?](?=\s)|\d{4}\.(?=\s)/g)) {
    const next = match.index + match[0].length;
    if (next > max) break;
    end = next;
  }
  if (end >= 70) return clean.slice(0, end);
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—–-]+$/, "")}…`;
}
