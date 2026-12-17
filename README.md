# DonNed

Nederlandstalig websiteprototype voor Digitaal Oognetwerk Nederland en RetScan, gebouwd met React, TypeScript en Vite.

## Lokaal starten

Gebruik Node.js 24 en npm. Voer vanuit de hoofdmap van het project uit:

```sh
npm ci
npm run dev
```

Met `npm run build` maak je de statische site in `dist/`. Gebruik `npm run preview` om die build lokaal te bekijken. Configureer je hosting om `404.html` te tonen bij een onbekend adres.

## Delen via hetzelfde wifi-netwerk

Start op je eigen computer `npm run dev:lan` en deel het adres onder **Network** dat bij je wifi-interface hoort, inclusief de poort. Laat de server draaien terwijl je collega de site bekijkt. Stop een lopende Vite-server met Ctrl+C in zijn terminal.

## Wat staat waar?

- `src/pages/HomePage.tsx` bevat de homepage. De andere bestanden in `src/pages/` heten naar hun pagina, bijvoorbeeld `RetScanPage.tsx` en `ResearchPage.tsx`.
- `src/components/` bevat gedeelde onderdelen zoals `HeroSection.tsx`, `BrandLogo.tsx`, `SiteHeader.tsx` en `ContactForm.tsx`.
- `src/routes.tsx` koppelt pagina’s aan URL’s.
- `src/content/nl.ts` bevat de Nederlandse navigatie en gedeelde voorbeeldcontent. `src/content/index.ts` kiest de taalmodule. `src/content/entrySchemas.ts` en `src/entries/` bereiden toekomstige redactionele invoer voor.
- `src/styles/base.css` bevat kleuren en typografie, `layout.css` de gedeelde pagina-indeling en `components.css` de stijlen van onderdelen.

## Afbeeldingen vervangen

De logo’s staan in `public/merken/`. De bestandsnamen staan in `src/components/BrandLogo.tsx`. In `src/styles/components.css` pas je de grootte aan bij `.brand-img` en `.brand-img--retscan`.

Plaats de fundusfoto voor de homepage in `public/beelden/`, bijvoorbeeld als `fundus.jpg`. Zet daarna `homeFundusImage` onderaan `src/content/nl.ts` op `'/beelden/fundus.jpg'`. Met een lege waarde toont de hero de bestaande getekende visualisatie. De maat van de foto staat bij `.home-hero-photo` in `src/styles/homepage-hero.css`.

Het contactformulier controleert de invoer lokaal en kopieert het bericht naar het klembord. Er is geen ontvanger of verzenddienst ingesteld. Bij activering van verzending moeten ook de contacttekst en privacyverklaring worden bijgewerkt.

## Publiceren op GitHub Pages

1. Kies op GitHub bij **Settings → Pages → Build and deployment → Source** voor **GitHub Actions**.
2. Merge de wijziging met de Pages-workflow naar `main`. Elke push naar `main` bouwt en publiceert de site. Je kunt de workflow ook handmatig starten vanaf `main` via **Actions → Publiceer DonNed op GitHub Pages**.
3. Open na een geslaagde uitvoering de website via **Settings → Pages**. Zonder eigen domein is het adres `https://olafheijl.github.io/DonNed/`.

De workflow bouwt de statische HTML, afbeeldingen en scripts in `dist/`. Lokale ontwikkeling blijft werken met `npm run dev`.

## Nieuws beheren

De nieuwsinhoud staat in `src/content/newsNl.ts`. Voeg goedgekeurde artikelen toe aan `entries` met status `published`. Verplaats een goedgekeurd concept vanuit `newsDrafts` naar `entries`. Alleen gepubliceerde artikelen krijgen een route, kaart, metadata en vermelding in de sitemap. Zet `featured: true` bij het uitgelichte artikel. De publicatievolgorde gebruikt alleen bekende datumgegevens.

Met `newsDisplay` stel je het aantal artikelen op de homepage en het overzicht in. Filters verschijnen vanaf vier gepubliceerde artikelen met minstens twee gebruikte categorieën. GitHub Actions gebruikt de Pages-instellingen voor canonieke URL’s en de sitemap. Geef voor een eigen productiebuild zo nodig `DONNED_SITE_URL` en `DONNED_BASE_PATH` mee.
