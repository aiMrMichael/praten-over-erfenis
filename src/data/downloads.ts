// Downloadproducten. Eén blok per product; de productpagina, de webshop en de downloadpagina volgen hieruit.
// Online zetten: vul `paypalButton` in. Zolang die leeg is, staat er "Binnenkort" en wordt het betaalde bestand niet gepubliceerd.
import type { Lang } from '../i18n/ui';

type Text = {
  name: string; short: string; title: string; lead: string; alt: [string, string, string];
  steps: [string, string][]; result: [string, string][]; know: [string, string][];
};
export type Download = {
  slug: string;    // adres van de productpagina: /<slug>.html
  file: string;    // bron in downloads/, tegelijk de naam van het bestand dat de klant krijgt
  price: number;   // in euro, inclusief btw
  paypalButton: string; // hostedButtonId uit PayPal; zet daar Auto-return naar /bedankt-<code>.html aan
  code: string;    // onraadbaar deel van het downloadadres. Lekt het uit, kies dan een nieuwe code
  text: Record<Lang, Text>;
};

export const DOWNLOADS: Download[] = [
  {
    slug: 'overzicht-nalatenschap',
    file: 'overzicht-nalatenschap.html',
    price: 147,
    paypalButton: 'SEZAF923WDW28',
    code: '4d7f48815dd4a9970714b03b',
    text: {
      nl: {
        name: 'Overzicht Nalatenschap',
        short: 'Wat is er, en wie krijgt wat? Zet de hele nalatenschap op een rij, van het huis tot de hond. Met erfbelasting, termijnen en een actielijst.',
        title: 'Wat is er? En wie krijgt wat?',
        lead: 'Zolang niemand weet wat er is, praat iedereen langs elkaar heen. Met het Overzicht Nalatenschap zet je alles op een rij. Rustig, in je eigen tempo. Daarna praat je met z’n allen over hetzelfde.',
        alt: ['Het overzicht met erfbelasting, netto boedel en documenten', 'De inventarisatie van een woning, met waarde en documenten', 'De berekening per erfgenaam'],
        steps: [
          ['Gegevens', 'Om wie gaat het, en wie zijn erbij betrokken?'],
          ['Erfklassen', 'Vink aan wat er is. Er zijn 24 soorten: van het huis en de bank tot crypto, huisdieren en laatste wensen.'],
          ['Inventarisatie', 'Wat is het waard, en waar liggen de papieren? Bij elke soort staat wat je nodig hebt en wat de wet erover zegt. Foto’s en documenten voeg je zo toe.'],
          ['Berekening', 'Met of zonder testament. Je ziet per erfgenaam het deel, de vrijstelling, de erfbelasting en wat er overblijft.'],
          ['Overzicht', 'Alles bij elkaar, met termijnen en een actielijst. Klaar om te printen of als pdf te bewaren.'],
        ],
        result: [
          ['Een compleet overzicht', 'Bezittingen, schulden, documenten en wensen. Je ziet meteen wat er nog ontbreekt.'],
          ['Een eerste berekening', 'Wie krijgt wat, en wat gaat er naar de Belastingdienst? Met de tarieven van 2021 tot en met 2027.'],
          ['Een begin van het gesprek', 'Leg het op tafel, of neem het mee naar de notaris. Ook handig als we samen aan tafel gaan.'],
        ],
        know: [
          ['Wat krijg ik precies?', 'Eén bestand dat je opent in je browser: Chrome, Edge, Safari of Firefox. Je hoeft niets te installeren en hebt geen account nodig. Het werkt ook zonder internet.'],
          ['Werkt het op mijn telefoon?', 'Gebruik liever een computer. Op een telefoon of tablet opent het bestand niet altijd goed.'],
          ['Wie ziet wat ik invul?', 'Alleen jij. Alles blijft in je eigen browser. Er gaat niets naar mij of naar een server. Bewaar wel af en toe een werkbestand, dan raak je niets kwijt.'],
          ['Is dit juridisch advies?', 'Nee. Het is algemene informatie met een berekening als houvast. Laat de uitkomst controleren door een notaris of belastingadviseur voordat je iets tekent of aangifte doet.'],
          ['Kan ik mijn aankoop herroepen?', 'Ja, tot 14 dagen na je bestelling, zolang je nog niet hebt gedownload. Zodra je het downloaden start, vervalt je herroepingsrecht. Werkt het bestand niet goed? Dan los ik dat gewoon op.'],
          ['In welke taal is het?', 'Nederlands en Engels. Je wisselt met één klik. De regels zijn die van het Nederlandse erfrecht.'],
        ],
      },
      en: {
        name: 'Estate Overview',
        short: 'What is there, and who gets what? Put the whole estate in order, from the house to the dog. With inheritance tax, deadlines and an action list.',
        title: 'What is there? And who gets what?',
        lead: 'As long as nobody knows what there is, everyone talks at cross purposes. The Estate Overview puts it all in order. Calmly, at your own pace. After that, you’re all talking about the same thing.',
        alt: ['The overview with inheritance tax, net estate and documents', 'The inventory of a home, with value and documents', 'The calculation per heir'],
        steps: [
          ['Details', 'Who is it about, and who is involved?'],
          ['Categories', 'Tick what is there. There are 24 kinds: from the house and the bank to crypto, pets and last wishes.'],
          ['Inventory', 'What is it worth, and where are the papers? Each kind tells you what you need and what the law says. Photos and documents are easy to add.'],
          ['Calculation', 'With or without a will. For each heir you see the share, the exemption, the inheritance tax and what is left.'],
          ['Overview', 'Everything together, with deadlines and an action list. Ready to print or save as a PDF.'],
        ],
        result: [
          ['A complete overview', 'Assets, debts, documents and wishes. You see straight away what is still missing.'],
          ['A first calculation', 'Who gets what, and what goes to the Dutch tax authorities? With the rates for 2021 to 2027.'],
          ['A start to the conversation', 'Put it on the table, or take it to the notary. Also useful when we sit down together.'],
        ],
        know: [
          ['What exactly do I get?', 'One file that you open in your browser: Chrome, Edge, Safari or Firefox. Nothing to install and no account needed. It also works offline.'],
          ['Does it work on my phone?', 'A computer is better. On a phone or tablet the file doesn’t always open properly.'],
          ['Who sees what I fill in?', 'Only you. Everything stays in your own browser. Nothing goes to me or to a server. Do save a work file now and then, so you don’t lose anything.'],
          ['Is this legal advice?', 'No. It’s general information with a calculation to guide you. Have the outcome checked by a notary or tax adviser before you sign anything or file a return.'],
          ['Can I withdraw from my purchase?', 'Yes, up to 14 days after your order, as long as you haven’t downloaded it. Your right of withdrawal ends as soon as you start downloading. File not working properly? Then I’ll simply fix it.'],
          ['Which language is it in?', 'Dutch and English. You switch with one click. The rules are those of Dutch inheritance law.'],
        ],
      },
    },
  },
];

/** Alleen producten met een PayPal-knop: daarvan bestaan de downloadpagina en het bestand. */
export const FOR_SALE = DOWNLOADS.filter((d) => d.paypalButton);
export const euro = (n: number) => `€ ${n}`;
