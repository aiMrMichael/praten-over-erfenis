// Escalatieladder van Friedrich Glasl (Home).
import type { Lang } from '../i18n/ui';

export const GLASL: Record<Lang, [string, string][]> = {
  nl: [
    ['Verharding', 'Jullie zijn het oneens. Nog gewoon zakelijk, maar de toon wordt scherper.'],
    ['Debat', 'Je wilt vooral gelijk krijgen. Je hoort de ander nog, maar luistert niet meer echt.'],
    ['Daden, geen woorden', 'Praten heeft geen zin meer, vind je. Dus regel je het zelf. Zonder overleg.'],
    ['Imago & coalities', 'Je zoekt steun. Bij je partner, een tante, een neef. Er ontstaan kampen.'],
    ['Gezichtsverlies', 'Het wordt persoonlijk. Oude verwijten komen boven. De ander moet ontmaskerd worden.'],
    ['Dreigen', '‘Dan stap ik naar de advocaat.’ Ultimatums, deadlines en stress.'],
    ['Vijandbeeld', 'De ander is de vijand geworden. Als die verliest, voelt dat als winst.'],
    ['Beschadigen', 'Het doel is pijn doen. Ook als het jou zelf iets kost.'],
    ['Samen de afgrond in', 'Niemand wint nog. Alles mag kapot, als de ander maar ook verliest.'],
  ],
  en: [
    ['Hardening', 'You disagree. Still businesslike, but the tone is getting sharper.'],
    ['Debate', 'Mostly you want to be right. You still hear the other person, but you no longer really listen.'],
    ['Actions, not words', 'Talking is pointless, you feel. So you just sort it out yourself. Without consulting anyone.'],
    ['Image & coalitions', 'You look for support. From your partner, an aunt, a cousin. Camps are forming.'],
    ['Loss of face', 'It gets personal. Old accusations resurface. The other must be exposed.'],
    ['Threats', '‘Then I’m calling my lawyer.’ Ultimatums, deadlines and stress.'],
    ['Enemy image', 'The other has become the enemy. If they lose, it feels like winning.'],
    ['Damage', 'The goal is to hurt. Even if it costs you too.'],
    ['Into the abyss together', 'Nobody wins anymore. Everything may break, as long as the other loses too.'],
  ],
};

export const GL_COL = ['#2F5D8C', '#3E5A93', '#544F99', '#6A4C9C', '#8A4486', '#A63C5E', '#C0392B', '#9E2E22', '#74211A'];

/** Drie zones van drie treden: label, type, visje. */
export const GL_ZONES: Record<Lang, [string, string, string][]> = {
  nl: [['Samen eruit komen kan nog', 'win-win', '08_twijfel'], ['Wie wint, wie verliest?', 'win-verlies', '15_gezichtsverlies'], ['Iedereen verliest', 'verlies-verlies', '11_rivaliteit']],
  en: [['You can still sort it out together', 'win-win', '08_twijfel'], ['Who wins, who loses?', 'win-lose', '15_gezichtsverlies'], ['Everybody loses', 'lose-lose', '11_rivaliteit']],
};

export const GLASL_SOURCES = [
  ['Escalatieladder van Glasl (Richtlijnen Jeugdhulp)', 'https://www.richtlijnenjeugdhulp.nl/uploads/2025-04/Escalatieladder.pdf'],
  ['Friedrich Glasl’s model of conflict escalation', 'https://en.wikipedia.org/wiki/Friedrich_Glasl%27s_model_of_conflict_escalation'],
] as const;
