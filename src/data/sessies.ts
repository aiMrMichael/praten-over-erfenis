// De drie sessies. ENIGE BRON: sessies.tsv, de tabel van Michael, rechtstreeks geplakt uit Excel of Numbers.
// Prijzen, kaarten, verhalen, vergelijking en de FAQ over kosten volgen allemaal uit die tabel, in NL en EN.
// - Cijfers en termijnen in de verhalen worden uit de tabel gelezen.
// - Een geschreven zin geldt alleen zolang de tabel zegt wat er in die zin staat. Verandert de cel, dan
//   verschijnt de tabelwaarde zelf in plaats van de zin, en meldt de build welke zin herschreven moet worden.
// - Regels die nog geen verhaal hebben, komen vanzelf onder "Verder".
import raw from './sessies.tsv?raw';
import { SITE } from '../config/site';
import type { Lang } from '../i18n/ui';

export const KEYS = ['sessie', 'traject', 'spoed'] as const; // volgorde van de kolommen in de tabel
type Key = (typeof KEYS)[number];
type Row = { label: string; v: string[] };
type Group = { title: string; rows: Row[] };
type Block = { h: string; text: string };

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const warned = new Set<string>();
const warn = (m: string) => { if (!warned.has(m)) { warned.add(m); console.warn(`[sessies] ${m}`); } };

// Afgesproken met Michael (23-12-2026). Zo mag de tabel er steeds in de oorspronkelijke schrijfwijze in.
const LABELS: Record<string, string> = {
  eindraportagegeslaagdnietgeslaagd: 'Neutraal eindbericht',
  eindrapportagegeslaagdnietgeslaagd: 'Neutraal eindbericht',
  mfnregelementvantoepassing: 'MfN-reglement van toepassing',
  mfnregelmentvantoepassing: 'MfN-reglement van toepassing',
  mfnreglementvantoepassing: 'MfN-reglement van toepassing',
  mediationproces: 'Mediationproces', comediator: 'Co-mediator', lichtecatering: 'Lichte catering',
};
const cleanLabel = (s: string) => LABELS[norm(s)] ?? s;
const cleanValue = (label: string, s: string) => {
  const v = s.replace(/^[✔√]$/u, '✓').replace(/^[-—]$/, '–').replace(/^Max\.? ?(?=\d)/i, 'Max. ')
    .replace(/ ?\/ ?/g, ' / ').replace(/(\d)\s*[-–]\s*(\d)/g, '$1-$2').replace(/^Mediation Session$/i, 'Mediation Sessie');
  return label === 'Advocaat' && v === '✓' ? 'Mag mee, op eigen kosten' : v;
};

// Rekenregels van Michael zelf: wel in de tabel, nooit op de site (23-12-2026: geen kortingen, cadeaus of prijs per persoon).
const INTERNAL = new Set(['waarde', 'catalogusprijs', 'kortingprice', 'kortingprijs', 'kortingsprijs', 'adviesprijs']);
const info = (m: string) => { if (!warned.has(m)) { warned.add(m); console.info(`[sessies: ter info] ${m}`); } };
const money = (x: string) => {
  const v = x.replace(/^€\s*/, '');
  if (!/^(\d+|\d{1,3}(\.\d{3})+)(,\d\d)?$/.test(v)) return '';
  const [whole, cents] = v.replace(/\./g, '').split(',');
  return `€ ${whole.replace(/\B(?=(\d{3})+$)/g, '.')}${cents && cents !== '00' ? `,${cents}` : ''}`;
};

export function parse(tsv: string): { names: string[]; prices: string[]; groups: Group[] } {
  let names = ['Mediation Sessie', 'Mediation Traject', 'Spoed Mediation'];
  let cols: number[] | undefined; // kolomposities uit de kopregel, als die er is
  let skip = false;
  const price: Record<string, string[]> = {};
  const groups: Group[] = [];
  const seen = new Set<string>();
  for (const line of tsv.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const c = line.split('\t').map((x) => x.trim());
    if (!c.some(Boolean)) continue;
    // Kopregel: bepaalt namen en volgorde. Andere kolommen, zoals "Jouw notities", komen niet op de site.
    if (c.some((x) => norm(x) === 'kenmerk')) {
      cols = KEYS.map((k) => c.findIndex((x) => norm(x).includes(k)));
      if (cols.some((x) => x < 0) || new Set(cols).size !== KEYS.length) throw new Error('sessies.tsv: de kopregel moet kolommen voor sessie, traject en spoed hebben');
      names = cols.map((i) => c[i]);
      const off = c.findIndex((x) => norm(x) === 'kenmerk');
      cols = cols.map((x) => x - off);
      continue;
    }
    const title = !!c[0] && !/^\d+([.,]\d+)?[.%]?$/.test(c[0]) && !c.slice(1).some(Boolean);
    if (title) {
      skip = INTERNAL.has(norm(c[0]));
      if (skip) info(`Categorie "${c[0]}" is alleen voor intern gebruik en staat niet op de site.`);
      else groups.push({ title: cleanLabel(c[0]), rows: [] });
      continue;
    }
    if (c[0] === '' || /^\d+([.,]\d+)?[.%]?$/.test(c[0])) c.shift(); // regelnummers tellen we zelf
    const label = cleanLabel(c[0]);
    const k = norm(label);
    const v = cols ? cols.map((i) => c[i] ?? '') : c.slice(1);
    if (!cols) while (v.length && !v[v.length - 1]) v.pop();
    if (k === 'prijs' || k === 'websiteprijs') { price[k] = v.map(money); continue; }
    // Rekenregels, en alles wat boven de eerste categorie staat.
    if (skip || INTERNAL.has(k) || (!groups.length && cols)) { info(`Regel "${label || v.join(' / ')}" staat niet op de site.`); continue; }
    if (!label) throw new Error(`sessies.tsv: regel zonder naam: "${line}"`);
    if (v.length !== KEYS.length || v.some((x) => !x)) throw new Error(`sessies.tsv: "${label}" moet ${KEYS.length} gevulde kolommen hebben (sessie, traject, spoed)`);
    if (seen.has(k)) throw new Error(`sessies.tsv: "${label}" staat er twee keer in`);
    seen.add(k);
    if (!groups.length) throw new Error(`sessies.tsv: "${label}" staat niet onder een categorie`);
    groups[groups.length - 1].rows.push({ label, v: v.map((x) => cleanValue(label, x)) });
  }
  // Spreken twee prijsregels elkaar tegen, dan kiezen we niet zelf maar vragen we het aan Michael.
  if (price.websiteprijs && price.prijs && price.websiteprijs.join() !== price.prijs.join()) throw new Error(`sessies.tsv: "Website prijs" (${price.websiteprijs.join(', ')}) en "Prijs" (${price.prijs.join(', ')}) verschillen. Vraag welke klopt en laat er één staan.`);
  const prices = price.prijs ?? price.websiteprijs ?? [];
  if (prices.length !== KEYS.length || prices.some((x) => !x)) throw new Error('sessies.tsv: de regel "Prijs" (of "Website prijs") mist of bevat geen drie bedragen');
  return { names, prices, groups };
}

// Engels: patronen voor cijfers en termijnen, plus een woordenlijst voor de rest.
const EN: Record<string, string> = {
  'Doel': 'Purpose', 'Tijd': 'Time', 'Mediationproces': 'Mediation process', 'Samenstelling': 'Who takes part', 'Locatie': 'Location', 'Betaling': 'Payment',
  'MfN-reglement van toepassing': 'MfN regulations apply', 'Afspraken op papier': 'Agreements on paper',
  'Past bij': 'Suits', 'Voorbeeld': 'Example', 'Doel van het gesprek': 'Aim', 'Doorgroeien': 'Next step',
  'Aantal gesprekken': 'Number of conversations', 'Duur per gesprek': 'Length per conversation', 'Pauze': 'Break', 'Eerste afspraak na ondertekening': 'First appointment after signing',
  'Intake vooraf': 'Intake beforehand', 'Ieder apart gehoord': 'Everyone heard separately',
  'Mediator': 'Mediator', 'Co-mediator': 'Co-mediator', 'Partijen': 'Parties', 'Advocaat': 'Lawyer', 'Betrokkenen': 'Others involved', 'Achterban': 'Wider circle',
  'Mediationovereenkomst': 'Mediation agreement', 'Geheimhouding getekend': 'Confidentiality signed', 'Verslag van afspraken': 'Record of agreements', 'Vaststellingsovereenkomst': 'Settlement agreement', 'Neutraal eindbericht': 'Neutral closing message',
  'Neutrale plek in Haarlem': 'Neutral place in Haarlem', 'Elders in Nederland': 'Elsewhere in the Netherlands', 'Aparte ruimte voor overleg': 'Separate room to confer', 'Koffie, thee en water': 'Coffee, tea and water', 'Lichte catering': 'Light catering', 'Vooruit': 'In advance',
  'Eén duidelijk vraagstuk': 'One clear issue', 'Meerdere of diepere kwesties': 'Several or deeper issues', 'Iets dat niet kan wachten': 'Something that can’t wait',
  'Wie krijgt de inboedel?': 'Who gets the contents of the house?', 'Huis, geld en oud zeer': 'House, money and old pain', 'Een naderende deadline': 'An approaching deadline',
  'Eén knoop doorhakken': 'Settling one question', 'Afspraken over het geheel': 'Agreements on everything', 'Rust en eerste afspraken': 'Calm and first agreements',
  'Naar traject': 'On to a process', 'Mediation Sessie': 'Mediation Session',
  'In overleg': 'By arrangement', 'Kort, telefonisch': 'Brief, by phone', 'Als er plek is': 'If there is space', 'Mag mee, op eigen kosten': 'Welcome, at your own cost',
};
const numEn = (s: string) => s.replace(/^In overleg \/ /, 'By arrangement / ').replace(/^Max\. /, 'Max. ').replace(/^Binnen /, 'Within ')
  .replace(/\b1 uur/, '1 hour').replace(/\buur\b/g, 'hours').replace(/\bwerkdagen\b/g, 'working days').replace(/\bper sessie\b/g, 'per session').replace(/\bdagen\b/g, 'days').replace(/\bweken\b/g, 'weeks');
export const tr = (lang: Lang, s: string): string => {
  if (lang === 'nl' || /^[✓–\d]+$/.test(s)) return s;
  if (EN[s]) return EN[s];
  const n = numEn(s);
  if (/\d/.test(s) && n !== s) return n;
  if (!/^(Max\. \d+|\d+x? ?\d* ?min\.)$/.test(s)) warn(`Engelse vertaling ontbreekt voor "${s}"; de Engelse pagina toont nu de Nederlandse tekst. Vul de lijst EN aan.`);
  return s;
};

const DATA = parse(raw);
const reg = SITE.mfn.registered;
// Zonder MfN-inschrijving verdwijnen alle regels en titels over MfN.
const GROUPS: Group[] = DATA.groups
  .map((g) => ({ title: !reg && /mfn/i.test(g.title) ? 'Afspraken op papier' : g.title, rows: g.rows.filter((r) => reg || !/mfn/i.test([r.label, ...r.v].join(' '))) }))
  .filter((g) => g.rows.length);
const ROWS = new Map(GROUPS.flatMap((g) => g.rows).map((r) => [norm(r.label), r]));

export function sessions(lang: Lang) {
  const nl = lang === 'nl';
  const p = (a: string, b: string) => (nl ? a : b);
  const used = new Set<string>();
  const val = (label: string, i: number): string | undefined => { used.add(norm(label)); return ROWS.get(norm(label))?.v[i]; };
  const plain = (label: string, v: string) => {
    const l = tr(lang, ROWS.get(norm(label))?.label ?? label);
    return v === '✓' ? `${l}.` : v === '–' ? `${p('Niet inbegrepen', 'Not included')}: ${l.toLowerCase()}.` : `${l}: ${tr(lang, v).replace(/[.?!]$/, '')}.`;
  };
  // Zin die alleen klopt bij deze tabelwaarde(n); anders tonen we de waarde zelf.
  const when = (label: string, i: number, texts: Record<string, string>): string => {
    const v = val(label, i);
    if (v === undefined) return '';
    if (texts[v] !== undefined) return texts[v];
    warn(`"${label}" (${KEYS[i]}) is nu "${v}". Daar is nog geen geschreven zin voor; de pagina toont de tabelwaarde.`);
    return plain(label, v);
  };
  const join = (...s: string[]) => s.filter(Boolean).join(' ');
  const mins = (s: string) => s.replace(/\bmin\./, p('minuten', 'minutes'));
  const max = (s: string) => tr(lang, s).replace(/^Max\. /, p('maximaal ', 'up to '));

  const names = nl ? DATA.names : ['Mediation Session', 'Mediation Process', 'Urgent Mediation'];

  const talk = (i: number) => {
    const n = val('Aantal gesprekken', i), d = val('Duur per gesprek', i), b = val('Pauze', i);
    if (!n) return join(d ? plain('Duur per gesprek', d) : '', b ? plain('Pauze', b) : '');
    const one = n === '1', m = n.match(/^(Max\. )?(\d+)$/);
    if (!m) return join(plain('Aantal gesprekken', n), d ? plain('Duur per gesprek', d) : '', b ? plain('Pauze', b) : '');
    let s = one ? p('Eén gesprek', 'One conversation') : m[1] ? p(`Maximaal ${m[2]} gesprekken`, `Up to ${m[2]} conversations`) : p(`${m[2]} gesprekken`, `${m[2]} conversations`);
    if (d) s += one ? p(` van ${max(d)}`, ` of ${max(d)}`) : p(` van elk ${max(d)}`, ` of ${max(d)} each`);
    if (!b || b === '–') return `${s}.`;
    const x = b.match(/^(\d+)x (\d+) min\.$/), y = b.match(/^(\d+) min\.( per sessie)?$/);
    if (x) return `${s}, ${p(`met ${x[1]} pauzes van ${x[2]} minuten`, `with ${x[1]} breaks of ${x[2]} minutes`)}.`;
    if (y) return `${s}, ${one ? p(`met ${y[1]} minuten pauze`, `with a ${y[1]}-minute break`) : p(`elk met ${y[1]} minuten pauze`, `each with a ${y[1]}-minute break`)}.`;
    return `${s}. ${mins(plain('Pauze', b))}`;
  };
  const first = (i: number) => {
    const v = val('Eerste afspraak na ondertekening', i);
    if (!v) return '';
    const r = v.match(/^In overleg \/ (\d+)-(\d+) werkdagen$/);
    if (r) return p(`De eerste afspraak plannen we in overleg, of binnen ${r[1]} tot ${r[2]} werkdagen nadat iedereen heeft getekend.`, `We plan the first appointment together, or within ${r[1]} to ${r[2]} working days after everyone has signed.`);
    if (/^Binnen \d/.test(v)) return p(`De eerste afspraak is ${v[0].toLowerCase()}${v.slice(1)} nadat iedereen heeft getekend.`, `The first appointment is ${tr(lang, v).replace(/^W/, 'w')} of everyone signing.`);
    return plain('Eerste afspraak na ondertekening', v);
  };
  const parties = (i: number) => {
    const v = val('Partijen', i), m = v?.match(/^Max\. (\d+)$/);
    return !v ? '' : m ? p(`Aan tafel is plek voor maximaal ${m[1]} partijen.`, `There is room at the table for up to ${m[1]} parties.`) : plain('Partijen', v);
  };
  const Y = '✓', N = '–', O = 'In overleg', K = 'Kort, telefonisch', S = 'Als er plek is';
  const place = (i: number) => join(
    when('Neutrale plek in Haarlem', i, { [Y]: p('We zitten op een neutrale plek in Haarlem.', 'We meet at a neutral place in Haarlem.'), [S]: p('Is er plek, dan zitten we op een neutrale plek in Haarlem.', 'If there is space, we meet at a neutral place in Haarlem.'), [N]: '' }),
    when('Elders in Nederland', i, { [Y]: p('Ergens anders in Nederland kan ook.', 'Elsewhere in the Netherlands is possible too.'), [S]: p('Ergens anders in Nederland kan ook, als er plek is.', 'Elsewhere in the Netherlands is possible too, if there is space.'), [N]: '' }));
  const before = (i: number) => join(
    when('Intake vooraf', i, { [Y]: p('We beginnen met een intake.', 'We start with an intake.'), [K]: p('De intake is kort en gaat per telefoon.', 'The intake is brief and by phone.'), [N]: '' }),
    when('Ieder apart gehoord', i, { [K]: p('Ik spreek ieder ook apart, kort en telefonisch. Zo is iedereen gehoord voordat jullie tegenover elkaar zitten.', 'I also speak to everyone separately, briefly and by phone. So everyone has been heard before you sit across from each other.'), [Y]: p('Ik spreek ieder ook apart. Zo is iedereen gehoord voordat jullie tegenover elkaar zitten.', 'I also speak to everyone separately. So everyone has been heard before you sit across from each other.'), [N]: '' }));
  const next = (i: number) => when('Doorgroeien', i, {
    'Naar traject': p('Blijkt er meer te spelen? Dan kunnen jullie door naar een traject.', 'Is there more going on? Then you can continue with a mediation process.'),
    'Mediation Sessie': p('Komt er later nog één vraag boven? Dan plannen we een losse sessie.', 'Does one more question come up later? Then we plan a single session.'), [N]: '' });
  const about = (i: number) => join(
    when('Past bij', i, {
      'Eén duidelijk vraagstuk': p('Een sessie past bij één duidelijk vraagstuk.', 'A session suits one clear issue.'),
      'Meerdere of diepere kwesties': p('Een traject past bij meerdere of diepere kwesties.', 'A process suits several or deeper issues.'),
      'Iets dat niet kan wachten': p('Spoed is voor iets dat niet kan wachten.', 'Urgent mediation is for something that can’t wait.') }),
    when('Voorbeeld', i, {
      'Wie krijgt de inboedel?': p('Wie krijgt de inboedel, bijvoorbeeld. Eén vraag lijkt klein, tot niemand meer belt.', 'Who gets the contents of the house, for example. One question seems small, until nobody calls any more.'),
      'Huis, geld en oud zeer': p('Huis, geld en oud zeer lopen door elkaar. Wie alleen over het huis praat, komt vanzelf bij de rest uit.', 'House, money and old pain get tangled up. Talk only about the house, and you end up at the rest anyway.'),
      'Een naderende deadline': p('Er nadert een deadline en jullie zijn er nog niet uit.', 'A deadline is approaching and you haven’t worked it out yet.') }),
    when('Doel van het gesprek', i, {
      'Eén knoop doorhakken': p('Daarom houden we het bij die ene vraag, en werken we toe naar een besluit.', 'So we stick to that one question, and work towards a decision.'),
      'Afspraken over het geheel': p('Daarom werken we toe naar afspraken over het geheel.', 'So we work towards agreements on everything.'),
      'Rust en eerste afspraken': p('Eerst brengen we rust. Dan werken we aan de afspraken die nu nodig zijn. De rest komt later.', 'First we bring calm. Then we work on the agreements you need now. The rest comes later.') }));

  // Kop op de kaart: het pijnpunt, zolang de tabel daar nog bij past.
  const HOOK: Record<string, string> = {
    'Eén duidelijk vraagstuk': p('Eén vraag houdt alles tegen.', 'One question is holding everything up.'),
    'Huis, geld en oud zeer': p('Het gaat over het huis, het geld en oud zeer.', 'It’s about the house, the money and old pain.'),
    'Iets dat niet kan wachten': p('Dit kan niet wachten.', 'This can’t wait.') };

  const each = (n: string, d: string) => (n === '1' ? d : p(`elk ${d}`, `${d} each`));
  const products = KEYS.map((id, i) => {
    const suits = ROWS.get(norm('Past bij'))?.v[i] ?? '', ex = ROWS.get(norm('Voorbeeld'))?.v[i] ?? '', aim = ROWS.get(norm('Doel van het gesprek'))?.v[i] ?? '';
    const fact = (label: string, short: string) => { const v = ROWS.get(norm(label))?.v[i]; return v ? [[short, mins(tr(lang, v))]] : []; };
    const count = ROWS.get(norm('Aantal gesprekken'))?.v[i], dur = ROWS.get(norm('Duur per gesprek'))?.v[i];
    const blocks: Block[] = [
      { h: p('Waar het over gaat', 'What it’s about'), text: about(i) },
      { h: p('Voor we aan tafel gaan', 'Before we sit down'), text: before(i) },
      { h: count === '1' ? p('Het gesprek', 'The conversation') : p('De gesprekken', 'The conversations'), text: join(talk(i), first(i)) },
      { h: p('Wie er meedoen', 'Who takes part'), text: parties(i) },
      { h: p('Waar we zitten', 'Where we meet'), text: place(i) },
      { h: p('En daarna', 'And after that'), text: next(i) },
    ];
    return {
      id: id as Key, name: names[i], price: nl ? DATA.prices[i] : DATA.prices[i].replace('€ ', '€').replace(/[.,]/g, (c) => (c === '.' ? ',' : '.')),
      hook: HOOK[ex] ?? HOOK[suits] ?? tr(lang, suits || aim), heading: tr(lang, aim || suits), example: tr(lang, ex),
      facts: [
        ...(count ? [[p('Gesprekken', 'Conversations'), [tr(lang, count), dur && each(count, tr(lang, dur).replace(/^Max/, 'max'))].filter(Boolean).join(', ')]] : []),
        ...fact('Partijen', p('Partijen', 'Parties')), ...fact('Eerste afspraak na ondertekening', p('Eerste afspraak na ondertekening', 'First appointment after signing')),
      ] as string[][],
      blocks,
    };
  });

  // Wat bij alle drie gelijk is, als verhaal. Verschilt een regel per product, dan komt hij bij de producten zelf.
  const extra: string[][] = KEYS.map(() => []);
  const all = (label: string, texts: Record<string, string>) => {
    const r = ROWS.get(norm(label));
    if (!r) return '';
    if (r.v.every((x) => x === r.v[0])) return when(label, 0, texts);
    r.v.forEach((v, i) => { const t = when(label, i, { ...texts, [v]: texts[v] ?? plain(label, v) }); if (t) extra[i].push(t); });
    return '';
  };
  const shared: Block[] = [
    { h: p('Wie er aan tafel zitten', 'Who is at the table'), text: join(
      all('Mediator', { [Y]: p('Ik ben de mediator en kies geen kant.', 'I’m the mediator and I don’t take sides.') }),
      all('Co-mediator', { [O]: p('Is een tweede mediator handig? Dan kan een co-mediator mee, in overleg.', 'Would a second mediator help? A co-mediator can join, by arrangement.'), [Y]: p('Er is ook een co-mediator bij.', 'A co-mediator is there too.'), [N]: '' }),
      all('Advocaat', { 'Mag mee, op eigen kosten': p('Je advocaat mag mee, op eigen kosten.', 'Your lawyer is welcome, at your own cost.'), [N]: p('Advocaten zitten niet aan tafel.', 'Lawyers don’t sit at the table.') }),
      all('Betrokkenen', { [Y]: p('Andere betrokkenen mogen ook aanschuiven.', 'Others involved can join as well.'), [N]: p('Andere betrokkenen zitten niet aan tafel.', 'Others involved don’t sit at the table.') }),
      all('Achterban', { [N]: p('De achterban doet niet mee.', 'The wider circle doesn’t take part.'), [Y]: p('De achterban mag ook mee.', 'The wider circle can join too.') })) },
    { h: p('Wat je vooraf tekent', 'What you sign beforehand'), text: join(
      all('Mediationovereenkomst', { [Y]: p('Iedereen tekent de mediationovereenkomst. Zo weet je vooraf waar je aan toe bent.', 'Everyone signs the mediation agreement. So you know where you stand beforehand.'), [N]: '' }),
      all('Geheimhouding getekend', { [Y]: p('Ook de geheimhouding wordt getekend, zodat je vrijuit kunt praten.', 'Confidentiality is signed too, so you can speak freely.'), [N]: '' }),
      all('MfN-reglement van toepassing', { [Y]: p('Het MfN-reglement is van toepassing.', 'The MfN regulations apply.'), [N]: '' })) },
    { h: p('Wat er op papier komt', 'What goes on paper'), text: join(
      all('Verslag van afspraken', { [O]: p('In overleg komt er een verslag van de afspraken.', 'By arrangement, there will be a record of the agreements.'), [Y]: p('Er komt een verslag van de afspraken.', 'There will be a record of the agreements.'), [N]: '' }),
      all('Vaststellingsovereenkomst', { [O]: p('Vastleggen in een vaststellingsovereenkomst kan ook, in overleg.', 'Setting them down in a settlement agreement is possible too, by arrangement.'), [Y]: p('Jullie afspraken leggen we vast in een vaststellingsovereenkomst.', 'We set down your agreements in a settlement agreement.'), [N]: '' }),
      all('Neutraal eindbericht', { [Y]: p('Aan het eind krijgt iedereen een neutraal eindbericht.', 'At the end, everyone receives a neutral closing message.'), [N]: '' })) },
    { h: p('Hoe je ontvangen wordt', 'How you’re welcomed'), text: join(
      all('Koffie, thee en water', { [Y]: p('Er is koffie, thee en water.', 'There is coffee, tea and water.'), [N]: '' }),
      all('Lichte catering', { [Y]: p('Er is ook lichte catering. Want met een lege maag praat niemand goed over geld.', 'There is light catering too. Because nobody talks well about money on an empty stomach.'), [N]: '' }),
      all('Aparte ruimte voor overleg', { [S]: p('Is er plek, dan is er een aparte ruimte om even te overleggen.', 'If there is space, there is a separate room to confer.'), [Y]: p('Er is een aparte ruimte om even te overleggen.', 'There is a separate room to confer.'), [N]: '' })) },
    { h: p('Wat je betaalt', 'What you pay'), text: join(
      p('Eén prijs, inclusief btw. Die weet je voor we beginnen.', 'One price, including VAT. You know it before we start.'),
      all('Vooruit', { [Y]: p('Je betaalt vooruit. Dan hoeft het daar aan tafel niet meer over te gaan.', 'You pay in advance. So it needn’t come up at the table.'), [N]: '' })) },
  ].filter((b) => b.text);

  // Nieuwe regels zonder verhaal: niet kwijtraken, maar zo tonen.
  for (const [k, r] of ROWS) if (!used.has(k)) {
    warn(`Nieuwe regel "${r.label}" heeft nog geen verhaal; hij staat nu onder "Verder" en in de vergelijking.`);
    r.v.forEach((v, i) => extra[i].push(plain(r.label, v)));
  }
  products.forEach((x, i) => { if (extra[i].length) x.blocks.push({ h: p('Verder', 'Also'), text: extra[i].join(' ') }); x.blocks = x.blocks.filter((b) => b.text); });

  let n = 0;
  const table = GROUPS.map((g) => ({ title: tr(lang, g.title), rows: g.rows.map((r) => ({ n: ++n, label: tr(lang, r.label), v: r.v.map((x) => tr(lang, x)) })) }));
  const costs = `${products.map((x) => `${x.name}: ${x.price}`).join(', ')}.`;
  return { products, shared, table, costs };
}
