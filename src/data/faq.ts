// Veelgestelde vragen (Mediation). `ph` = zichtbaar placeholder-label achter het antwoord.
import type { Lang } from '../i18n/ui';
import { MFN } from './mfn';
export type Faq = { q: string; a: string; ph?: string; link?: [string, string] };

export const FAQ: Record<Lang, Faq[]> = {
  nl: [
    { q: 'Wat is erfenismediation?', a: 'Jullie gaan samen om tafel, met mij erbij. Ik ben onafhankelijk en kies geen kant. Jullie maken de afspraken over de nalatenschap, ik help jullie daar te komen. Meedoen is vrijwillig.' },
    { q: 'Wanneer bel ik je?', a: 'Liever te vroeg dan te laat. Bijvoorbeeld bij onenigheid over de verdeling, het testament, het ouderlijk huis of de executeur. Of als het gewoon stil is geworden.' },
    { q: 'Hoe snel zijn we eruit?', a: 'Vaak zijn een paar gesprekken van 2 à 3 uur genoeg. Het hangt af van wat er speelt en met hoeveel jullie zijn. Bij de kennismaking zeg ik je eerlijk wat ik verwacht.' },
    { q: 'Wat kost het?', a: 'Je betaalt per uur of per traject. Het tarief spreken we vooraf af en staat in de mediationovereenkomst. Heb je een laag inkomen? Dan betaalt de overheid misschien mee, met een mediationtoevoeging. Dat zoeken we bij de start samen uit.', link: ['Bekijk de voorwaarden', 'https://www.rechtsbijstand.nl/mediation-rechtsbijstand/voorwaarden'], ph: 'Tarieven volgen' },
    { q: 'Blijft het echt onder ons?', a: 'Ja. Iedereen die meedoet, tekent vooraf een mediationovereenkomst met geheimhouding. Ik ook. Er zijn een paar uitzonderingen, en die staan in het MfN-reglement.', link: ['Lees het reglement', MFN.nl.rules] },
    { q: 'Geef je ook juridisch advies?', a: 'Nee. Ik begeleid het gesprek en neem geen besluiten over de erfenis. Dat doen jullie. Wil je weten waar je juridisch staat? Vraag het een notaris of advocaat. Dat kan ook tijdens de mediation.' },
    { q: 'Wat is een MfN-registermediator?', a: 'Een mediator die is ingeschreven in het onafhankelijke kwaliteitsregister van de Mediatorsfederatie Nederland. Daar horen een erkende opleiding, een examen, gedragsregels en een klachtenregeling bij.', link: ['Zo werkt de klachtenregeling', 'klachten.html'] },
  ],
  en: [
    { q: 'What is inheritance mediation?', a: 'You sit down together, with me at the table. I’m independent and don’t take sides. You make the agreements about the estate, I help you get there. Taking part is voluntary.' },
    { q: 'When do I call you?', a: 'Better too early than too late. For example when you disagree about the division, the will, the family home or the executor. Or when things have simply gone quiet.' },
    { q: 'How quickly can we sort it out?', a: 'A few conversations of 2 to 3 hours are often enough. It depends on what’s going on and how many of you there are. At the introduction I’ll tell you honestly what I expect.' },
    { q: 'What does it cost?', a: 'You pay per hour or per process. We agree the rate beforehand and it’s in the mediation agreement. On a low income? Then the Dutch government may share the cost, through a mediation grant (mediationtoevoeging). We’ll look into that together at the start.', link: ['See the conditions (in Dutch)', 'https://www.rechtsbijstand.nl/mediation-rechtsbijstand/voorwaarden'], ph: 'Rates to follow' },
    { q: 'Does it really stay between us?', a: 'Yes. Everyone who takes part signs a mediation agreement with a confidentiality clause first. So do I. There are a few exceptions, and those are in the MfN regulations.', link: ['Read the regulations', MFN.en.rules] },
    { q: 'Do you give legal advice too?', a: 'No. I guide the conversation and don’t make decisions about the inheritance. You do. Want to know where you stand legally? Ask a notary or lawyer. You can do that during the mediation as well.' },
    { q: 'What is an MfN-registermediator?', a: 'A mediator listed in the independent quality register of the Mediatorsfederatie Nederland, the Dutch federation of mediators. That comes with accredited training, an exam, a code of conduct and a complaints procedure.', link: ['How the complaints procedure works', 'klachten.html'] },
  ],
};
