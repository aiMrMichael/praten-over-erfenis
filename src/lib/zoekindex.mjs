// Astro-integratie: maakt na elke build de zoekindex uit de gebouwde pagina's (dist/assets/zoek-nl.js en zoek-en.js).
// Zo klopt de zoekfunctie altijd met wat er op de site staat. Alleen pagina's met <main data-zoek="soort"> doen mee
// (zie Base.astro). Pagina's met noindex, zoals de downloadpagina na betaling, krijgen dat attribuut niet.
// Elke tussenkop zonder id krijgt er een, zodat een zoekresultaat naar de juiste plek op de pagina springt.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const SKIP = new Set(['script', 'style', 'svg', 'form', 'dialog', 'button', 'select', 'template', 'noscript']);
const HEADS = new Set(['h1', 'h2', 'h3', 'summary']);
const INLINE = new Set(['a', 'b', 'em', 'i', 'span', 'strong', 'sup', 'sub']);
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

const decode = (s) => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) =>
  e[0] !== '#' ? (NAMED[e] ?? m) : String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : Number(e.slice(1))));
const clean = (s) => decode(s).replace(/\s+/g, ' ').trim().normalize('NFC');
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const slugify = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '');

/** Leest één pagina. Geeft de HTML met extra id's terug en de zoekregels: { u: adres, p: pagina, o: bovenliggende kop, h: kop, x: tekst, s: soort }. */
export function indexPage(html, file) {
  const kind = html.match(/<main[^>]*\sdata-zoek="([^"]+)"/)?.[1];
  if (!kind) return { html, entries: [] };
  const start = html.indexOf('<main'), end = html.indexOf('</main>');
  const page = file === 'index.html' ? 'Home' : clean(html.match(/<title>([^<]*)<\/title>/)[1]).split(' | ')[0];
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const entries = [];
  let cur = { u: file, p: page, h: page, x: '', s: kind }; // tekst vóór de eerste kop
  let out = html.slice(0, start), pos = start, skip = null, head = null, above = null, before = '', h2 = '';
  entries.push(cur);

  for (const m of html.slice(start, end).matchAll(/<!--[\s\S]*?-->|<(\/?)([a-z][a-z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|[^<]+/gi)) {
    const [raw, close, name, attrs = ''] = m;
    const tag = name?.toLowerCase();
    const at = start + m.index;
    if (skip) { // binnen een overgeslagen blok: alleen tellen tot het weer dicht is
      if (tag === skip.tag) skip.depth += close ? -1 : 1;
      if (!skip.depth) skip = null;
      continue;
    }
    if (raw.startsWith('<!--')) continue;
    if (!tag) { if (head) head.text += raw; else if (above) before += raw; else cur.x += raw; continue; }
    if (!close && !VOID.has(tag) && (SKIP.has(tag) || /\s(hidden|data-geen-zoek)(?=[\s=>]|$)/.test(attrs) || /\sclass="[^"]*\bbtn\b/.test(attrs))) {
      if (!attrs.endsWith('/')) skip = { tag, depth: 1 };
      continue;
    }
    // Het regeltje boven een kop, zoals "Mediation Traject", hoort bij die kop en niet bij het stuk ervoor.
    if (!close && /\sclass="(eyebrow|kicker)"/.test(attrs)) { above = tag; before = ''; continue; }
    if (close && tag === above) { above = null; before += ' '; continue; }
    if (HEADS.has(tag)) {
      if (!close) { head = { tag, attrs, at: at + 1 + tag.length, text: '' }; continue; }
      const title = clean(head.text);
      let id = attr(head.attrs, 'id');
      if (!id && head.tag !== 'h1') {
        const base = slugify(title) || 'deel';
        for (let n = 1; !id || ids.has(id); n++) id = n === 1 ? base : `${base}-${n}`;
        ids.add(id);
        out += html.slice(pos, head.at) + ` id="${id}"`;
        pos = head.at;
      }
      // De h1 hoort bij de tekst die er al boven stond, zoals het regeltje boven de titel.
      if (head.tag === 'h1') { cur.h = title; cur.x += before; }
      else {
        entries.push(cur = { u: `${file}#${id}`, p: page, ...(head.tag === 'h3' && h2 && { o: h2 }), h: title, x: before, s: head.tag === 'summary' ? 'vraag' : kind });
        if (head.tag === 'h2') h2 = title;
      }
      before = '';
      head = null;
      continue;
    }
    if (!INLINE.has(tag)) { if (head) head.text += ' '; else cur.x += ' '; }
  }
  for (const e of entries) e.x = clean(e.x);
  return { html: out + html.slice(pos), entries };
}

export default function zoekindex() {
  return {
    name: 'zoekindex',
    hooks: {
      // `npm run dev` bouwt geen index: daar werkt zoeken met de index van de laatste `npm run build`.
      'astro:server:setup': ({ server }) => {
        server.middlewares.use(async (req, res, next) => {
          const name = req.url?.match(/\/assets\/(zoek-(?:nl|en)\.js)(?:\?|$)/)?.[1];
          if (!name) return next();
          res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
          res.end(await readFile(`dist/assets/${name}`, 'utf8').catch(() => 'window.POE_INDEX=[];'));
        });
      },
      'astro:build:done': async ({ dir, logger }) => {
        for (const [lang, sub] of [['nl', './'], ['en', './en/']]) {
          const folder = new URL(sub, dir);
          const all = [];
          for (const file of (await readdir(folder)).filter((f) => f.endsWith('.html')).sort()) {
            const url = new URL(file, folder);
            const { html, entries } = indexPage(await readFile(url, 'utf8'), file);
            if (!entries.length) continue;
            await writeFile(url, html);
            all.push(...entries);
          }
          if (!all.length) throw new Error(`Zoekindex ${lang} is leeg`);
          await writeFile(fileURLToPath(new URL(`assets/zoek-${lang}.js`, dir)), `window.POE_INDEX=${JSON.stringify(all)};\n`);
          logger.info(`${lang}: ${all.length} onderdelen`);
        }
      },
    },
  };
}
