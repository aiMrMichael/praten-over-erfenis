// Veelgestelde vragen (Mediation). `ph` = zichtbaar placeholder-label achter het antwoord.
import type { Lang } from '../i18n/ui';
export type Faq = { q: string; a: string; ph?: string };

export const FAQ: Record<Lang, Faq[]> = {
  nl: [
    { q: 'Wat is erfenismediation?', a: 'Een vrijwillig traject waarin een onafhankelijke mediator erfgenamen helpt om samen tot afspraken te komen over de nalatenschap.' },
    { q: 'Wanneer kies je voor mediation?', a: 'Als er onenigheid is over de verdeling, het testament, het ouderlijk huis, de executeur of als de communicatie stilligt.' },
    { q: 'Hoe lang duurt het?', a: 'Vaak enkele sessies van 2 à 3 uur, afhankelijk van de situatie en het aantal betrokkenen.' },
    { q: 'Wat kost het?', a: 'Je betaalt per uur of per traject. Tarieven bespreken we vooraf tijdens de kennismaking. ', ph: 'Tarieven volgen' },
    { q: 'Is mediation vertrouwelijk?', a: 'Ja. Alle deelnemers tekenen vooraf een mediationovereenkomst met geheimhouding.' },
  ],
  en: [
    { q: 'What is inheritance mediation?', a: 'A voluntary process in which an independent mediator helps heirs reach agreements about the estate together.' },
    { q: 'When should you choose mediation?', a: 'When there is disagreement about the division, the will, the family home, the executor, or when communication has stalled.' },
    { q: 'How long does it take?', a: 'Often a few sessions of 2 to 3 hours, depending on the situation and the number of people involved.' },
    { q: 'What does it cost?', a: 'You pay per hour or per process. We discuss rates in advance during the introduction. ', ph: 'Rates to follow' },
    { q: 'Is mediation confidential?', a: 'Yes. All participants sign a mediation agreement with confidentiality beforehand.' },
  ],
};
