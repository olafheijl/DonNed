# DonNed vóór livegang

Werk op `homepage`. Een push naar `main` start de publicatie op GitHub Pages. Controleer onderstaande punten vóór het samenvoegen.

## Eerst bevestigen of weglaten

- [ ] **Medische adviesraad** – bevestig samenstelling, opdracht en rol. Vraag akkoord voor namen, functies, organisaties en eventuele portretten. Vervang de voorbeeldsectie in `src/pages/AboutDonNedPage.tsx` of verwijder die helemaal.
- [ ] **ZonMw** – controleer de officiële projectpagina, projectnaam, looptijd, onderzoeksvraag, partners en rol van DonNed. Benoem financiering alleen als die vaststaat. Vervang of verwijder de voorbeeldsectie in `src/pages/ResearchPage.tsx`.
- [ ] **NOG** – laat de formulering over ondersteuning schriftelijk bevestigen. De gezamenlijke visie uit 2020 is op zichzelf geen bewijs van steun aan DonNed of goedkeuring van RetScan.
- [ ] **Klinische validatie** – laat een medisch verantwoordelijke de oorspronkelijke studie, modelversie, onafhankelijkheid, betrokken oogartsen, datasets, referentiestandaard en uitkomstmaten controleren. Voeg de bron en uitsluitend gecontroleerde cijfers toe in `src/content/researchNl.ts`. Controleer dezelfde claims op Home en RetScan.
- [ ] **Toepassing in de praktijk** – controleer beoogd gebruik, beschikbaarheid, wettelijke status, toepasselijke Nederlandse richtlijnen en grenzen van de AI. Laat uitspraken over veiligheid, capaciteit en kosten toetsen. Beschrijf onbewezen effecten als doel.
- [ ] **Dienstverlening** – bevestig de vijf stappen, begeleiding, beschikbare koppelingen, apparatuur, kosten en taakverdeling met de mensen die de implementatie verzorgen.
- [ ] **Partners, beelden en nieuws** – controleer toestemming voor namen en logo’s, gebruiksrechten en anonimisering van alle fundusbeelden en heatmaps. Controleer de datum en actuele status van de Zorginnovatieprijs, de externe links en de originele SightLine-publicatie.

- [ ] **Beeldselectie** – laat de beheerder in RetScan controleren of `foto fundus.png` de bedoelde onderste OS-opname is en of `foto heatmap.png` exact bij die opname hoort. Controleer ook de illustratieve markering op AI & technologie. Houd patiëntidentificatie buiten de repository.
- [ ] **SightLine** – vraag de officiële artikel-URL op voor editie 3 van 2025, pagina 44–46. Controleer de bestemming, vul `sourceUrl` bij `sightline-2025-03` in `src/content/newsNl.ts` in en test de bronlink.
- [ ] **Richtlijnen** – laat de klinisch verantwoordelijke de geldende richtlijn, versie en relevante aanbevelingen koppelen aan de onderzochte RetScan-versie voordat inzetbaarheid als feit wordt vermeld.
- [ ] **Onderzoeksplannen** – bevestig de status van het glaucoommodel, de verkenning van maculadegeneratie en de beoogde rol van Erasmus MC, Het Oogziekenhuis Rotterdam en het NOG.

## Maatschappelijke impact

- [ ] **Integraal Zorgakkoord** – toets de verwijzing aan de officiële tekst van het IZA. Maak duidelijk dat het om gedeelde doelen gaat. Vermeld formele betrokkenheid of financiering alleen met bewijs.
- [ ] **Wachttijden, capaciteit en betaalbaarheid** – laat regionale partners de voorgestelde vergelijking en kwaliteitscontrole beoordelen. Houd de effecten als ambitie geformuleerd zolang cijfers ontbreken. Leg bij publicatie van resultaten de nulmeting, periode, patiëntgroepen, inzet per beroepsgroep, totale kosten en bron vast.

## Contact en privacy

- [ ] Kies een openbaar contactkanaal en een verantwoordelijke voor opvolging. Het huidige formulier kopieert alleen tekst. Publiceer geen uitnodiging om een afspraak te plannen zonder werkende contactroute.
- [ ] Bij formulierverzending via een dienst, regel beveiliging, spambeperking, bewaartermijn en eventuele verwerkersafspraken. Test ontvangst en foutmeldingen met fictieve gegevens. Houd de waarschuwing tegen het delen van patiëntgegevens zichtbaar.
- [ ] Controleer organisatiegegevens, privacycontact, privacyverklaring en cookiebeleid tegen het uiteindelijke gebruik van hosting, e-mail en eventuele externe diensten.

## Laatste controle

- [ ] Controleer na de laatste redactieronde of elke pagina ook via een zoekmachine zelfstandig te begrijpen is. Test bij vier of meer artikelen in minstens twee categorieën de nieuwsfilters en controleer of het uitgelichte artikel alleen bij de juiste categorie verschijnt.

- [ ] Zoek in de productiebuild naar ‘Voorbeeldtekst’, ‘Redactie’ en ontbrekende inhoud. Laat medische en redactionele eindversies goedkeuren.
- [ ] Test met Node 24, `npm ci` en `npm run build` met de uiteindelijke `DONNED_SITE_URL` en `DONNED_BASE_PATH`. Controleer sitemap, canonieke URL’s, paginatitels, afbeeldingen, navigatie, sectielinks en 404-pagina.
- [ ] Loop op telefoon en desktop met toetsenbord en schermlezer de route van homepage naar praktijkpagina en contact door. Controleer contrast, focus, zoom en de beeldvergelijking.
- [ ] Bevestig het publicatiedomein, HTTPS en de Pages-instellingen. Controleer na publicatie de live links en het contactkanaal opnieuw.
