// Erfenisgolf: cijfers met bron. Elke bewering verwijst naar een SOURCES-sleutel.
import type { Lang } from '../i18n/ui';

export const SOURCES = {
  debeer: ['TaxLive / Paul de Beer (2026)', 'https://www.taxlive.nl/nl/documenten/nieuws/we-staan-aan-het-begin-van-een-enorme-intergenerationele-vermogensoverdracht/'],
  cpb: ['CPB, Erfbelasting in beeld (2026)', 'https://www.cpb.nl/system/files/cpbmedia/CPB_publicatie_erfbelasting_in_beeld_20261117_0.pdf'],
  cbs: ['CBS, Kernprognose 2024–2070', 'https://www.cbs.nl/nl-nl/longread/statistische-trends/2024/kernprognose-2024-2070-een-miljoen-inwoners-erbij-in-2037?onepage=true'],
  cbs25: ['CBS, overledenen 2025', 'https://www.cbs.nl/nl-nl/nieuws/2026/11/173-duizend-mensen-overleden-in-2025'],
  hvn: ['Hart van Nederland-panel, 3.400 mensen (2023)', 'https://www.hartvannederland.nl/algemeen-nieuws/artikelen/oma-dood-bonje-in-de-tent-kwart-van-de-nederlanders-heeft-ruzie-over-erfenis'],
} as const;
export type SourceKey = keyof typeof SOURCES;

/** Overlijdens per jaar (×1000). 'p' = CBS-prognose. */
export const DEATHS: [string, number, 'cbs' | 'p'][] = [['2025', 173.4, 'cbs'], ['2040', 197.6, 'p'], ['2050', 208.1, 'p'], ['2055', 210.6, 'p']];
export const DEATHS_MAX = 211.3;

export const TILES: Record<Lang, [string, string, string, SourceKey][]> = {
  nl: [
    ['€ 230–240', 'mld', 'nalaten babyboomers naar verwachting in de komende 10 jaar.', 'debeer'],
    ['€ 28,5', 'mld', 'werd in 2022 nagelaten, door zo’n 170.000 overledenen. Elk jaar weer.', 'cpb'],
    ['62', '%', 'van de volwassenen heeft geen testament.', 'hvn'],
  ],
  en: [
    ['€ 230–240', 'bn', 'is what baby boomers are expected to leave over the next 10 years.', 'debeer'],
    ['€ 28.5', 'bn', 'was left in 2022, by some 170,000 people who died. Every single year.', 'cpb'],
    ['62', '%', 'of Dutch adults have no will.', 'hvn'],
  ],
};

/** "Waarom juist nu?" op de Mediation-pagina. */
export const WHY: Record<Lang, [string, string][]> = {
  nl: [
    ['Het gaat om veel.', 'Elk jaar wordt er 25 tot 30 miljard euro nagelaten. De komende decennia wordt dat alleen maar meer.'],
    ['Het raakt bijna iedereen.', 'In 2022 werden 273.900 erfenissen aangegeven. De helft daarvan was minder dan 30.100 euro. Ruzie gaat dus lang niet altijd over grote bedragen.'],
    ['Het kan voorkomen worden.', '62% van de volwassenen heeft geen testament. Praat erover zolang het nog kan. Met elkaar, en met je ouders.'],
  ],
  en: [
    ['A lot is at stake.', 'Every year, 25 to 30 billion euros is passed on. In the coming decades that will only grow.'],
    ['It affects almost everyone.', 'In 2022, 273,900 inheritances were declared. Half were under 30,100 euros. So rows are often not about big money at all.'],
    ['It can be prevented.', '62% of adults have no will. Talk about it while you still can. With each other, and with your parents.'],
  ],
};
