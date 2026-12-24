export const technologyNl = {
  hero: {
    title: 'Hoe helpt AI bij oogscreening?',
    paragraphs: ['RetScan analyseert netvliesfoto’s van mensen met diabetes. Het doel is om te bepalen welke onderzoeken een zorgprofessional nader moet beoordelen.'],
  },
  steps: [
    { icon: 'eye', title: 'Netvliesfoto', description: 'Een zorgverlener maakt een foto van het netvlies.' },
    { icon: 'model', title: 'Analyse', description: 'RetScan zoekt naar tekenen van schade aan het netvlies door diabetes. Dit heet diabetische retinopathie.' },
    { icon: 'report', title: 'Uitslag', description: 'De zorgverlener ontvangt de uitslag in de eigen zorgapplicatie.' },
    { icon: 'triage', title: 'Vervolg', description: 'Bij mogelijke afwijkingen of onvoldoende beeldkwaliteit beoordeelt een zorgprofessional het onderzoek verder.' },
  ],
  heatmap: [
    'De gekleurde gebieden op de heatmap laten zien welke delen van de foto aan de analyse bijdragen.',
    'Een kleur geeft op zichzelf geen diagnose. Ook bewijst de heatmap niet dat de uitslag klopt.',
  ],
  validation: [
    'Nederlandse oogartsen hebben de eerste versie van RetScan onafhankelijk onderzocht. Ze keken onder meer hoe vaak het model milde afwijkingen herkende. Voor elke nieuwe versie is aanvullende validatie nodig.',
  ],
  contact: {
    title: 'Hoe past RetScan in uw praktijk?',
    paragraphs: ['Bespreek met ons hoe u de uitslag ontvangt en wie de opvolging verzorgt.'],
  },
} as const;
