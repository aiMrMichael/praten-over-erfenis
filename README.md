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
│  ├─ sessies.tsv        De tabel met de drie sessies: enige bron voor prijzen en kenmerken
│  ├─ sessies.ts         Maakt van die tabel de kaarten, verhalen, vergelijking en FAQ-prijzen
│  ├─ mfn.ts             Links naar de officiële MfN-documenten
│  └─ inspiratie.ts      Voorbeeldposts
│  ├─ downloads.ts       Downloadproducten: tekst, prijs en PayPal-knop
├─ components/           Eén component per blok
│  ├─ Hero, ContactCtas, CtaBand, Fish, Ph, Sources
│  ├─ Promise, GlaslLadder, WaveHome, WaveMediation, DeathsChart
│  └─ Phases, MoodsTeaser, MoodsFull
├─ layouts/Base.astro    <head>, header, footer, WhatsApp-knop, site.js
├─ views/                Eén template per pagina, met een `lang`-prop
│  └─ Home, Werkwijze, Mediation, Inspiratie, OverMichael, Contact, Klachten, Voorwaarden, Herroepen, Privacy, Artikel
└─ pages/                Dunne routes: index.astro → <Home lang="nl" />
   └─ en/                Idem voor Engels
public/assets/           style.css, site.js, logo, favicon, fonts/, img/ (hero's), moods/ (visjes)
```

**Tekst aanpassen?** Kijk eerst in `src/data/`. Teksten die maar op één plek staan, staan in de view van die pagina. **Nieuwe pagina?** Maak een view in `src/views/` en twee routes in `src/pages/` en `src/pages/en/`. Zet de link in het menu in `src/i18n/ui.ts`.

## Hoe voel jij je vandaag?

Het invulveld op Home gaat naar `gevoel.html`. Die pagina zoekt het visje dat past bij wat iemand schrijft.

- **Woorden en antwoorden:** `src/data/gevoel.ts`, NL en EN. Gedrag: `public/assets/gevoel.js`.
- **Privacy:** de tekst blijft in de browser. Hij gaat niet naar een server en verdwijnt uit het adres zodra de pagina hem heeft gelezen. Houd dat zo.
- **Hulp:** bij woorden over zelfdoding komt eerst 113 in beeld, geen visje. Die verwijzing niet weghalen.

## Wat anderen over mij vertellen

Het blok op Home en Over Michael haalt de ervaringen uit `src/data/reviews.ts`: een korte zin in NL en EN en een voornaam.

- **Akkoord:** alleen ervaringen met `akkoord: true` staan op de site. Zet dat pas aan als iemand dit echt zei of schreef (opleiding, training of mediation) en toestemming gaf. Zonder akkoord is het hele blok weg.
- **Bekijken:** `npm run concept` bouwt de site naar `concept/`, met alle ervaringen en het label "Voorbeeld". Zet die map niet live.
- **Regels:** verzin geen ervaringen en kies niet alleen de reacties die goed uitkomen (ACM). De zin onder het blok moet kloppen.

## Zoeken

Het vergrootglas in de header en de pagina Uitgebreid zoeken (`zoeken.html`) zoeken in alle pagina's, de veelgestelde vragen, de webshop en de blog.

- **Index:** `src/lib/zoekindex.mjs` maakt die bij elke build uit de gebouwde pagina's. Nieuwe teksten en pagina's doen vanzelf mee. In `npm run dev` geldt de index van de laatste `npm run build`.
- **Niet doorzoekbaar:** een pagina met `noindex` of `zoek={false}` op `<Base>`, en elk blok met `data-geen-zoek`.
- **Blog:** de honderd nieuwste artikelen komen uit WordPress zodra iemand zoekt.
- **Privacy:** zoeken gebeurt in de browser. Zoekwoorden gaan niet naar een server.

## Downloadproducten

`downloads/` bevat de bron van elk betaald bestand, `src/data/downloads.ts` de tekst, prijs en PayPal-knop.

- **Te koop zetten:** maak in PayPal een betaalknop en zet de `hostedButtonId` bij `paypalButton`. Zet in PayPal, tab Confirmation, Auto-return aan met `https://pratenovererfenis.nl/bedankt-<code>.html`. De prijs in PayPal en in `downloads.ts` moet gelijk zijn. Zonder `paypalButton` staat er "Binnenkort" en komt het bestand niet op de site.
- **Beveiliging:** het downloadadres is onraadbaar en staat niet in zoekmachines, maar wie de link heeft, kan hem doorsturen. Lekt hij uit, kies dan een nieuwe `code` en pas het doorstuuradres bij de betaaldienst aan.
- **Herroepingsrecht:** de klant geeft voor het betalen akkoord, en nog eens voor het downloaden. Dat laatste akkoord gaat met de voorwaarden mee in de bevestigingsmail (art. 6:230v lid 7 BW). De herroepingsknop is `herroepen.html`.
- **E-mail:** beide formulieren gaan naar `formulier.php` (bron: `src/lib/formulier.php`). Dat werkt alleen op hosting met PHP. Test het na elke verandering van hosting.
- **Algemene voorwaarden:** tekst en versiedatum staan in `src/data/voorwaarden.ts`.
- **Los bestand maken:** `npm run download -- overzicht-nalatenschap.html` zet het complete bestand in `downloads/klaar/`. Logo en lettertypen zitten erin.
- **Nieuw product:** bron in `downloads/`, blok in `downloads.ts`, in `public/assets/img/downloads/` per taal twee schermbeelden (`<slug>-1-nl.webp` en `-2-`) en één per stap (`<slug>-stap-1-nl.webp` enzovoort), van 2200 x 1720 pixels.
- **Elk jaar:** nieuwe tarieven voor de erfbelasting bij `TARIEF_JAREN` in `downloads/overzicht-nalatenschap.html`.

## Nieuwe sessietabel

Vervang de inhoud van `src/data/sessies.tsv` door de nieuwe tabel, rechtstreeks geplakt uit Excel of Numbers (met of zonder kopregel; zonder kopregel is de volgorde sessie, traject, spoed) en draai `npm run build`. Prijzen, kaarten, verhalen, vergelijking en de FAQ over kosten passen zich aan, in NL en EN. Regelnummers worden opnieuw geteld.

- **Prijs:** de site toont de regel "Prijs" (of "Website prijs"). Staan ze er allebei in met andere bedragen, dan stopt de build.
- **Niet op de site:** catalogusprijs, kortingsprijs, de categorie "Waarde" en de kolom met notities. De build noemt ze onder `[sessies: ter info]`.
- **De build stopt** als er een prijs of kolom mist, of een regel dubbel staat.
- **De build meldt `[sessies]`** als een geschreven zin niet meer bij de tabel past, een nieuwe regel nog geen verhaal heeft of een Engelse vertaling ontbreekt. De pagina toont dan de tabelwaarde zelf. Werk die meldingen weg voor de tabel live gaat.
- Zonder MfN-inschrijving (zie hieronder) blijven regels over MfN vanzelf weg.

## MfN-regels

Het merk en logo "MfN-registermediator" hoort bij Michael als persoon, niet bij de site of de bv (Reglement certificeringsmerk MfN 2023, art. 3). Gebruik daarom altijd `MfnMark.astro` en zet het nooit naast het sitelogo. 

**Eén schakelaar:** `SITE.mfn` in `src/config/site.ts`. Met `registered: false` staat er nergens op de site iets over MfN: geen merk, titel, reglement of MfN-klachtenregeling. Zet hem pas op `true`, met het registernummer, als MfN de inschrijving heeft bevestigd. Het examen alleen is niet genoeg. Vervalt of schorst de inschrijving, dan gaat hij direct terug op `false`.

Bedrijfsgegevens staan in `src/config/site.ts`.

## Routekaart

De kaart op Contact bestaat uit twee vaste SVG's in `src/assets/kaart/` (breed en smal), getekend uit Overture Maps (release 2026-12-16, met data van OpenStreetMap, ODbL). De bronvermelding onder de kaart moet blijven staan. Bij een verhuizing moeten beide SVG's opnieuw getekend worden.

## Blog en formulier

`public/assets/site.js` haalt blogposts op uit de WordPress REST API van `cmsUrl` (praatovererfenis.nl) en laadt het HubSpot-formulier. De config komt via `window.POE` uit `Base.astro`. Zonder WordPress tonen de voorbeeldposts uit `src/data/inspiratie.ts`.

## Deploy

Hostinger Git auto-deploy op branch `main`. Hostinger bouwt (`npm run build`, framework astro, output `dist`) en zet live. GitHub Actions (`.github/workflows/build.yml`) controleert alleen dat de build slaagt.
