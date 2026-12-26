// Hoe voel jij je vandaag? Welke woorden bij welk visje horen, en wat ik terugzeg. Gebruikt op gevoel.html (gedrag: public/assets/gevoel.js).
// Woorden zijn het begin van een woord, in kleine letters zonder accenten: "boos" vindt ook "boosheid". Het zijn reguliere expressies.
import type { Lang } from '../i18n/ui';

export const WORDS: Record<Lang, Record<string, string>> = {
  nl: {
    '01_rouw': 'rouw|verdriet|huil|gebroken|treur|droevig|overleden|gestorven|is dood|is er niet meer|is niet meer hier',
    '02_gemis': 'mis\\b|misse|gemis|heimwee|eenza|voel me (?:zo |heel |erg )?alleen|alleen$',
    '03_leegte': 'leeg|somber|depri|verdoofd|voel (?:niks|niets)',
    '04_ontroering': 'ontroer|geraakt|emotione',
    '05_bang_tekort_te_komen': 'bang|angst|tekort|zorgen|bezorgd|onzeker|benauwd|zenuw|nerveus|gespannen',
    '06_wantrouwen': 'wantrouw|argwa|achterdoch|geen vertrouw|vertrouw (?:[a-z\']+ ){0,3}(?:niet|niemand|geen)',
    '07_overweldigd': 'overweld|overspoel|te ?veel|stress|gestres|paniek|chaos|druk\\b|vol hoofd|hoofd (?:zit |is )?vol',
    '08_twijfel': 'twijfel|weet (?:het )?(?:[a-z]+ )?niet|geen idee|verward|in de war|onrust|dubbel',
    '09_woede': 'boos|woede|woest|kwaad|razend|pissig|nijdig|frustr|gefrustr|irrit|geirrit|ruzie',
    '10_onrecht_gekrenkt': 'onrecht|oneerlijk|gekwets|gekrenkt|buitengeslo|verraden|bedrogen|genegeerd|niet (?:gehoord|gezien|serieus|erkend)',
    '11_rivaliteit': 'rival|jaloe|jalou|concurr|voorgetrok|afguns',
    '12_verbittering': 'bitter|verbitter|wrok|haat|rancun|wraak',
    '13_schaamte': 'schaam|beschaamd|gegeneerd',
    '14_schuldgevoel': 'schuld(?!en)|spijt|had ik maar',
    '15_gezichtsverlies': 'gezichtsverl|verneder|voor schut|afgegaan',
    '16_loyaliteitsconflict': 'loyal|klem|verscheurd|tussen twee vuren|tussenin',
    '17_dichtklappen': 'dichtgeklap|dichtklap|klap (?:[a-z]+ )?dicht|sla (?:[a-z]+ )?dicht|geblokk|bevroren|afgesloten|stil\\b',
    '18_gespeelde_onverschilligheid': 'onverschil|boeit|maakt (?:me |mij )?(?:niet|niks|niets) uit|schelen',
    '19_uitputting': 'moe\\b|moeheid|doodmoe|uitgeput|uitput|vermoeid|kapot|doodop|klaar mee|overspannen',
    '20_machteloosheid': 'machtel|hulpelo|radelo|wanhop|hopelo|geen (?:uitweg|controle)',
    '21_opluchting': 'opluch|opgelucht|rustig|kalm|goed\\b|prima|blij|gelukkig|tevreden|fijn',
    '22_gezien_voelen': 'gezien|gehoord|erken|gesteund|dankba',
    '23_hoop': 'hoop|optimis|vertrouwen|positief',
    '24_verbondenheid': 'verbond|liefde|samen\\b|dichtbij|warm',
  },
  en: {
    '01_rouw': 'grie|sad|cry|heartbroken|mourn|sorrow|passed away|died|is dead|is gone',
    '02_gemis': 'miss\\b|missing|homesick|lonel|feel (?:so |very )?alone|alone$',
    '03_leegte': 'empt|numb|depress|gloomy|feel nothing',
    '04_ontroering': 'moved|touched|emotional',
    '05_bang_tekort_te_komen': 'afraid|scared|fear|anxi|worr|insecure|nervous|tense',
    '06_wantrouwen': 'distrust|mistrust|suspicio|no trust|(?:don\'?t|do not|can\'?t|cannot) trust',
    '07_overweldigd': 'overwhelm|too much|stress|panic|chaos|swamped',
    '08_twijfel': 'doubt|don\'?t know|do not know|no idea|confus|unsure|uncertain|restless',
    '09_woede': 'angr|anger|rage|furious|mad\\b|frustrat|irritat|annoyed|pissed',
    '10_onrecht_gekrenkt': 'unfair|injust|hurt|wronged|betray|excluded|left out|ignored|not (?:heard|seen|taken seriously)',
    '11_rivaliteit': 'rival|jealous|envi|compet',
    '12_verbittering': 'bitter|resent|hate|grudge|revenge',
    '13_schaamte': 'asham|shame|embarrass',
    '14_schuldgevoel': 'guilt|regret|if only|sorry',
    '15_gezichtsverlies': 'humiliat|los(?:t|ing) face',
    '16_loyaliteitsconflict': 'loyal|torn|caught in the middle|in between',
    '17_dichtklappen': 'shut(?:ting)? down|frozen|blocked|silent|closed off',
    '18_gespeelde_onverschilligheid': 'indifferen|don\'?t care|do not care|whatever',
    '19_uitputting': 'tired|exhaust|worn out|drained|fed up',
    '20_machteloosheid': 'powerless|helpless|hopeless|desperate|no way out',
    '21_opluchting': 'relie|calm|good\\b|fine\\b|great|happy|glad|okay|ok\\b',
    '22_gezien_voelen': 'seen|heard|recogni|supported|grateful|thankful',
    '23_hoop': 'hope(?!less)|hoping|optimis|positive|confident',
    '24_verbondenheid': 'connect|love|together|close to',
  },
};

/** Bij deze woorden eerst hulp aanbieden, geen visje. */
export const HELP: Record<Lang, string> = {
  nl: 'zelfmoord|zelfdod|suicid|(?:niet|niks|niets) meer (?:leven|verder)|(?:leven|wakker worden) (?:[a-z]+ )?niet meer|wil (?:gewoon |liever )?dood|(?:dat ik|was ik|ik was|liever) dood|wil (?:er |hier )?(?:[a-z]+ )?niet meer (?:zijn|hier)|zie het (?:[a-z]+ )?niet meer zitten|klaar met (?:het leven|alles|dit alles)|einde aan (?:mijn|m\'n|het) leven|mezelf (?:iets |wat )?(?:aan ?doe|pijn)|zelfbeschad',
  en: 'suicid|kill myself|end (?:it all|my life)|want to die|better off dead|wish i (?:was|were) dead|don\'?t want to (?:live|be here|wake up)|do not want to live|can\'?t go on|hurt myself|harm myself|self.?harm',
};

/** Wat ik terugzeg, per kleur (zelfde volgorde als MOODS). */
export const REPLY: Record<Lang, string[]> = {
  nl: [
    'Je mist iemand. En ondertussen moet er van alles geregeld worden. Dat is veel tegelijk. Begin klein: vertel één iemand wat je het meest mist.',
    'Je weet niet waar je aan toe bent. Dat maakt onrustig. Schrijf eens op wat je nu het liefst wilt weten. Met één vraag kun je al een gesprek beginnen.',
    'Boosheid zegt vaak: hier klopt iets niet. Er zit meestal iets onder dat je belangrijk vindt. Wat wil je dat de ander eindelijk ziet?',
    'Dit zeg je niet makkelijk hardop. Toch hoef je het niet alleen te dragen. Het lucht vaak op als je het vertelt aan iemand die geen kant kiest.',
    'Even niets meer willen horen mag. Soms houd je het alleen zo vol. Zeg dan wel: ik kom erop terug. Zo blijft de deur op een kier.',
    'Mooi. Juist nu lukt praten vaak het best. Is er iemand die je al een tijd wilt bellen? Vandaag is een goede dag.',
  ],
  en: [
    'You miss someone. And meanwhile there’s so much to arrange. That’s a lot at once. Start small: tell one person what you miss most.',
    'You don’t know where you stand. That makes anyone restless. Write down what you most want to know right now. One question is enough to start a conversation.',
    'Anger often says: something isn’t right here. There’s usually something underneath that matters to you. What do you want the other person to finally see?',
    'This isn’t easy to say out loud. Still, you don’t have to carry it alone. It often helps to tell someone who doesn’t take sides.',
    'It’s fine not to want to hear any more for a while. Sometimes that’s the only way to keep going. Do say: I’ll come back to this. That keeps the door ajar.',
    'Lovely. This is often when talking works best. Is there someone you’ve been meaning to call? Today is a good day.',
  ],
};
