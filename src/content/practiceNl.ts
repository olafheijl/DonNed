export const practiceNl = {
  steps: [
    ['Kies een vraag uit uw praktijk', 'Waar loopt uw team tegenaan? Misschien wachten patiënten lang op een uitslag of kost het beoordelen van routinebeelden veel tijd. Samen kiezen we één knelpunt en bepalen we hoe u straks kunt zien of de aanpak helpt.'],
    ['Volg één screening van begin tot eind', 'We brengen in kaart wie de foto maakt, het beeld beoordeelt en de patiënt informeert. Samen met uw regionale zorgpartners spreekt u af wie een onderzoek overneemt bij twijfel of een onduidelijke foto.'],
    ['Controleer de technische aansluiting', 'We bekijken welke camera en software u gebruikt, hoe de beelden bij RetScan kunnen komen en waar de beoordelaar de uitkomst terugziet. Vooraf legt u vast wie toegang krijgt tot de gegevens.'],
    ['Oefen met uw team', 'Loop samen verschillende situaties door. Wat doet u als de foto onscherp is, als de uitkomst afwijkt van uw eigen beoordeling of als de verbinding uitvalt? Leg vast wie in elk geval aan zet is.'],
    ['Evalueer de eerste ervaringen', 'Vergelijk de resultaten met uw uitgangssituatie. Bespreek bijvoorbeeld de tijd tot de uitslag, het aantal herbeoordelingen en de ervaringen van uw team. Bepaal samen wat u wilt aanpassen voordat u verder uitbreidt.'],
  ],
  questions: [
    ['Is mijn praktijk geschikt voor AI?', 'RetScan is gericht op screening op diabetische retinopathie. Een goed vertrekpunt is uw rol in die screening. Ook als u alleen de foto’s maakt, kunt u samen met de beoordelaar onderzoeken waar AI kan helpen.'],
    ['Kan ik mijn camera en software blijven gebruiken?', 'Dat hangt af van het type camera, het beeldformaat en de koppelingen die uw software ondersteunt. Noteer het merk en model van de camera en de naam en versie van uw software voor het eerste gesprek.'],
    ['Wie is verantwoordelijk voor de beoordeling?', 'AI ondersteunt de beoordeling. Leg vóór de start met de betrokken zorgverleners vast wie de uitslag controleert, wie de patiënt informeert en wie bij twijfel of afwijkingen de vervolgzorg regelt.'],
    ['Welke voorbereiding heeft mijn team nodig?', 'Laat iedere medewerker oefenen met de eigen taak, van het controleren van de beeldkwaliteit tot het terugvinden van een uitslag. Zorg dat iedereen weet bij wie vragen of afwijkingen terechtkomen.'],
    ['Wat kost de invoering?', 'De kosten hangen onder meer af van de benodigde koppelingen, het aantal onderzoeken en de begeleiding van uw team. Vraag vooraf om een overzicht van eenmalige en terugkerende kosten voor uw situatie.'],
  ],
};

export const audiences = [
  {
    path: '/ai-in-uw-praktijk/diagnostische-centra/',
    title: 'Medisch diagnostische centra',
    focus: 'Hoeveel tijd kan uw beoordelingsteam vrijmaken?',
    intro: 'Bij grote aantallen fundusfoto’s kost ook een korte beoordeling veel tijd. Met RetScan kunt u onderzoeken welke routinebeoordelingen te automatiseren zijn en welke beelden de aandacht van uw team vragen.',
    heading: 'Van alle foto’s naar een gerichte werklijst',
    workflow: [
      ['Breng het volume in kaart', 'Hoeveel screenings verwerkt uw centrum per locatie? Meet de huidige beoordelingstijd en de tijd tot de uitslag. Zo kunt u na een pilot zien waar uw team tijd wint of juist extra werk krijgt.'],
      ['Test met uw eigen apparatuur', 'Controleer per cameramodel hoe beelden en uitslagen worden uitgewisseld. Vergelijk in een pilot de analyse van RetScan met de reguliere beoordeling en onderzoek ook gemiste afwijkingen en onbruikbare beelden.'],
      ['Spreek af wie beoordeelt', 'Leg vast welke onderzoeken volgens het zorgprotocol automatisch mogen worden verwerkt. Wijs voor afwijkende of onduidelijke beelden een bevoegde beoordelaar aan. DonNed levert de software en verricht zelf geen medische beoordelingen.'],
    ],
    measure: 'Hoeveel beoordelingstijd komt er vrij?',
    metric: '…%',
    caption: 'minder handmatige beoordelingen',
    note: 'Dit percentage moet nog worden vastgesteld. Vergelijk voor dezelfde hoeveelheid screenings het aantal handmatige beoordelingen vóór en tijdens de pilot. Tel herbeoordelingen en kwaliteitscontroles mee.',
    questions: [
      ['Wat betekent dit voor onze businesscase?', 'Vermenigvuldig het aantal vermeden beoordelingen met de gemiddelde beoordelingstijd. Trek extra controletijd af en vergelijk de waarde van de vrijgekomen uren met de kosten van software, koppelingen en scholing.'],
      ['Kunnen we op meerdere locaties starten?', 'Breng verschillen tussen locaties in kaart, zoals camera’s, softwareversies en lokale afspraken. Een pilot op één locatie kan helpen bepalen wat u voor de andere locaties nog moet testen.'],
      ['Wat gebeurt er bij uitval?', 'Leg vooraf vast hoe uw team overschakelt op handmatige beoordeling en hoe u controleert dat alle onderzoeken na herstel een uitslag krijgen.'],
    ],
    action: 'Bespreek uw screeningsvolume',
    preparation: 'Neem het aantal screenings per jaar, de gemiddelde beoordelingstijd en de gebruikte camerasystemen mee. Daarmee kunnen we een pilot of de voorwaarden voor ingebruikname bespreken.',
  },
  {
    path: '/ai-in-uw-praktijk/huisartsen/',
    title: 'Huisartsen',
    focus: 'Hoe past oogscreening in uw diabeteszorg?',
    intro: 'Voor een patiënt met diabetes telt vooral waar de netvliesfoto wordt gemaakt en wanneer de uitslag komt. Bekijk samen met uw praktijkondersteuner en zorggroep waar RetScan de beoordeling kan ondersteunen.',
    heading: 'Van diabetescontrole tot uitslag',
    workflow: [
      ['Tijdens het spreekuur', 'De praktijkondersteuner (POH) gaat volgens het zorgprotocol na wanneer oogscreening nodig is. Spreek met de patiënt af waar de foto wordt gemaakt en wie de uitslag bespreekt.'],
      ['In de praktijk of op een screeningslocatie', 'Met een geschikte funduscamera en de juiste scholing kan het maken van de foto een taak voor de POH zijn. Werkt u met een diagnostisch centrum? Bespreek dan eerst of dat centrum de beelden met RetScan kan verwerken.'],
      ['Na de foto', 'RetScan analyseert het beeld op tekenen van diabetische retinopathie. Uw zorgteam spreekt af wie afwijkende of onduidelijke beelden beoordeelt, de uitslag vastlegt en zo nodig vervolgzorg regelt. DonNed doet geen medische beoordelingen.'],
    ],
    measure: 'Hoe snel krijgt de patiënt de uitslag?',
    metric: '… dagen',
    caption: 'tussen de fundusfoto en het gesprek over de uitslag',
    note: 'De doorlooptijd moet nog worden gemeten. Vergelijk in een pilot de tijd tot terugkoppeling met uw huidige werkwijze. Houd ook bij hoeveel tijd de POH kwijt is aan planning en opvolging.',
    questions: [
      ['Moet ik een funduscamera aanschaffen?', 'DonNed levert uitsluitend AI-software. Voor de foto is een camera nodig. Of uw praktijk zelf apparatuur nodig heeft, hangt af van de afspraken met uw zorggroep of screeningslocatie.'],
      ['Kan de uitslag in ons huisartsinformatiesysteem komen?', 'Dat vraagt een technische controle. Noteer welk huisartsinformatiesysteem en welke ketenzorgsoftware u gebruikt. Bespreek ook wie controleert of alle uitslagen zijn ontvangen.'],
      ['Wordt dit vergoed vanuit de ketenzorg?', 'Vraag uw zorggroep of verzekeraar welke afspraken voor uw praktijk gelden. Controleer apart hoe de fotografie, AI-software en aanvullende beoordeling worden bekostigd.'],
    ],
    action: 'Bespreek uw diabeteszorg',
    preparation: 'Vertel ons waar uw patiënten nu worden gescreend en hoe de uitslag terugkomt. Samen met uw praktijk of zorggroep verkennen we een pilot of de voorwaarden voor ingebruikname.',
  },
] as const;
