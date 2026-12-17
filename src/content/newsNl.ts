export const newsCategories = ['Nieuws', 'In de media', 'Wetenschap & onderzoek', 'Visie & technologie'] as const;

export type NewsArticle = {
  id: string;
  slug: string;
  status: 'draft' | 'published';
  featured?: boolean;
  category: (typeof newsCategories)[number];
  title: string;
  year?: number;
  month?: number;
  publishedDate?: string;
  author?: string;
  edition?: string;
  source?: string;
  sourceUrl?: string;
  summary: string;
  sections: readonly { title: string; paragraphs: readonly string[]; link?: { href: string; label: string } }[];
  image: { src: string; alt: string; caption?: string };
  seo: { title: string; description: string };
};

const entries: readonly NewsArticle[] = [
  {
    id: 'zorginnovatieprijs',
    slug: 'donned-doet-mee-aan-de-zorginnovatieprijs',
    status: 'published',
    featured: true,
    category: 'Nieuws',
    title: 'DonNed doet mee aan de Zorginnovatieprijs',
    publishedDate: '2026-12-17',
    summary: 'DonNed neemt deel aan de Zorginnovatieprijs met haar innovatie op het gebied van medische AI voor oogscreening. Met deze deelname brengen wij onze ambitie om hoogwaardige oogzorg toegankelijk en toekomstbestendig te houden onder de aandacht.',
    sections: [
      {
        title: 'Meer ruimte voor noodzakelijke oogzorg',
        paragraphs: [
          'De toenemende vraag naar oogheelkundige zorg en de beperkte beschikbaarheid van zorgprofessionals vragen om nieuwe oplossingen.',
          'DonNed ontwikkelt AI-modellen voor de analyse van netvliesbeelden. Door intelligente triage kunnen negatieve screeningsonderzoeken worden onderscheiden van onderzoeken die verdere beoordeling vereisen.',
          'Hiermee willen wij bijdragen aan een efficiëntere organisatie van screening en een gerichtere inzet van specialistische zorgcapaciteit.',
        ],
      },
      {
        title: 'Verder kijken dan diabetische retinopathie',
        paragraphs: [
          'Met RetScan richt DonNed zich op de geautomatiseerde analyse van fundusbeelden bij screening op diabetische retinopathie.',
          'Daarnaast is een eerste conceptmodel voor glaucoom ontwikkeld. Op langere termijn zien wij mogelijkheden voor onderzoek naar leeftijdsgebonden maculadegeneratie en andere aandoeningen waarvan relevante kenmerken zichtbaar kunnen zijn op het netvlies.',
        ],
      },
      {
        title: 'Medische AI voor verschillende patiëntpopulaties',
        paragraphs: [
          'Een belangrijk wetenschappelijk aandachtspunt bij de ontwikkeling van medische AI is de toepasbaarheid bij uiteenlopende patiëntpopulaties.',
          'Internationale samenwerking en onderzoek bieden mogelijkheden om AI-modellen verder te evalueren en te optimaliseren voor verschillende kenmerken van netvliesbeelden en patiëntpopulaties.',
          'Onze ambitie is om bij te dragen aan medische AI die breed en gelijkwaardig toepasbaar is.',
        ],
      },
      {
        title: 'Samenwerken aan toekomstbestendige oogzorg',
        paragraphs: [
          'Technologische innovatie alleen is niet voldoende om de oogzorg duurzaam toegankelijk te houden.',
          'Ook samenwerking tussen zorgaanbieders, onderzoeksinstellingen, zorgverzekeraars en technologiepartners is van belang. Passende zorgprocessen, duidelijke verantwoordelijkheden en duurzame bekostiging vormen belangrijke randvoorwaarden voor succesvolle implementatie.',
          'Met onze deelname aan de Zorginnovatieprijs willen wij deze maatschappelijke en wetenschappelijke ambities verder onder de aandacht brengen.',
        ],
      },
      {
        title: 'Ontdek onze innovatie',
        paragraphs: ['Meer weten over DonNed en onze bijdrage aan de toekomst van de oogheelkundige zorg?'],
        link: {
          href: 'https://zorginnovatie.nl/innovaties/digitaal-oognetwerk-nederland-donned',
          label: 'Bekijk ons innovatieprofiel op Zorginnovatie.nl.',
        },
      },
    ],
    image: { src: '/beelden/fundus heatmap.png', alt: 'Fundusfoto met heatmap' },
    seo: {
      title: 'DonNed doet mee aan de Zorginnovatieprijs',
      description: 'DonNed neemt deel aan de Zorginnovatieprijs met medische AI voor oogscreening. Lees hoe intelligente triage meer ruimte kan maken voor noodzakelijke oogzorg.',
    },
  },
  {
    id: 'sightline-2025-03',
    slug: 'ai-screenen-op-retinopathie',
    status: 'published',
    category: 'In de media',
    title: 'Met AI screenen op retinopathie: de oogheelkunde weer toegankelijk maken',
    year: 2025,
    edition: 'editie 3, 2025',
    source: 'SightLine, editie 3, 2025, pagina 44–46',
    summary: 'Oogarts dr. Janna Minderhoud vertelt in SightLine over het ontstaan van RetScan, de mogelijkheden van AI bij screening op diabetische retinopathie en haar visie op de toekomst van de oogheelkundige zorg.',
    sections: [
      { title: 'De druk op de oogzorg', paragraphs: ['In het vakblad SightLine vertelt oogarts dr. Janna Minderhoud over haar missie om de oogheelkundige zorg toegankelijker te maken. De toenemende druk op de oogzorg vormt de aanleiding voor het gesprek.'] },
      { title: 'RetScan en oogscreening', paragraphs: ['Het interview gaat in op het ontstaan van RetScan en de mogelijkheden van kunstmatige intelligentie bij screening op diabetische retinopathie.'] },
      { title: 'Inzicht in de analyse', paragraphs: ['Ook bespreekt Minderhoud het belang van inzichtelijke AI-analyseresultaten en mogelijkheden voor toekomstig onderzoek naar andere oogheelkundige aandoeningen.'] },
    ],
    image: { src: '/beelden/origineel fundus.png', alt: 'Fundusfoto met netvlies en bloedvaten', caption: 'Fundusfoto ter illustratie van het onderwerp.' },
    seo: { title: 'Met AI screenen op retinopathie – SightLine', description: 'Lees de DonNed-samenvatting van het SightLine-interview met oogarts Janna Minderhoud over RetScan en toegankelijke oogzorg.' },
  },
  {
    id: 'oogzorgvisie-2020-03',
    slug: 'juiste-oogzorg-op-de-juiste-plek',
    status: 'published',
    category: 'Visie & technologie',
    title: 'Juiste oogzorg op de juiste plek',
    year: 2020,
    month: 3,
    source: 'NOG, OVN en Oogvereniging, maart 2020',
    summary: 'Het Nederlands Oogheelkundig Gezelschap, de Optometristen Vereniging Nederland en de Oogvereniging beschrijven in hun gezamenlijke visiedocument hoe samenwerking tussen zorgprofessionals kan bijdragen aan toegankelijke, kwalitatief hoogwaardige oogzorg.',
    sections: [
      { title: 'Een gezamenlijke visie op oogzorg', paragraphs: ['De drie organisaties benadrukken het belang van samenwerking en een passende organisatie van de oogzorg, met behoud van kwaliteit en aandacht voor toegankelijkheid.'] },
      { title: 'De ambitie van DonNed', paragraphs: ['Deze maatschappelijke ambitie sluit aan bij de missie van DonNed. DonNed onderzoekt hoe medische AI kan bijdragen aan vroegtijdige herkenning van oogziekten, efficiëntere screening en een gerichtere inzet van specialistische expertise.'] },
    ],
    image: { src: '/beelden/OD.png', alt: 'Netvliesbeeld uit een fundusonderzoek', caption: 'Fundusfoto ter illustratie van oogheelkundig onderzoek.' },
    seo: { title: 'Juiste oogzorg op de juiste plek – gezamenlijke visie', description: 'Lees hoe NOG, OVN en Oogvereniging de toekomst van toegankelijke oogzorg beschrijven en hoe die ambitie aansluit bij DonNed.' },
  },
];

export const newsDrafts: readonly NewsArticle[] = [
  {
    id: 'verklaarbare-ai',
    slug: 'verklaarbare-ai-in-de-oogzorg',
    status: 'draft',
    category: 'Visie & technologie',
    title: 'Waarom verklaarbare AI belangrijk is in de oogzorg',
    summary: 'Vertrouwen in medische AI vraagt om meer dan alleen een analyseresultaat. Segmentaties en heatmaps kunnen aanvullende inzichten bieden in beeldgebieden die relevant zijn voor de analyse.',
    sections: [],
    image: { src: '/beelden/fundus heatmap.png', alt: 'Fundusfoto met heatmap' },
    seo: { title: 'Verklaarbare AI in de oogzorg', description: 'Over het gebruik van segmentaties en heatmaps bij medische AI.' },
  },
  {
    id: 'vroegtijdige-herkenning-dr',
    slug: 'vroegtijdige-herkenning-diabetische-retinopathie',
    status: 'draft',
    category: 'Wetenschap & onderzoek',
    title: 'Het belang van vroegtijdige herkenning van diabetische retinopathie',
    summary: 'Diabetische netvliesafwijkingen kunnen ontstaan voordat patiënten klachten ervaren. Bij de ontwikkeling van medische AI voor oogscreening is het herkennen van vroege stadia daarom van belang.',
    sections: [],
    image: { src: '/beelden/OD.png', alt: 'Fundusfoto van het netvlies' },
    seo: { title: 'Vroegtijdige herkenning van diabetische retinopathie', description: 'Over vroege stadia van diabetische retinopathie en het belang van herkenning.' },
  },
];

function order(article: NewsArticle) {
  return article.publishedDate ?? `${article.year ?? 0}-${String(article.month ?? 0).padStart(2, '0')}`;
}

export const publishedArticles = entries.filter(({ status }) => status === 'published').sort((a, b) => order(b).localeCompare(order(a)));
export const articlePath = (article: NewsArticle) => `/nieuws-inzichten/${article.slug}/`;
export const articleDate = (article: NewsArticle) => article.edition ?? (
  article.publishedDate
    ? new Intl.DateTimeFormat('nl-NL', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(article.publishedDate))
    : article.month && article.year
      ? new Intl.DateTimeFormat('nl-NL', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(article.year, article.month - 1)))
      : article.year?.toString()
);

export const newsDisplay = { homepageLimit: 2, overviewLimit: Number.POSITIVE_INFINITY, filtersFrom: 4 };

export const newsNl = {
  hero: {
    title: 'Inzichten die de oogzorg verder brengen',
    paragraphs: [
      'Ontdek ontwikkelingen binnen DonNed, wetenschappelijke inzichten en verhalen over de rol van kunstmatige intelligentie in de oogheelkunde.',
      'Van klinisch onderzoek en technologische innovatie tot de maatschappelijke uitdagingen binnen de oogzorg: wij delen kennis en inzichten die bijdragen aan de verdere ontwikkeling van medische AI.',
    ],
  },
  overview: {
    title: 'Nieuws, kennis en inzichten',
    paragraphs: ['Lees meer over ontwikkelingen binnen DonNed, wetenschappelijk onderzoek, medische AI en de toekomst van toegankelijke oogzorg.'],
  },
  vision: {
    title: 'De juiste oogzorg op de juiste plek',
    paragraphs: [
      'De toenemende vraag naar oogheelkundige zorg vraagt om nieuwe manieren om de beschikbare zorgcapaciteit effectief in te zetten.',
      'Het Nederlands Oogheelkundig Gezelschap, de Optometristen Vereniging Nederland en de Oogvereniging benadrukken het belang van samenwerking en een passende organisatie van de oogzorg, met behoud van kwaliteit en aandacht voor toegankelijkheid.',
      'DonNed onderschrijft deze maatschappelijke ambitie en onderzoekt hoe medische AI kan bijdragen aan vroegtijdige herkenning van oogziekten, efficiëntere screening en een gerichtere inzet van specialistische expertise.',
    ],
  },
  research: {
    title: 'Wetenschappelijke onderbouwing van medische AI',
    paragraphs: [
      'Wetenschappelijk onderzoek en klinische validatie vormen de basis voor de verdere ontwikkeling van onze AI-modellen.',
      'Op onze pagina Onderzoek & validatie vindt u meer informatie over onze wetenschappelijke uitgangspunten, de onafhankelijke validatie van het initiële RetScan-model en onze onderzoeksgebieden.',
    ],
  },
  contact: {
    title: 'In gesprek over de toekomst van medische AI.',
    paragraphs: [
      'Bent u geïnteresseerd in onze ontwikkelingen, heeft u een wetenschappelijke vraag of wilt u meer weten over de activiteiten van DonNed?',
      'Wij gaan graag met u in gesprek.',
    ],
  },
};
