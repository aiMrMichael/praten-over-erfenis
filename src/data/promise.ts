// De belofte van het sponsorbord: persoonlijk, snel en vertrouwelijk (Home).
import type { Lang } from '../i18n/ui';

export const PROMISE: Record<Lang, { title: string; items: [string, string][] }> = {
  nl: {
    title: 'Persoonlijk, snel en vertrouwelijk.',
    items: [
      ['Persoonlijk', 'Bel je mij, dan krijg je mij. Ik luister naar jouw verhaal. En naar dat van je broer, je zus of je stiefmoeder. Ik kies geen kant.'],
      ['Snel', 'Ruzie over een erfenis vreet energie. Dus laten we het niet liggen. We plannen snel een eerste gesprek en ik houd de vaart erin.'],
      ['Vertrouwelijk', 'Wat aan tafel gezegd wordt, blijft aan tafel. Iedereen die meedoet, tekent daar vooraf voor. Ik ook.'],
    ],
  },
  en: {
    title: 'Personal, swift and confidential.',
    items: [
      ['Personal', 'Call me and you get me. I listen to your story. And to your brother’s, your sister’s or your stepmother’s. I don’t take sides.'],
      ['Swift', 'Fighting over an inheritance drains you. So let’s not leave it lying around. We plan a first conversation soon, and I keep things moving.'],
      ['Confidential', 'What’s said at the table stays at the table. Everyone who takes part signs for that beforehand. Me too.'],
    ],
  },
};
