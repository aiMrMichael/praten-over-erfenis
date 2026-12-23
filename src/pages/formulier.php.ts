// Bouwt /formulier.php uit src/lib/formulier.php, met de producten en contactgegevens erin.
import type { APIRoute } from 'astro';
import bron from '../lib/formulier.php?raw';
import { DOWNLOADS } from '../data/downloads';
import { SITE } from '../config/site';
const c = SITE.company;
const gegevens = {
  naam: SITE.name, mail: SITE.email, site: 'https://pratenovererfenis.nl',
  ondertekening: `${SITE.mediator}\n${SITE.name}\n${c.name}, ${c.street}, ${c.city}\nKvK ${c.kvk}, btw ${c.vat}\n${SITE.email}, ${SITE.phoneDisplay}`,
  producten: Object.fromEntries(DOWNLOADS.map((d) => [d.slug, { nl: d.text.nl.name, en: d.text.en.name, prijs: d.price }])),
};
export const GET: APIRoute = () => new Response(bron.replace('%%GEGEVENS%%', () => JSON.stringify(gegevens, null, 1)));
