// Vraagpagina's onder Inspiratie: de vraag van de bezoeker voorop, een bekende erfeniszaak als verhaal.
// Elke pagina heeft dezelfde opbouw (views/Vraag.astro). Zet bij elk feit de bron in `sources`
// en pas `checked` aan zodra de tekst opnieuw is nagekeken. Alleen Nederlands.
export type Vraag = {
  slug: string;
  photo: string; // achtervoegsel van de hero-foto, zie .hero-* in style.css
  title: string;
  description: string;
  lead: string;
  figures: [string, string][]; // groot getal, toelichting
  story: { title: string; text: string[]; timeline: [string, string][] };
  quote: { text: string; by: string };
  wrong: { title: string; fish: string; text: string[] };
  numbers: { title: string; tiles: [string, string][]; opinion: { title: string; parts: [number, string][] }; note: string };
  myths: { title: string; intro: string; items: { think: string; fact: string; text: string; law: string }[] };
  calc: { title: string; intro: string; after: string };
  sides: { title: string; text: string[] }[];
  talk: { title: string; intro: string; items: [string, string][]; openerTitle: string; opener: string };
  cta: { title: string; text: string; points: string[]; whatsapp: string };
  checked: string;
  sources: [string, string][];
};

export const VRAGEN: Record<string, Vraag> = {
  onterven: {
    slug: 'kan-ik-mijn-kind-onterven',
    photo: 'inspiratie',
    title: 'Kan ik mijn kind onterven?',
    description: 'Ja, maar je kind kan bijna altijd nog geld opeisen: de legitieme portie. Bereken hoeveel, en lees wat er misging bij de erfenis van Johnny Hallyday.',
    lead: 'Het korte antwoord: ja, maar je kind kan bijna altijd nog de helft van zijn deel opeisen. Het lange antwoord begint met een rockster, zijn dochter en een gitaar die ze niet kreeg.',
    figures: [
      ['110 miljoen', 'platen verkocht Johnny Hallyday, de Franse Elvis'],
      ['€ 100 miljoen', 'zou hij hebben nagelaten. Andere media houden het op enkele tientallen miljoenen'],
      ['0', 'gitaren voor zijn dochter Laura'],
    ],
    story: {
      title: 'Heel Frankrijk nam afscheid. Daarna begon het pas.',
      text: [
        'Parijs, december 2017. Honderden motoren rijden achter de kist over de Champs-Élysées. Tienduizenden fans staan langs de kant. De president spreekt. Zo neemt Frankrijk afscheid van Johnny Hallyday.',
        'Eind januari schrijft zijn dochter Laura een brief aan Laeticia, zijn weduwe. Ze wil de erfenis snel regelen. Een dag later hoort ze wat er in het testament staat. Alles gaat naar Laeticia en de twee jongste dochters. Laura en haar halfbroer David krijgen niets.',
        'Geen gitaar. Geen motor. Zelfs niet de gesigneerde hoes van ‘Laura’, het lied dat hij aan haar opdroeg.',
        'Iemand schrijft online dat ze toch al genoeg geld hebben. David antwoordt: ‘De enige die het hier over geld heeft, ben jij!’',
      ],
      timeline: [
        ['Juli 2014', 'Hallyday tekent zijn testament in Los Angeles. Het is niet zijn eerste.'],
        ['December 2017', 'Hij overlijdt. Hij is 74.'],
        ['12 februari 2018', 'Laura maakt bekend dat ze het testament aanvecht. David sluit zich aan.'],
        ['24 mei 2018', 'De rechter stelt mediation voor. Laura en David willen wel. De andere kant niet, zeggen hun advocaten.'],
        ['Mei 2019', 'De Franse rechter mag oordelen, want volgens hem woonde Hallyday in Frankrijk.'],
        ['3 juli 2020', 'Er is toch een akkoord. 771 dagen na het voorstel om te gaan praten.'],
      ],
    },
    quote: {
      text: 'Het gaat me nog steeds door merg en been dat ik geen afscheid van je heb kunnen nemen, papa. Weet je dat eigenlijk wel?',
      by: 'Laura Smet in een open brief aan haar overleden vader, februari 2018 (vrij vertaald)',
    },
    wrong: {
      title: 'Waar ging het mis?',
      fish: '10_onrecht_gekrenkt',
      text: [
        'Misschien had hij een goede reden. Zijn kinderen konden het hem niet meer vragen. Een testament vertelt wie wat krijgt. Het vertelt niet wat je voor iemand voelt.',
        'En dus vult je kind dat zelf in. Dan gaat het niet meer over een gitaar. Dan gaat het over de vraag: hield hij wel van mij?',
      ],
    },
    numbers: {
      title: 'Dit speelt niet alleen bij rocksterren',
      tiles: [
        ['13%', 'van de ouders wil een kind onterven (peiling, 2015)'],
        ['47%', 'van de Nederlanders heeft geen contact meer met een of meer familieleden (peiling, 2015)'],
        ['1 op de 4', 'Nederlanders heeft of had ruzie in de familie over een erfenis (panel, 2023)'],
      ],
      opinion: {
        title: 'Moet een onterfd kind altijd iets kunnen opeisen?',
        parts: [[40, 'Ja, altijd'], [40, 'Hangt ervan af'], [19, 'Nee, nooit']],
      },
      note: 'Rijksuniversiteit Groningen voor het WODC, 1.522 mensen, 2024. Het kabinet besloot in 2026: de legitieme portie blijft.',
    },
    myths: {
      title: 'Zes dingen die je misschien denkt',
      intro: 'En wat er echt in de wet staat.',
      items: [
        { think: 'Dan krijgt mijn kind dus niets.', fact: 'Toch wel, als het erom vraagt.', text: 'Je kind kan de legitieme portie opeisen: de helft van wat het volgens de wet had gekregen. In geld, niet in spullen.', law: 'art. 4:64 en 4:80 BW' },
        { think: 'Dan geef ik alles vooraf weg.', fact: 'Die route is grotendeels dicht.', text: 'Wat je aan je kinderen schenkt, telt mee, hoe lang geleden ook. Schenk je aan anderen, dan tellen meestal de laatste vijf jaar.', law: 'art. 4:67 BW' },
        { think: 'Mijn kind heeft al genoeg gehad.', fact: 'Dat kan echt schelen.', text: 'Wat je dit kind al schonk, gaat van zijn of haar legitieme portie af. Gewone cadeaus tellen niet mee. Bewaar dus bewijs.', law: 'art. 4:69 en 4:70 BW' },
        { think: 'De rest van de familie blijft erbuiten.', fact: 'Je administratie komt op tafel.', text: 'Je onterfde kind mag alle papieren inzien die nodig zijn voor de berekening. De andere erfgenamen moeten die geven.', law: 'art. 4:78 BW' },
        { think: 'Mijn kleinkinderen krijgen dan ook niets.', fact: 'Juist wel.', text: 'Staat er niets over in je testament? Dan erven de kinderen van je onterfde kind in zijn of haar plaats.', law: 'art. 4:12 BW' },
        { think: 'Getekend is getekend.', fact: 'Nee. Je mag altijd terug.', text: 'Zolang je leeft en wilsbekwaam bent, kun je je testament herroepen of veranderen. Ook na een goed gesprek.', law: 'art. 4:42 BW' },
      ],
    },
    calc: {
      title: 'Om hoeveel geld gaat het bij jullie?',
      intro: 'Vul grofweg in wat je nalaat. Je gegevens blijven op je eigen scherm.',
      after: 'Dit is het makkelijke deel. Wat je tegen je kind zegt, rekent niemand voor je uit.',
    },
    sides: [
      { title: 'Woon je in het buitenland?', text: [
        'Filmcomponist Maurice Jarre woonde in Californië en liet alles na aan zijn vrouw. Zijn kinderen, onder wie Jean-Michel Jarre, vochten dat aan tot in Straatsburg. In 2024 verloren ze, bijna vijftien jaar na zijn dood.',
        'Buiten Nederland geldt vaak het erfrecht van het land waar je woont. Als Nederlander kun je in je testament kiezen voor Nederlands recht. Vraag het je notaris.',
      ] },
      { title: 'Ben jij het kind?', text: [
        'Wacht dan niet te lang. Je hebt hooguit vijf jaar na het overlijden om te zeggen dat je je legitieme portie wilt. Erfgenamen mogen je een kortere, redelijke termijn geven. Het geld kun je op zijn vroegst na zes maanden opeisen.',
        'Leven je ouders nog? Dan is er iets wat Laura niet meer had: tijd om het te vragen. Ook daar help ik bij.',
      ] },
    ],
    talk: {
      title: 'Drie vragen voordat je naar de notaris gaat',
      intro: 'Ik oordeel niet over je keuze. Maar deze drie vragen zou ik je wel stellen.',
      items: [
        ['Wat wil je hiermee zeggen?', 'Wil je iemand beschermen, iets rechtzetten of iemand raken? Schrijf het op in één zin en lees hem morgen nog eens.'],
        ['Van wie hoort je kind het?', 'Van jou, nu het nog iets kan terugzeggen? Of straks uit een testament?'],
        ['Wat zou je van gedachten doen veranderen?', 'Een excuus? Een bezoek? Een telefoontje? En weet je kind dat?'],
      ],
      openerTitle: 'Zo kun je beginnen',
      opener: 'Ik ben bezig met mijn testament. Er staat iets in dat jou raakt. Ik wil dat je het van mij hoort, en ik wil horen wat jij ervan vindt.',
    },
    cta: {
      title: 'Laat je kind het niet uit je testament horen.',
      text: 'Praat eerst met mij. Je hoeft nog niets te hebben besloten, en je kind hoeft nog van niets te weten.',
      points: ['Je krijgt mij, geen callcenter.', 'Wat je vertelt, blijft tussen ons.', 'De kennismaking is vrijblijvend.'],
      whatsapp: 'Hoi Michael, ik las je stuk over onterven. Ik wil er graag eens over praten.',
    },
    checked: '24 december 2026',
    sources: [
      ['Burgerlijk Wetboek Boek 4, geldend vanaf 1 juli 2025', 'https://wetten.overheid.nl/BWBR0002761/2025-07-01'],
      ['Rijksoverheid over onterven', 'https://www.rijksoverheid.nl/onderwerpen/erven/vraag-en-antwoord/kan-ik-mijn-echtgenoot-en-kinderen-onterven'],
      ['Juridisch Loket over de legitieme portie', 'https://www.juridischloket.nl/familie-en-relatie/erfenis/onterven-kind/'],
      ['Rijksoverheid over erfrecht in het buitenland', 'https://www.rijksoverheid.nl/onderwerpen/erven/vraag-en-antwoord/welk-erfrecht-geldt-er-als-ik-als-nederlander-in-het-buitenland-woon'],
      ['NOS over de peiling van Netwerk Notarissen, 2015', 'https://nos.nl/artikel/2073611-meer-nederlanders-verliezen-contact-met-familieleden.html'],
      ['Hart van Nederland-panel, 2023', 'https://www.hartvannederland.nl/algemeen-nieuws/artikelen/oma-dood-bonje-in-de-tent-kwart-van-de-nederlanders-heeft-ruzie-over-erfenis'],
      ['WODC, 2024', 'https://www.wodc.nl/actueel/nieuws/2024/11/18/nog-steeds-veel-draagvlak-voor-opeisen-deel-erfenis-door-onterfde-kinderen'],
      ['Advocatie over het kabinetsbesluit, 2026', 'https://www.advocatie.nl/nieuws/kabinet-ziet-geen-reden-voor-afschaffing-legitieme-portie/'],
      ['NBC News, december 2017', 'https://www.nbcnews.com/pop-culture/music/tears-pomp-extravagance-france-mourns-rocker-johnny-hallyday-n828121'],
      ['Yahoo News, februari 2018', 'https://www.yahoo.com/news/inheritance-battle-over-johnny-hallyday-181636696.html'],
      ['La Libre, 12 februari 2018', 'https://www.lalibre.be/lifestyle/people/2018/02/12/succession-de-johnny-laeticia-hallyday-exprime-son-ecoeurement-suite-a-la-procedure-de-laura-smet-et-david-hallyday-3XMJZSWGXZDLPE4SGMHZHCDIYY/'],
      ['La Libre over David, februari 2018', 'https://www.lalibre.be/lifestyle/people/2018/02/13/david-hallyday-brise-par-le-contenu-du-testament-de-johnny-sort-du-silence-3NQAOWYYZ5EA3NHZLU5QMGURXQ/'],
      ['Purepeople, maart 2018', 'https://www.purepeople.com/article/johnny-hallyday-laura-smet-son-ultime-lettre-a-laeticia-avant-le-tribunal_a277639/1'],
      ['L’Avenir, mei 2018', 'https://www.lavenir.net/actu/monde/2018/05/24/heritage-de-johnny-hallyday-laeticia-refuse-la-mediation-avec-david-et-laura-U4OISHAO3NBVFLD232VBE6EEIA/'],
      ['Tendance Ouest, mei 2019', 'https://www.tendanceouest.com/actualite-323521-heritage-hallyday-la-justice-francaise-s-estime-competente-revers-judiciaire-pour-laeticia'],
      ['L’Avenir, juli 2020', 'https://www.lavenir.net/cnt/dmf20200703_01488423/heritage-de-johnny-hallyday-laeticia-annonce-un-accord-definitif-avec-laura-smet'],
      ['Actu-Juridique over de zaak-Jarre', 'https://www.actu-juridique.fr/civil/personnes-famille/lexheredation-dun-heritier-reservataire-est-conforme-a-la-convention-europeenne-des-droits-de-lhomme/'],
    ],
  },
};
