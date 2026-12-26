// Centrale instellingen. Pas hier contactgegevens, HubSpot en socials aan.
export const SITE = {
  name: 'Praten over Erfenis',
  mediator: 'Michael van Emde Boas',
  company: {
    name: 'Michael van Emde Boas, Consultancy bv',
    kvk: '78700159',
    vat: 'NL861499621B01',
    street: 'Waarderweg 54a',
    city: '2031 BP Haarlem',
  },
  // Schakelaar voor alles wat over MfN gaat (merk, titel, reglement, klachtenregeling, FAQ).
  // Pas op true zetten als MfN de inschrijving heeft bevestigd: het examen alleen is niet genoeg.
  mfn: { registered: false as boolean, number: '' as string },
  hubspot: {
    portal: '4798707',
    region: 'na1',
    form: { nl: 'bb975b67-cdb0-4318-8431-88d5513aaa26', en: 'bb975b67-cdb0-4318-8431-88d5513aaa26' }, // zelfde formulier
  },
  phoneDisplay: '085 369 85 65',
  phoneTel: '+31853698565',
  whatsapp: '31624770868', // mobiel nummer: WhatsApp staat (nog) niet op het 085-nummer
  email: 'winwin@pratenovererfenis.nl',
  // Openbare client-id van PayPal, hoort bij alle betaalknoppen van dit account.
  paypalClientId: 'BAA1mvfFK0wYeEREKkbBxpUN69uRnzex4gLDgLKoy0DXfgi8NuEN1gZzM6yf1F3cxJOiVMXkxdgQocvA-c',
  bookingUrl: 'https://meetings.hubspot.com/hubspot37?embed=true', // HubSpot Meetings
  cmsUrl: 'https://praatovererfenis.nl', // bestaande WordPress = blogbron (REST API)
  socials: {
    linkedin: 'https://www.linkedin.com/in/michaelvanemdeboasphotography/',
    instagram: 'https://www.instagram.com/mrpixshaker/',
    facebook: 'https://www.facebook.com/michaelvanemdeboas',
  },
} as const;

// Google Maps-routelink: opent pas na een klik, er laadt niets van Google op de site zelf.
export const routeLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${SITE.company.street}, ${SITE.company.city}`)}`;

export const waLink = `https://wa.me/${SITE.whatsapp}`;
