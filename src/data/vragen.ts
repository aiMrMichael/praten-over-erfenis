// Vraagpagina's onder Inspiratie: de vraag van de bezoeker voorop, een bekende erfeniszaak als verhaal.
// Elke pagina heeft dezelfde opbouw (views/Vraag.astro). Zet bij elk feit de bron in `sources`
// en pas `checked` aan zodra de tekst opnieuw is nagekeken. Alleen Nederlands.
export type Vraag = {
  slug: string;
  photo: string; // achtervoegsel van de hero-foto, zie .hero-* in style.css
  title: string;
  description: string;
  lead: string;
  story: { title: string; intro: string[]; timeline: [string, string][] };
  wrong: { title: string; fish: string; text: string[] };
  law: {
    title: string;
    intro: string;
    rules: [string, string][];
    example: { title: string; intro: string; groups: { label: string; bars: [string, number][] }[]; note: string };
  };
  aside: { title: string; text: string[] };
  talk: { title: string; text: string[] };
  questions: { title: string; intro: string; items: [string, string][] };
  cta: { fish: string; text: string };
  checked: string;
  sources: [string, string][];
};

export const VRAGEN: Record<string, Vraag> = {
  onterven: {
    slug: 'kan-ik-mijn-kind-onterven',
    photo: 'inspiratie',
    title: 'Kan ik mijn kind onterven?',
    description: 'Ja, met een testament. Maar je kind kan bijna altijd nog geld opeisen: de legitieme portie. Zo werkt het, en dit leert de erfenis van Johnny Hallyday.',
    lead: 'Ja, met een testament. Maar je kind kan daarna nog wel geld opeisen: de helft van wat het anders had gekregen. Dat heet de legitieme portie.',
    story: {
      title: 'Geen gitaar, geen motor',
      intro: [
        'Johnny Hallyday was een van de grootste rocksterren van Frankrijk. In 2014 liet hij in Californië een testament maken. Alles ging naar zijn vrouw Laeticia en hun twee jongste dochters. Zijn oudste kinderen, David en Laura, kregen niets.',
        'Laura zegt dat ze dat pas na zijn dood hoorde. Geen gitaar, geen motor, lieten haar advocaten weten. Zelfs niet de gesigneerde hoes van ‘Laura’, het lied dat hij voor haar zong.',
      ],
      timeline: [
        ['2014', 'Het testament wordt getekend, in Californië.'],
        ['December 2017', 'Johnny Hallyday overlijdt. Hij is 74.'],
        ['Februari 2018', 'Laura maakt bekend dat ze naar de rechter stapt. David doet mee.'],
        ['Mei 2018', 'De rechter stelt mediation voor. David en Laura willen wel. De andere kant niet, zeggen hun advocaten.'],
        ['Mei 2019', 'De Franse rechter mag over de zaak oordelen, want volgens hem woonde Hallyday in Frankrijk.'],
        ['Juli 2020', 'Er is toch een akkoord. Ruim twee jaar later, en buiten de rechter om.'],
      ],
    },
    wrong: {
      title: 'Waar ging het mis?',
      fish: '10_onrecht_gekrenkt',
      text: [
        'Misschien had hij een goede reden. Dat weten we niet. En dat is precies het punt: zijn kinderen moesten het doen met een testament, en konden hem niets meer vragen.',
        'Dan gaat het al snel niet meer over geld. Dan gaat het over de vraag: hield hij wel van mij?',
      ],
    },
    law: {
      title: 'Hoe zit dat in Nederland?',
      intro: 'Je mag je kind onterven. Dat regel je in een testament, bij de notaris. Helemaal niets nalaten lukt alleen als je kind het erbij laat zitten.',
      rules: [
        ['Je kind krijgt geld, geen spullen', 'De legitieme portie is de helft van wat je kind zonder testament had gekregen. Het is een bedrag. De ring of het fotoalbum kan je kind er niet mee opeisen.'],
        ['Je kind moet er zelf om vragen', 'Dat moet binnen vijf jaar na het overlijden. Soms eerder, als de erfgenamen een redelijke termijn stellen. Niemand is verplicht je kind te laten weten dat je bent overleden.'],
        ['Uitbetalen kan lang duren', 'Op zijn vroegst na zes maanden. Leeft je partner nog? Dan krijgt je kind het geld vaak pas als ook je partner is overleden.'],
        ['Schenkingen tellen vaak mee', 'Alles vooraf weggeven helpt dus meestal niet. Wat je aan je kinderen schonk, telt mee in de berekening.'],
        ['Denk aan je kleinkinderen', 'Heeft je onterfde kind zelf kinderen? Dan erven zij in zijn of haar plaats, tenzij je testament iets anders zegt.'],
      ],
      example: {
        title: 'Een voorbeeld',
        intro: 'Je hebt twee kinderen en geen partner. Je laat € 300.000 na. In je testament staat dat alles naar je dochter gaat.',
        groups: [
          { label: 'Zonder testament', bars: [['Dochter', 150000], ['Zoon', 150000]] },
          { label: 'Zoon onterfd, en hij vraagt zijn legitieme portie', bars: [['Dochter', 225000], ['Zoon', 75000]] },
        ],
        note: 'Na aftrek van schulden, zonder schenkingen en vóór erfbelasting.',
      },
    },
    aside: {
      title: 'En als je in het buitenland woont?',
      text: [
        'Dan kan het heel anders lopen. Filmcomponist Maurice Jarre woonde in Californië en liet alles na aan zijn vrouw. Zijn kinderen, onder wie Jean-Michel Jarre, vochten dat aan tot bij het Europees Hof voor de Rechten van de Mens. In 2024 verloren ze, bijna vijftien jaar na zijn dood.',
        'Woon je buiten Nederland? Dan geldt vaak het erfrecht van dat land. Als Nederlander kun je in je testament ook voor Nederlands recht kiezen. Vraag een notaris wat dat voor jullie betekent.',
      ],
    },
    talk: {
      title: 'Wat had een gesprek vooraf veranderd?',
      text: [
        'Ik zeg niet dat je je kind niet mag onterven. Dat is jouw keuze, en ik oordeel daar niet over. Ik vraag wel: weet je kind het? En weet je kind waarom?',
        'Een gesprek verandert misschien niets aan je testament. Maar je kind hoort het dan van jou, en kan nog iets terugzeggen. Soms blijkt er iets heel anders te spelen dan geld.',
        'Praten jullie al jaren niet meer? Dan kan ik ertussen zitten. Ik spreek jullie eerst apart en kies geen kant. De notaris regelt het testament, ik help bij het gesprek.',
      ],
    },
    questions: {
      title: 'Drie vragen voor aan de keukentafel',
      intro: 'Begin gerust alleen. Of samen met je partner.',
      items: [
        ['Wat wil ik hiermee zeggen?', 'Wil je iemand beschermen, iets rechtzetten of iets duidelijk maken? Schrijf het op in één zin.'],
        ['Van wie hoort mijn kind het?', 'Van jou, nu het nog kan? Of straks uit een testament?'],
        ['Wat zou mij van gedachten doen veranderen?', 'Een excuus, een bezoek, een telefoontje? Weet je kind dat?'],
      ],
    },
    cta: { fish: '16_loyaliteitsconflict', text: 'Twijfel je? Praat er eerst eens over. Met mij mag ook.' },
    checked: '24 december 2026',
    sources: [
      ['Rijksoverheid over onterven', 'https://www.rijksoverheid.nl/onderwerpen/erven/vraag-en-antwoord/kan-ik-mijn-echtgenoot-en-kinderen-onterven'],
      ['Juridisch Loket over de legitieme portie', 'https://www.juridischloket.nl/familie-en-relatie/erfenis/onterven-kind/'],
      ['Rijksoverheid over erfrecht in het buitenland', 'https://www.rijksoverheid.nl/onderwerpen/erven/vraag-en-antwoord/welk-erfrecht-geldt-er-als-ik-als-nederlander-in-het-buitenland-woon'],
      ['The Irish Times, februari 2018', 'https://www.irishtimes.com/culture/music/johnny-hallyday-s-daughter-to-contest-his-will-1.3389400'],
      ['La Libre, februari 2018', 'https://www.lalibre.be/lifestyle/people/2018/02/13/pourquoi-les-clans-hallyday-sont-en-guerre-AB5XJQ5DYVDFXMSNKUQHMICMAU/'],
      ['L’Avenir, mei 2018', 'https://www.lavenir.net/actu/monde/2018/05/24/heritage-de-johnny-hallyday-laeticia-refuse-la-mediation-avec-david-et-laura-U4OISHAO3NBVFLD232VBE6EEIA/'],
      ['Tendance Ouest, mei 2019', 'https://www.tendanceouest.com/actualite-323521-heritage-hallyday-la-justice-francaise-s-estime-competente-revers-judiciaire-pour-laeticia'],
      ['L’Avenir, juli 2020', 'https://www.lavenir.net/cnt/dmf20200703_01488423/heritage-de-johnny-hallyday-laeticia-annonce-un-accord-definitif-avec-laura-smet'],
      ['Actu-Juridique over de zaak-Jarre', 'https://www.actu-juridique.fr/civil/personnes-famille/lexheredation-dun-heritier-reservataire-est-conforme-a-la-convention-europeenne-des-droits-de-lhomme/'],
    ],
  },
};
