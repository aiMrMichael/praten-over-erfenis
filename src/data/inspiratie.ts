// Voorbeeld-blogposts (fallback tot WordPress laadt) en voorbeeldproducten.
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

export const PRODUCTS: Record<Lang, [string, string, string][]> = {
  nl: [
    ['Gespreksgids Erfenis', 'Voor ouders én kinderen. Vragen en tips om het gesprek te beginnen, nu het nog kan.', '€ 19,95'],
    ['Kennismakingssessie', 'Eén online sessie van 60 minuten om je situatie te verkennen.', '€ 95,00'],
    ['Bluefish Moods emotiekaarten', '24 kaarten met de Bluefish-visjes. Leg ze op tafel en wijs aan wat je voelt. Zo begint het gesprek vanzelf.', '€ 29,95'],
  ],
  en: [
    ['Inheritance Conversation Guide', 'For parents and children. Questions and tips to start the conversation, while you still can.', '€ 19.95'],
    ['Introductory session', 'One 60-minute online session to explore your situation.', '€ 95.00'],
    ['Bluefish Moods emotion cards', '24 cards featuring the Bluefish. Lay them on the table and point at what you feel. The conversation starts by itself.', '€ 29.95'],
  ],
};
export const PRODUCT_STYLE: [string, string][] = [['purple', '23_hoop'], ['red', '22_gezien_voelen'], ['grey', '24_verbondenheid']];
