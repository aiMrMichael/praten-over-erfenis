// Voorbeeld-blogposts (fallback tot WordPress laadt).
import type { Lang } from '../i18n/ui';

export const SAMPLE_POSTS: Record<Lang, [string, string][]> = {
  nl: [
    ['De erfenisgolf komt eraan. Wat betekent dat voor jou?', 'De babyboomers laten de komende jaren honderden miljarden na. Hoe zorg je dat jouw familie daar niet op stukloopt?'],
    ['Vijf signalen dat mediation kan helpen', 'Wordt er niet meer gepraat, of alleen nog via advocaten? Dan is het tijd voor een andere route.'],
    ['Het ouderlijk huis: hoe verdeel je herinneringen?', 'Een huis is meer dan stenen. Zo voer je het gesprek over wat het voor ieder betekent.'],
  ],
  en: [
    ['The inheritance wave is coming. What does it mean for you?', 'Baby boomers will leave hundreds of billions in the coming years. How do you make sure your family doesn’t break over it?'],
    ['Five signs mediation can help', 'Have you stopped talking, or only through lawyers? Then it is time for another route.'],
    ['The family home: how do you divide memories?', 'A house is more than bricks. How to talk about what it means to each of you.'],
  ],
};
export const POST_STYLE: [string, string][] = [['blue', '10_onrecht_gekrenkt'], ['orange', '17_dichtklappen'], ['green', '02_gemis']];
