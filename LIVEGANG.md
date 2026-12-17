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

## Contact en privacy

- [ ] Kies een openbaar contactkanaal en een verantwoordelijke voor opvolging. Het huidige formulier kopieert alleen tekst. Publiceer geen uitnodiging om een afspraak te plannen zonder werkende contactroute.
- [ ] Bij formulierverzending via een dienst, regel beveiliging, spambeperking, bewaartermijn en eventuele verwerkersafspraken. Test ontvangst en foutmeldingen met fictieve gegevens. Houd de waarschuwing tegen het delen van patiëntgegevens zichtbaar.
- [ ] Controleer organisatiegegevens, privacycontact, privacyverklaring en cookiebeleid tegen het uiteindelijke gebruik van hosting, e-mail en eventuele externe diensten.

## Laatste controle

- [ ] Zoek in de productiebuild naar ‘Voorbeeldtekst’, ‘Redactie’ en ontbrekende inhoud. Laat medische en redactionele eindversies goedkeuren.
- [ ] Test met Node 24, `npm ci` en `npm run build` met de uiteindelijke `DONNED_SITE_URL` en `DONNED_BASE_PATH`. Controleer sitemap, canonieke URL’s, paginatitels, afbeeldingen, navigatie, sectielinks en 404-pagina.
- [ ] Loop op telefoon en desktop met toetsenbord en schermlezer de route van homepage naar praktijkpagina en contact door. Controleer contrast, focus, zoom en de beeldvergelijking.
- [ ] Bevestig het publicatiedomein, HTTPS en de Pages-instellingen. Controleer na publicatie de live links en het contactkanaal opnieuw.
