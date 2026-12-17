// Bluefish Moods: 24 emoties in 6 categorieën (kleur = conflictpalet).
export type Mood = { file: string; nl: string; en: string };
export type MoodCat = { color: string; nl: string; en: string; descNl: string; descEn: string; items: Mood[] };

const m = (file: string, nl: string, en: string): Mood => ({ file, nl, en });

export const MOODS: MoodCat[] = [
  { color: '8c9fb5', nl: 'Verdriet & gemis', en: 'Sadness & loss', descNl: 'Verlies, rouw, heimwee en ontroering.', descEn: 'Loss, grief, longing and being moved.',
    items: [m('01_rouw', 'Rouw', 'Grief'), m('02_gemis', 'Gemis', 'Missing'), m('03_leegte', 'Leegte', 'Emptiness'), m('04_ontroering', 'Ontroering', 'Being moved')] },
  { color: 'b3a1c5', nl: 'Angst & onzekerheid', en: 'Fear & uncertainty', descNl: 'Zorgen, wantrouwen, overweldiging en twijfel.', descEn: 'Worry, distrust, overwhelm and doubt.',
    items: [m('05_bang_tekort_te_komen', 'Bang tekort te komen', 'Afraid of losing out'), m('06_wantrouwen', 'Wantrouwen', 'Distrust'), m('07_overweldigd', 'Overweldigd', 'Overwhelmed'), m('08_twijfel', 'Twijfel', 'Doubt')] },
  { color: '722f46', nl: 'Boosheid & verzet', en: 'Anger & resistance', descNl: 'Frustratie, onrecht, rivaliteit en verbittering.', descEn: 'Frustration, injustice, rivalry and bitterness.',
    items: [m('09_woede', 'Woede', 'Rage'), m('10_onrecht_gekrenkt', 'Onrecht / gekrenkt', 'Wronged / hurt'), m('11_rivaliteit', 'Rivaliteit', 'Rivalry'), m('12_verbittering', 'Verbittering', 'Bitterness')] },
  { color: 'c99587', nl: 'Schaamte & schuld', en: 'Shame & guilt', descNl: 'Schaamte, schuld, gezichtsverlies en loyaliteitsconflict.', descEn: 'Shame, guilt, losing face and divided loyalties.',
    items: [m('13_schaamte', 'Schaamte', 'Shame'), m('14_schuldgevoel', 'Schuldgevoel', 'Guilt'), m('15_gezichtsverlies', 'Gezichtsverlies', 'Losing face'), m('16_loyaliteitsconflict', 'Loyaliteitsconflict', 'Divided loyalties')] },
  { color: 'a3a39b', nl: 'Terugtrekking & bevriezing', en: 'Withdrawal & freezing', descNl: 'Dichtklappen, afstand nemen, uitputting en machteloosheid.', descEn: 'Shutting down, keeping distance, exhaustion and powerlessness.',
    items: [m('17_dichtklappen', 'Dichtklappen', 'Shutting down'), m('18_gespeelde_onverschilligheid', 'Gespeelde onverschilligheid', 'Feigned indifference'), m('19_uitputting', 'Uitputting', 'Exhaustion'), m('20_machteloosheid', 'Machteloosheid', 'Powerlessness')] },
  { color: '82b0aa', nl: 'Opening & herstel', en: 'Opening & recovery', descNl: 'Opluchting, erkenning, hoop en verbondenheid.', descEn: 'Relief, recognition, hope and connection.',
    items: [m('21_opluchting', 'Opluchting', 'Relief'), m('22_gezien_voelen', 'Gezien voelen', 'Feeling seen'), m('23_hoop', 'Hoop', 'Hope'), m('24_verbondenheid', 'Verbondenheid', 'Connection')] },
];

/** Eén visje per categorie voor de Home-teaser. */
export const TEASER_PICKS = ['03_leegte', '07_overweldigd', '09_woede', '13_schaamte', '17_dichtklappen', '24_verbondenheid'];
