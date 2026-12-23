# Praten over Erfenis – website v2 (Astro)

Statische site in Astro. NL in de root, EN in `/en/`. Dezelfde URL's als v1 (de Python-generator).

**Huisstijl:** volgt het sponsorbord. Nachtblauw `#112D44`, mint `#A5DFB7`, wit; koppen in Titillium Web, tekst in Barlow (zelf gehost). De zes conflictkleuren zijn alleen voor de fasen en de escalatieladder. **Toon:** persoonlijk, snel en vertrouwelijk. Korte zinnen, je/jij, Michael spreekt als "ik". Geen harde beloftes over termijnen.

## Starten

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # bouwt naar dist/
```

Node 22.12+ nodig.

## Structuur

```
src/
├─ config/site.ts        Contactgegevens, HubSpot, WordPress-URL, socials
├─ i18n/ui.ts            Menu, knoppen en footer per taal + helpers (pick, rootOf)
├─ data/                 Alle content, NL en EN naast elkaar
│  ├─ promise.ts         De belofte: persoonlijk, snel, vertrouwelijk
│  ├─ glasl.ts           Escalatieladder (9 treden, 3 zones, bronnen)
│  ├─ wave.ts            Erfenisgolf: bronnen, cijfertegels, overlijdens, "Waarom nu"
│  ├─ moods.ts           Bluefish Moods (24 emoties, 6 categorieën)
│  ├─ phases.ts          De zes kleuren van een conflict
│  ├─ werkwijze.ts       Stappen van het traject
│  ├─ faq.ts             Veelgestelde vragen
│  ├─ mfn.ts             Links naar de officiële MfN-documenten
│  └─ inspiratie.ts      Voorbeeldposts en -producten
├─ components/           Eén component per blok
│  ├─ Hero, ContactCtas, CtaBand, Fish, Ph, Sources
│  ├─ Promise, GlaslLadder, WaveHome, WaveMediation, DeathsChart
│  └─ Phases, MoodsTeaser, MoodsFull
├─ layouts/Base.astro    <head>, header, footer, WhatsApp-knop, site.js
├─ views/                Eén template per pagina, met een `lang`-prop
│  └─ Home, Werkwijze, Mediation, Inspiratie, OverMichael, Contact, Klachten, Privacy, Artikel
└─ pages/                Dunne routes: index.astro → <Home lang="nl" />
   └─ en/                Idem voor Engels
public/assets/           style.css, site.js, logo, favicon, fonts/, img/ (hero's), moods/ (visjes)
```

**Tekst aanpassen?** Kijk eerst in `src/data/`. Teksten die maar op één plek staan, staan in de view van die pagina. **Nieuwe pagina?** Maak een view in `src/views/` en twee routes in `src/pages/` en `src/pages/en/`. Zet de link in het menu in `src/i18n/ui.ts`.

## MfN-regels

Het merk en logo "MfN-registermediator" hoort bij Michael als persoon, niet bij de site of de bv (Reglement certificeringsmerk MfN 2023, art. 3). Gebruik daarom altijd `MfnMark.astro` en zet het nooit naast het sitelogo. Vervalt of schorst de inschrijving, dan moet het merk direct van de site: `MfnMark` en de teksten in `faq.ts`, `Klachten.astro` en `OverMichael.astro`.

Bedrijfsgegevens staan in `src/config/site.ts`. Het vestigingsadres ontbreekt nog.

## Blog en formulier

`public/assets/site.js` haalt blogposts op uit de WordPress REST API van `cmsUrl` (praatovererfenis.nl) en laadt het HubSpot-formulier. De config komt via `window.POE` uit `Base.astro`. Zonder WordPress tonen de voorbeeldposts uit `src/data/inspiratie.ts`.

## Deploy

Hostinger Git auto-deploy op branch `main`. Hostinger bouwt (`npm run build`, framework astro, output `dist`) en zet live. GitHub Actions (`.github/workflows/build.yml`) controleert alleen dat de build slaagt.
