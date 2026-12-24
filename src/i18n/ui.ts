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
    cta: 'Plan kennismaking', wa: 'WhatsApp', call: 'Bel',
    tagline: 'Mediation in nalatenschap. Persoonlijk, snel en vertrouwelijk.',
    field: ['Mediation in', 'nalatenschap'], promise: ['Persoonlijk, snel', 'en vertrouwelijk.'], // tabs in de hero, zoals op het bord
    footer: 'Persoonlijk, snel en vertrouwelijk. Praten over erfenis werkt. Echt. Dus: zullen we?',
    follow: 'Volg mij', rights: 'Alle rechten voorbehouden.',
    disclaimer: 'Alles op deze website is informatief. Ik geef geen juridisch, financieel of notarieel advies.',
    vat: 'Btw', legal: [['voorwaarden.html', 'Algemene voorwaarden'], ['herroepen.html', 'Aankoop herroepen'], ['klachten.html', 'Klachtenregeling'], ['privacy.html', 'Privacy']],
  },
  en: {
    other: 'nl', otherLabel: 'NL',
    nav: [
      ['werkwijze.html', 'Approach'], ['mediation.html', 'Mediation'], ['inspiratie.html', 'Inspiration'],
      ['over-michael.html', 'About Michael'], ['contact.html', 'Contact'],
    ],
    cta: 'Book an introduction', wa: 'WhatsApp', call: 'Call',
    tagline: 'Inheritance mediation. Personal, swift and confidential.',
    field: ['Inheritance', 'mediation'], promise: ['Personal, swift', 'and confidential.'],
    footer: "Personal, swift and confidential. Talking about inheritance works. Really. So: shall we?",
    follow: 'Follow me', rights: 'All rights reserved.',
    disclaimer: 'Everything on this website is for information only. I do not give legal, financial or notarial advice.',
    vat: 'VAT', legal: [['voorwaarden.html', 'Terms and conditions'], ['herroepen.html', 'Withdraw from a purchase'], ['klachten.html', 'Complaints'], ['privacy.html', 'Privacy']],
  },
} as const satisfies Record<Lang, unknown>;

/** Relatief pad naar de site-root (v1 gebruikt relatieve links; EN staat in /en/). */
export const rootOf = (lang: Lang) => (lang === 'en' ? '../' : '');
/** Kies NL- of EN-variant. */
export const pick = <T,>(lang: Lang, nl: T, en: T): T => (lang === 'nl' ? nl : en);
