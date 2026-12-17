// Vaste interface-teksten per taal (menu, knoppen, footer).
export type Lang = 'nl' | 'en';
export const LANGS: Lang[] = ['nl', 'en'];

export const UI = {
  nl: {
    other: 'en', otherLabel: 'EN',
    nav: [
      ['werkwijze.html', 'Werkwijze'], ['mediation.html', 'Mediation'], ['inspiratie.html', 'Inspiratie'],
      ['over-michael.html', 'Over Michael'], ['contact.html', 'Contact'],
    ],
    cta: 'Plan een kennismaking', wa: 'WhatsApp', call: 'Bel',
    tagline: 'Praten over Erfenis · mediation bij erfenisconflicten',
    footer: 'Voor iedereen die vastloopt rond een erfenis. Praten over erfenis werkt. Echt. Dus: zullen we?',
    follow: 'Volg ons', rights: 'Alle rechten voorbehouden.',
  },
  en: {
    other: 'nl', otherLabel: 'NL',
    nav: [
      ['werkwijze.html', 'Approach'], ['mediation.html', 'Mediation'], ['inspiratie.html', 'Inspiration'],
      ['over-michael.html', 'About Michael'], ['contact.html', 'Contact'],
    ],
    cta: 'Book a session', wa: 'WhatsApp', call: 'Call',
    tagline: 'Praten over Erfenis · mediation for inheritance conflicts',
    footer: "For everyone who's stuck over an inheritance. Talking about inheritance works. Really. So: shall we?",
    follow: 'Follow us', rights: 'All rights reserved.',
  },
} as const satisfies Record<Lang, unknown>;

/** Relatief pad naar de site-root (v1 gebruikt relatieve links; EN staat in /en/). */
export const rootOf = (lang: Lang) => (lang === 'en' ? '../' : '');
/** Kies NL- of EN-variant. */
export const pick = <T,>(lang: Lang, nl: T, en: T): T => (lang === 'nl' ? nl : en);
