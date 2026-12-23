// Veelgestelde vragen (Mediation). `ph` = zichtbaar placeholder-label achter het antwoord.
import type { Lang } from '../i18n/ui';
export type Faq = { q: string; a: string; ph?: string };

export const FAQ: Record<Lang, Faq[]> = {
  nl: [
    { q: 'Wat is erfenismediation?', a: 'Jullie gaan samen om tafel, met mij erbij. Ik ben onafhankelijk en kies geen kant. Jullie maken de afspraken over de nalatenschap, ik help jullie daar te komen. Meedoen is vrijwillig.' },
    { q: 'Wanneer bel ik je?', a: 'Liever te vroeg dan te laat. Bijvoorbeeld bij onenigheid over de verdeling, het testament, het ouderlijk huis of de executeur. Of als het gewoon stil is geworden.' },
    { q: 'Hoe snel zijn we eruit?', a: 'Vaak zijn een paar gesprekken van 2 à 3 uur genoeg. Het hangt af van wat er speelt en met hoeveel jullie zijn. Bij de kennismaking zeg ik je eerlijk wat ik verwacht.' },
    { q: 'Wat kost het?', a: 'Je betaalt per uur of per traject. We bespreken het tarief bij de kennismaking, dus vooraf. ', ph: 'Tarieven volgen' },
    { q: 'Blijft het echt onder ons?', a: 'Ja. Iedereen die meedoet, tekent vooraf een mediationovereenkomst met geheimhouding. Pas daarna gaan we praten.' },
  ],
  en: [
    { q: 'What is inheritance mediation?', a: 'You sit down together, with me at the table. I’m independent and don’t take sides. You make the agreements about the estate, I help you get there. Taking part is voluntary.' },
    { q: 'When do I call you?', a: 'Better too early than too late. For example when you disagree about the division, the will, the family home or the executor. Or when things have simply gone quiet.' },
    { q: 'How quickly can we sort it out?', a: 'A few conversations of 2 to 3 hours are often enough. It depends on what’s going on and how many of you there are. At the introduction I’ll tell you honestly what I expect.' },
    { q: 'What does it cost?', a: 'You pay per hour or per process. We discuss the rate at the introduction, so beforehand. ', ph: 'Rates to follow' },
    { q: 'Does it really stay between us?', a: 'Yes. Everyone who takes part signs a mediation agreement with a confidentiality clause first. Only then do we start talking.' },
  ],
};
