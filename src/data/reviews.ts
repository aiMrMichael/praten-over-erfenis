// "Wat anderen over mij vertellen" (Home en Over Michael). Eén regel per ervaring: korte zin, NL en EN, met alleen een voornaam.
// `akkoord` pas op true zetten als iemand dit echt zei of schreef (opleiding, training of mediation) en toestemming gaf voor zin en naam.
// Zonder akkoord staat een ervaring niet op de site. Bekijken kan met `npm run concept`; dan staat er "Voorbeeld" bij.
export type Review = { nl: string; en: string; naam: string; akkoord: boolean };

export const REVIEWS: Review[] = [
  {
    nl: 'We hadden vanaf het begin het gevoel dat we naar de oplossing toe aan het werken waren.',
    en: 'From the start we felt that we were working towards the solution.',
    naam: 'Marieke', akkoord: false,
  },
  {
    nl: 'Michael straalt rust uit en weet de juiste woorden te gebruiken.',
    en: 'Michael radiates calm and knows how to find the right words.',
    naam: 'Ben', akkoord: false,
  },
];
