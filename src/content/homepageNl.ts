export const homepageNl = {
  hero: {
    title: 'Medische AI voor toegankelijke oogzorg',
    paragraphs: ['DonNed ontwikkelt en valideert AI-modellen voor de analyse van netvliesbeelden. Door wetenschappelijk onderzoek, klinische expertise en kunstmatige intelligentie te combineren, dragen wij bij aan vroegtijdige opsporing van oogziekten en toegankelijke, kwalitatief hoogwaardige oogzorg.'],
    topic: 'Wetenschap · Medische AI · Klinische validatie',
  },
  partners: {
    title: 'Academische en klinische samenwerkingen',
    paragraphs: ['Samen met wetenschappelijke en klinische partners werken wij aan de ontwikkeling en validatie van medische AI.'],
    items: [
      { name: 'Het oog ziekenhuis Rotterdam', logo: 'oog ziekenhuis rotterdam.png' },
      { name: 'Erasmus MC', logo: 'erasmus mc.png' },
    ],
  },
  challenge: {
    title: 'Oogzorg toegankelijk houden',
    paragraphs: [
      'De vraag naar oogheelkundige zorg neemt toe, onder andere door vergrijzing en betere behandelmogelijkheden. Tegelijkertijd staat de beschikbare capaciteit van oogartsen en optometristen onder druk.',
      'Veel oogziekten ontwikkelen zich zonder dat patiënten in een vroeg stadium klachten ervaren. Tijdige opsporing is daarom van groot belang.',
      'Met de ontwikkeling van medische AI wil DonNed bijdragen aan efficiëntere screening, vroegtijdige herkenning van oogziekten en een betere inzet van beschikbare zorgcapaciteit.',
      'Onze ambitie sluit aan bij Juiste oogzorg op de juiste plek, de visie van het Nederlands Oogheelkundig Gezelschap, de Optometristen Vereniging Nederland en de Oogvereniging (maart 2020).',
    ],
    items: [
      { icon: 'growth', title: 'Groeiende zorgvraag', description: 'Een toenemende behoefte aan oogheelkundige zorg.' },
      { icon: 'capacity', title: 'Beperkte zorgcapaciteit', description: 'Een groeiende druk op oogartsen en optometristen.' },
      { icon: 'detection', title: 'Vroegtijdige opsporing', description: 'Afwijkingen herkennen voordat klachten ontstaan.' },
    ] as const,
  },
  science: {
    title: 'Wetenschap als fundament voor medische AI',
    paragraphs: [
      'De ontwikkeling van betrouwbare medische AI begint bij een klinische onderzoeksvraag. Bij DonNed combineren we oogheelkundige expertise, wetenschappelijk onderzoek en kunstmatige intelligentie.',
      'Het initiële RetScan-model is onafhankelijk klinisch gevalideerd. De inzichten uit deze validatie vormen een belangrijk fundament voor de verdere ontwikkeling en optimalisatie van onze AI-modellen.',
    ],
    outcomes: [
      { group: 'Any-DR', measure: 'Sensitiviteit' },
      { group: 'Any-DR', measure: 'Specificiteit' },
      { group: 'mtmDR', measure: 'Sensitiviteit' },
      { group: 'vtDR', measure: 'Sensitiviteit' },
    ],
  },
  technology: {
    title: 'Van klinische onderzoeksvraag naar medische AI',
    paragraphs: ['DonNed brengt medische kennis, wetenschappelijk onderzoek en technologische expertise samen in de ontwikkeling van AI-modellen voor netvliesanalyse.'],
    steps: [
      { icon: 'research', title: 'Wetenschappelijk onderzoek', description: 'Klinische vraagstukken, medische expertise en onderzoeksdata vormen de basis voor nieuwe AI-toepassingen.' },
      { icon: 'model', title: 'AI-modelontwikkeling', description: 'Ontwikkeling, training en optimalisatie van modellen voor de herkenning van oogheelkundige afwijkingen.' },
      { icon: 'validation', title: 'Klinische validatie', description: 'Wetenschappelijke evaluatie van modelprestaties, betrouwbaarheid en klinische toepasbaarheid.' },
    ] as const,
  },
  retscan: {
    title: 'Intelligente triage van netvliesbeelden',
    paragraphs: [
      'RetScan is ontwikkeld voor de geautomatiseerde analyse van fundusfoto’s bij screening op diabetische retinopathie.',
      'Het algoritme is ontwikkeld om onderscheid te maken tussen negatieve screeningsonderzoeken en onderzoeken die verdere beoordeling vereisen.',
      'Door negatieve screeningsonderzoeken geautomatiseerd af te handelen, kan de beschikbare zorgcapaciteit gerichter worden ingezet.',
    ],
  },
  research: {
    title: 'Onze onderzoeksgebieden',
    paragraphs: [
      'DonNed onderzoekt hoe kunstmatige intelligentie kan bijdragen aan de vroegtijdige herkenning van oogheelkundige aandoeningen. Diabetische retinopathie vormt ons eerste ontwikkelgebied, gevolgd door onderzoek naar andere oogziekten.',
      'Diabetische retinopathie (DR) — primair ontwikkelgebied. AI voor de herkenning van diabetesgerelateerde netvliesafwijkingen en efficiëntere oogscreening.',
      'Glaucoom — conceptmodel gereed. Ontwikkeling van AI voor het identificeren van patiënten met een verhoogd risico op glaucoom.',
    ],
  },
  news: [
    {
      meta: 'In de media · 2025',
      title: 'Met AI screenen op retinopathie',
      paragraphs: ['In het vakblad SightLine vertelt oogarts Janna Minderhoud over de ontwikkeling van RetScan en haar missie om de oogheelkunde weer toegankelijk te maken.', 'Bron: SightLine, editie 3, 2025'],
    },
    {
      meta: 'Visie · maart 2020',
      title: 'Juiste oogzorg op de juiste plek',
      paragraphs: ['De gezamenlijke visie van het NOG, de OVN en de Oogvereniging op de toegankelijkheid en toekomstige organisatie van de oogzorg.', 'Bron: NOG, OVN en Oogvereniging'],
    },
  ],
  contact: {
    title: 'Samen werken aan de toekomst van de oogzorg.',
    paragraphs: ['Bent u geïnteresseerd in onze AI-technologie, wetenschappelijk onderzoek of een samenwerking met DonNed? Wij gaan graag met u in gesprek.'],
  },
  footer: 'DonNed is gespecialiseerd in onderzoek, ontwikkeling en validatie van medische AI voor netvliesanalyse. Vanuit wetenschappelijk onderzoek en klinische expertise dragen wij bij aan de toekomst van toegankelijke oogzorg.',
};
