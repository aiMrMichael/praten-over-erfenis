// Veelgestelde vragen (Mediation). `ph` = zichtbaar placeholder-label achter het antwoord.
import type { Lang } from '../i18n/ui';
import { SITE } from '../config/site';
import { MFN } from './mfn';
import { sessions } from './sessies';
const reg = SITE.mfn.registered; // zonder MfN-inschrijving mag de site niet naar MfN verwijzen
export type Faq = { q: string; a: string; ph?: string; link?: [string, string] };

export const FAQ: Record<Lang, Faq[]> = {
  nl: [
    { q: 'Wat is erfenismediation?', a: 'Jullie gaan samen om tafel, met mij erbij. Ik ben onafhankelijk en kies geen kant. Jullie maken de afspraken over de nalatenschap, ik help jullie daar te komen. Meedoen is vrijwillig. Stoppen mag altijd.' },
    { q: 'Wanneer bel ik je?', a: 'Liever te vroeg dan te laat. Bijvoorbeeld bij onenigheid over de verdeling, het testament, het ouderlijk huis of de executeur. Of als het gewoon stil is geworden.' },
    { q: 'Hoe snel zijn we eruit?', a: 'Vaak zijn een paar gesprekken van 2 à 3 uur genoeg. Het hangt af van wat er speelt en met hoeveel jullie zijn. Bij de kennismaking zeg ik je eerlijk wat ik verwacht.' },
    { q: 'Wat kost het?', a: '' + sessions('nl').costs + ' Dat is inclusief btw. De prijs spreken we vooraf af en staat in de mediationovereenkomst. Heb je een laag inkomen? Dan betaalt de overheid misschien mee, met een mediationtoevoeging. Zeg het me bij de kennismaking. Kan het niet via mij, dan verwijs ik je naar een mediator bij wie het wel kan.', link: ['Bekijk de voorwaarden', 'https://www.rechtsbijstand.nl/mediation-rechtsbijstand/voorwaarden'] },
    { q: 'Blijft het echt onder ons?', a: 'Ja. Iedereen die meedoet, tekent vooraf een mediationovereenkomst met geheimhouding. Ik ook. We maken geen opnames. En ook wat je me voor die tijd vertelt, houd ik voor me. Er zijn een paar uitzonderingen, bijvoorbeeld als er een misdrijf dreigt.', ...(reg && { link: ['Lees alle uitzonderingen in het reglement', MFN.nl.rules] as [string, string] }) },
    { q: 'Geef je ook juridisch advies?', a: 'Nee. Ik begeleid het gesprek en neem geen besluiten over de erfenis. Dat doen jullie. Wil je weten waar je juridisch staat? Vraag het een notaris of advocaat. Dat kan ook tijdens de mediation.' },
    ...(reg ? [{ q: 'Wat is een MfN-registermediator?', a: 'Een mediator die is ingeschreven in het onafhankelijke kwaliteitsregister van de Mediatorsfederatie Nederland. Daar horen een erkende opleiding, een examen, gedragsregels en een klachtenregeling bij.', link: ['Zo werkt de klachtenregeling', 'klachten.html'] } as Faq] : []),
  ],
  en: [
    { q: 'What is inheritance mediation?', a: 'You sit down together, with me at the table. I’m independent and don’t take sides. You make the agreements about the estate, I help you get there. Taking part is voluntary. You can stop at any time.' },
    { q: 'When do I call you?', a: 'Better too early than too late. For example when you disagree about the division, the will, the family home or the executor. Or when things have simply gone quiet.' },
    { q: 'How quickly can we sort it out?', a: 'A few conversations of 2 to 3 hours are often enough. It depends on what’s going on and how many of you there are. At the introduction I’ll tell you honestly what I expect.' },
    { q: 'What does it cost?', a: '' + sessions('en').costs + ' That includes VAT. We agree the price beforehand and it’s in the mediation agreement. On a low income? Then the Dutch government may share the cost, through a mediation grant (mediationtoevoeging). Tell me when we first talk. If I can’t arrange it, I’ll refer you to a mediator who can.', link: ['See the conditions (in Dutch)', 'https://www.rechtsbijstand.nl/mediation-rechtsbijstand/voorwaarden'] },
    { q: 'Does it really stay between us?', a: 'Yes. Everyone who takes part signs a mediation agreement with a confidentiality clause first. So do I. We make no recordings. And what you tell me before that stays with me too. There are a few exceptions, for example when there is a threat of a crime.', ...(reg && { link: ['Read all exceptions in the regulations', MFN.en.rules] as [string, string] }) },
    { q: 'Do you give legal advice too?', a: 'No. I guide the conversation and don’t make decisions about the inheritance. You do. Want to know where you stand legally? Ask a notary or lawyer. You can do that during the mediation as well.' },
    ...(reg ? [{ q: 'What is an MfN-registermediator?', a: 'A mediator listed in the independent quality register of the Mediatorsfederatie Nederland, the Dutch federation of mediators. That comes with accredited training, an exam, a code of conduct and a complaints procedure.', link: ['How the complaints procedure works', 'klachten.html'] } as Faq] : []),
  ],
};
