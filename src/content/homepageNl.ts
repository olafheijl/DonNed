export const homepageNl = {
  hero: {
    title: 'Medische AI veilig inzetten in uw oogzorgpraktijk',
    paragraphs: ['Wilt u als oogarts, optometrist of opticien aan de slag met AI? DonNed begeleidt u stap voor stap bij de invoering van AI voor oogscreening en verbindt u met zorgverleners in uw regio.'],
    topic: 'Digitaal Oognetwerk Nederland',
  },
  partners: {
    title: 'Onze samenwerkingspartners',
    paragraphs: ['Samen met wetenschappelijke, klinische en technologische partners werken wij aan de ontwikkeling, validatie en integratie van medische AI.'],
    items: [
      { name: 'Het Oogziekenhuis Rotterdam', logo: 'oog ziekenhuis rotterdam.png' },
      { name: 'Erasmus MC', logo: 'erasmus mc.png' },
      { name: 'VIPLive van Topicus', logo: 'viplive.png'},
    ],
  },
  approach: {
    title: 'Waar begint u met AI in uw praktijk?',
    paragraphs: [
      'Wie maakt de netvliesfoto, wie beoordeelt het beeld en wanneer verwijst u een patiënt door? Samen met uw team brengen we in kaart hoe de screening nu verloopt.',
      'We kijken waar AI uw team kan ondersteunen en welke afspraken u met andere zorgverleners nodig hebt. Zo blijft duidelijk wie op welk moment verantwoordelijk is voor de zorg.',
    ],
    items: [
      { icon: 'network', title: 'Digitaal oognetwerk', description: 'We verbinden regionale zorgpartners in een landelijk netwerk, zodat zij samen afspraken kunnen maken over screening en vervolgzorg.' },
      { icon: 'detection', title: 'Medische AI', description: 'RetScan analyseert netvliesfoto’s en helpt bij het selecteren van beelden die verdere beoordeling op diabetische retinopathie vragen.' },
      { icon: 'steps', title: 'Begeleiding bij de implementatie', description: 'We helpen u bepalen hoe AI past bij uw apparatuur, uw software en de taakverdeling binnen uw team.' },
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
  contact: {
    title: 'Wat kan AI voor uw praktijk betekenen?',
    paragraphs: ['Vertel ons hoe u de oogscreening organiseert en waar u tegenaan loopt. Samen bespreken we een eerste stap die bij uw praktijk past.'],
  },
  footer: 'Digitaal Oognetwerk Nederland verbindt regionale zorgpartners in een landelijk netwerk. We ontwikkelen medische AI voor oogscreening en begeleiden zorgprofessionals bij de toepassing ervan in hun praktijk.',
};
