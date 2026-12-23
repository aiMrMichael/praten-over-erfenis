// Maakt van een bron in downloads/ één los HTML-bestand: logo, icoon en lettertypen zitten erin.
// Zo werkt de download zonder internet en haalt hij niets op bij derden.
// Gebruikt door de downloadroute van de site en door `npm run download`.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.cwd(); // altijd de projectmap: Astro en npm starten daar
const lees = (p) => readFileSync(resolve(ROOT, p));
const dataUrl = (p, type) => `data:${type};base64,${lees(p).toString('base64')}`;

const FONTS = [
  ['Titillium Web', 400, 'titillium-web-latin-400-normal'], ['Titillium Web', 700, 'titillium-web-latin-700-normal'],
  ['Barlow', 400, 'barlow-latin-400-normal'], ['Barlow', 600, 'barlow-latin-600-normal'], ['Barlow', 700, 'barlow-latin-700-normal'],
];

export function bouwDownload(bestand) {
  const fonts = FONTS.map(([naam, gewicht, f]) =>
    `@font-face{font-family:"${naam}";font-weight:${gewicht};src:url(${dataUrl(`public/assets/fonts/${f}.woff2`, 'font/woff2')}) format("woff2")}`).join('\n  ');
  return lees(`downloads/${bestand}`).toString('utf8')
    .replaceAll('%%LOGO%%', () => dataUrl('public/assets/logo.svg', 'image/svg+xml'))
    .replaceAll('%%ICOON%%', () => dataUrl('public/assets/favicon.svg', 'image/svg+xml'))
    .replace('%%FONTS%%', () => fonts);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [bestand, naar = 'downloads/klaar'] = process.argv.slice(2);
  if (!bestand) throw new Error('Gebruik: npm run download -- overzicht-nalatenschap.html [map]');
  mkdirSync(resolve(ROOT, naar), { recursive: true });
  writeFileSync(resolve(ROOT, naar, bestand), bouwDownload(bestand));
  console.log(`${naar}/${bestand}`);
}
