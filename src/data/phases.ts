// De zes kleuren van een conflict (Werkwijze).
import type { Lang } from '../i18n/ui';
export type Phase = { color: string; title: string; text: string; fish: string };

const FISH = ['03_leegte', '06_wantrouwen', '09_woede', '16_loyaliteitsconflict', '19_uitputting', '21_opluchting'];
const COLORS = ['blue', 'purple', 'red', 'orange', 'grey', 'green'];

const TEXT: Record<Lang, [string, string][]> = {
  nl: [
    ['Koud conflict', 'Jullie praten niet meer. Het is stil. Maar onder die stilte zit van alles.'],
    ['Olie op het vuur', 'Een opmerking hier, een appje daar. Ineens is alles groot.'],
    ['De clash', 'Het komt tot ruzie. Dat doet pijn. Maar hier kan ook iets gaan bewegen.'],
    ['Het gesprek', 'Jullie gaan weer met elkaar in gesprek. En luisteren. Maar dan écht.'],
    ['Water bij de wijn', 'Je ziet de ander weer. Je geeft wat, je krijgt wat. Soms zelfs vergeving.'],
    ['Opluchting', 'Het is geregeld. Je haalt weer adem. En je bent nog steeds familie.'],
  ],
  en: [
    ['Cold conflict', "You've stopped talking. It's quiet. But a lot is going on beneath that silence."],
    ['Fuel on the fire', 'A remark here, a text there. Suddenly everything feels huge.'],
    ['The clash', 'It comes to a row. That hurts. But this is also where things can start to move.'],
    ['The conversation', 'You start talking again. And listening. Really listening.'],
    ['Meeting halfway', 'You see the other person again. You give a little, you get a little. Sometimes even forgiveness.'],
    ['Relief', "It's sorted. You can breathe again. And you're still family."],
  ],
};

export const phases = (lang: Lang): Phase[] =>
  TEXT[lang].map(([title, text], i) => ({ color: COLORS[i], title, text, fish: FISH[i] }));
