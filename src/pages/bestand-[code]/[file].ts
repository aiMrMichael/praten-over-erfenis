// Het betaalde bestand zelf. Wordt alleen gebouwd voor producten met een PayPal-knop.
import type { APIRoute } from 'astro';
import { FOR_SALE } from '../../data/downloads';
import { bouwDownload } from '../../lib/download-bouwen.mjs';
export const getStaticPaths = () => FOR_SALE.map(({ code, file }) => ({ params: { code, file } }));
export const GET: APIRoute = ({ params }) => new Response(bouwDownload(params.file), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
