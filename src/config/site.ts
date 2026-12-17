// Centrale instellingen. Pas hier contactgegevens, HubSpot en socials aan.
export const SITE = {
  name: 'Praten over Erfenis',
  hubspot: {
    portal: '4798707',
    region: 'na1',
    form: { nl: 'bb975b67-cdb0-4318-8431-88d5513aaa26', en: 'bb975b67-cdb0-4318-8431-88d5513aaa26' }, // zelfde formulier
  },
  phoneDisplay: '+31 (0)6 24 77 08 68',
  phoneTel: '+31624770868',
  whatsapp: '31624770868',
  email: 'michael@pratenovererfenis.nl',
  bookingUrl: 'https://meetings.hubspot.com/hubspot37?embed=true', // HubSpot Meetings
  cmsUrl: 'https://praatovererfenis.nl', // bestaande WordPress = blogbron (REST API)
  socials: {
    linkedin: 'https://www.linkedin.com/in/michaelvanemdeboasphotography/',
    instagram: 'https://www.instagram.com/mrpixshaker/',
    facebook: 'https://www.facebook.com/michaelvanemdeboas',
  },
} as const;

export const waLink = `https://wa.me/${SITE.whatsapp}`;
