import { fundusImages } from './fundusImages';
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
  introduction?: readonly string[];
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
    image: { src: fundusImages.heatmap.src, alt: 'Fundusfoto met heatmap' },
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
    title: "Met AI screenen op Retinopathie",
    publishedDate: '2024-01-16',
    source: 'SightLine Magazine, Roche · 16 januari 2024',
    sourceUrl: 'https://www.roche4professionals.nl/magazine/jaargang-drie/screenen-retinopathie.html',
    summary: "Mijn missie is om de oogheelkunde weer toegankelijk te maken",
    introduction: [
      "De wachtlijsten voor oogheelkundige zorg zijn inmiddels opgelopen tot soms wel 18 maanden. Dr. Janna Minderhoud, oogarts in het Alrijne Ziekenhuis, zegt: \"We hebben op dit moment te weinig capaciteit in de zorg om deze wachtlijsten te verkorten.\" Volgens haar kan artificial intelligence (AI) meer zorgcapaciteit genereren, zonder dat extra zorgpersoneel nodig is. Minderhoud heeft een algoritme ontwikkeld dat op basis van een fundusfoto kan screenen op diabetische retinopathie. “De eerste lijn kan deze screening uitvoeren. Zo kunnen we oogartsen en optometristen ontlasten.”",
      "De oplopende wachtlijsten zijn een groeiend probleem in de zorg, ook bij de oogheelkunde. \"Mensen kunnen gezondheidsschade oplopen als zij niet tijdig de juiste zorg krijgen. Dat zag ik eerder alleen in het buitenland\", zegt Janna Minderhoud, die zo’n drie keer per jaar als waarnemend oogarts in de Caraïben werkt. \"Momenteel zijn er in Nederland te weinig oogartsen om de problematiek rond de wachtlijsten op te lossen. Tegelijkertijd zien we ook dat een deel van de ziekenhuiszorg, ook in de eerstelijnszorg (via de huisarts) of anderhalvelijnszorg (bij optometristen) uitgevoerd kan worden. Maar het is lastig voor ziekenhuizen om deze zorg af te stoten. Ook bij huisartsen en optometristen is er namelijk onvoldoende capaciteit om deze zorg op te vangen.\" Volgens Minderhoud kan AI hier een oplossing bieden.",
    ],
    sections: [
      {
        title: "Gezonde netvliezen",
        paragraphs: [
          "Samen met twee technici heeft zij een algoritme (RetScan®) ontwikkeld dat op basis van een fundusfoto kan screenen op diabetische retinopathie. \"Er zijn inmiddels meerdere algoritmes die dat kunnen\", legt Minderhoud uit. \"Deze zijn goed in staat ernstige retinopathie van milde gevallen te onderscheiden. Niet alle algoritmes zijn specifiek ontwikkeld om milde afwijkingen van gezonde netvliezen te onderscheiden. Daardoor moesten diabetespatiënten bij het gebruik van die algoritmes toch ieder jaar terugkomen voor screening. Dat is niet efficiënt.\" Minderhoud wilde daarom een algoritme ontwikkelen dat aansluit op de Nederlandse richtlijn en diabetespatiënten met gezonde netvliezen eruit kan filteren. \"Deze patiënten hoeven we dan maar eens in de twee of drie jaar terug te zien.\"",
        ],
      },
      {
        title: "Beetje sceptisch",
        paragraphs: [
          "Het algoritme is onafhankelijk gevalideerd en veilig bevonden om in te zetten binnen de triagestrategie in Nederland, aldus Minderhoud. In eerste instantie was zij wel een beetje sceptisch. \"Ik vroeg me af wat zo’n algoritme zou kunnen toevoegen aan de oogheelkundige zorg. Maar bij het testen van RetScan® bij onze eigen ziekenhuispopulatie zag ik hoe goed het werkt. Let wel: het algoritme is nog steeds in ontwikkeling en wordt steeds beter. We leren veel van de validatiestudies en gebruiken deze data om het algoritme nog verder te optimaliseren. Inmiddels blijkt het algoritme zelfs beter in het detecteren van hele milde gevallen van diabetische retinopathie dan de huidige graders. En het algoritme detecteert soms afwijkingen die wij als oogarts helemaal niet zien. Daardoor werd ik zo enthousiast dat ik dacht: dit moeten we in de praktijk gaan brengen.\" Om dat voor elkaar te krijgen, is alleen het hebben van een algoritme niet voldoende, licht Minderhoud verder toe. \"We moesten een digitale infrastructuur opzetten. Dat is het Digitaal Oognetwerk Nederland geworden. Met deze digitale infrastructuur wordt het mogelijk in de eerste lijn te screenen op oogziekten.\"",
        ],
      },
      {
        title: "Verschuiving van zorg",
        paragraphs: [
          "Minderhoud heeft een jaar lang een pilot gedraaid met het Digitaal Oognetwerk Nederland in een grote huisartsenpraktijk. Die is heel positief verlopen. Maar geeft het screenen voor retinopathie bij diabetespatiënten niet juist meer werkdruk bij de huisarts? \"Integendeel\", vertelt Minderhoud. \"Het algoritme filtert, indien autonoom inzetbaar, de diabetespatiënten met gezonde netvliezen eruit. Die foto’s hoeft een huisarts niet meer te beoordelen. Als er wel netvliesafwijkingen zijn, geeft het algoritme met zogenoemde heat maps precies aan waar die afwijkingen zich bevinden. De huisarts kan de patiënt vervolgens doorverwijzen naar een oogarts. En als een huisarts twijfelt, kan een oogarts vanuit het ziekenhuis inloggen. De oogarts kijkt dan mee met de foto’s en geeft advies op afstand.\" Een autonoom werkend algoritme zorgt dus voor meer ruimte bij zorgverleners. Minderhoud zegt: \"Oogartsen, maar ook optometristen hoeven dan geen diabetespatiënten met gezonde netvliezen meer te screenen. Oogartsen kunnen zich meer focussen op complexere patiënten en ook optometristen hebben meer tijd voor de patiënten die fysiek gezien moeten worden. Denk aan mensen met droge ogen, moeilijk te corrigeren refractieafwijkingen en blefaritis. Zo verschuift de zorg waar mogelijk steeds meer van tweede lijn naar de anderhalvelijnszorg en de eerstelijnszorg. Zonder inzet van extra zorgpersoneel, maar met behoud van zorgkwaliteit.\"",
          "“Het gebeurt nu zelfs dat mensen gezondheidsschade oplopen omdat zij niet tijdig de juiste zorg krijgen.”",
        ],
      },
      {
        title: "Voordeel voor patiënten",
        paragraphs: [
          "Ook voor diabetespatiënten zijn er voordelen aan het screenen op retinopathie met het algoritme. \"Zij krijgen de gebruikelijke zorg, maar hoeven minder vaak naar het ziekenhuis. In sommige regio's is het al mogelijk dat een oogarts meekijkt met foto’s die in de eerste lijn gemaakt zijn\", legt Minderhoud verder uit. \"Maar in veel regio's nog niet. Het gebeurt nu zelfs dat mensen gezondheidsschade oplopen omdat zij niet tijdig de juiste zorg krijgen.\"",
        ],
      },
      {
        title: "Echt inpact maken",
        paragraphs: [
          "De pilot met het algoritme en de infrastructuur van het Digitaal Oognetwerk is dus positief verlopen. Hoe nu verder? Minderhoud zegt: \"We willen een proof-of-concept-studie gaan draaien bij een groot screeningslaboratorium in Nederland. Als dat ook positief verloopt, kunnen we snel gaan opschalen. Mijn droom is dat een patiënt uiteindelijk bij de opticien op de hoek terecht kan. Niet voor het leveren van zorg, maar voor makkelijke toegang tot het maken van een fundusfoto.\" En er is meer. Minderhoud: \"Als in de toekomst de screening op diabetische retinopathie in de eerste lijn plaatsvindt, hebben we de oogheelkundige zorg nog niet heel veel toegankelijker gemaakt. Als we dat willen bereiken, moeten we ook in eerste lijn gaan screenen op oogziekten waarvoor patiënten nu nog veel bij de oogarts komen. Zoals glaucoom of maculadegeneratie. Daarmee kunnen we echt impact maken.\"",
        ],
      },
      {
        title: "Identificeren van hoogrisicopatiënten",
        paragraphs: [
          "Om dit te kunnen realiseren werkt Minderhoud samen met Het Oogziekenhuis en het Erasmus MC, die in een gemeenschappelijk project werken aan een algoritme voor glaucoom en een algoritme voor maculadegeneratie. \"Het glaucoom-algoritme is erop gericht díe patiënten te identificeren die een hoog risico hebben om blind of slechtziend te worden door glaucoom. Dit algoritme willen we in de komende jaren in studieverband mee laten draaien met onze digitale infrastructuur om deze in de praktijk te valideren. Ook het algoritme voor maculadegeneratie zoekt naar hoogrisicopatiënten. Die kunnen dan in een vroeg stadium al leefstijladviezen krijgen aangevuld met vitamines op recept. Ik denk echt dat we hiermee iets moois kunnen neerzetten.\"",
        ],
      },
      {
        title: "In de black box kijken",
        paragraphs: [
          "Minderhoud is blij met wat ze tot nu toe bereikt hebben. \"Of het allemaal gaat lukken weet ik nog niet. Maar ik ben blij dat we in zes jaar zover gekomen zijn. Algoritmes die ingezet worden in de zorg zijn voor veel artsen toch wel een soort black box. Toen ik net met het algoritme ging werken, zag ik wel dat het goede uitslagen gaf. Maar ik wilde weten waar het algoritme die uitslagen op baseerde. Ik realiseerde me dat als we willen dat zorgverleners dergelijke algoritmes gaan gebruiken, we in die black box moeten kunnen kijken.\" Uiteindelijk heeft dit ertoe geleid dat het algoritme nu met heat maps op de fundusfoto’s aangeeft waar de afwijkingen zitten. \"Door als arts goed samen te werken met de technici, zijn we tot een product gekomen waar zorgverleners echt vertrouwen in kunnen hebben. Een product dat hopelijk ook echt gebruikt gaat worden.\"",
          "Tot slot zegt Minderhoud: \"Mijn ideale toekomstbeeld is dat we gezamenlijk de oogheelkundige zorg zo gaan organiseren dat deze weer beter toegankelijk wordt en van hoge kwaliteit blijft. Ik hoop dan ook dat alle stakeholders waaronder zorgverzekeraars, het NOG, de academische centra en oogartsen, openstaan voor dergelijke vernieuwingen en innovaties om dit mogelijk te maken voor patiënten.\"",
        ],
      },
      {
        title: "Janna Minderhoud",
        paragraphs: [
          "Wie is Janna Minderhoud? Dr. Janna Minderhoud is 38 jaar, samenwonend en heeft twee kinderen. Ze is opgeleid tot oogarts in het VU medisch centrum. Zij werkt nu bijna acht jaar als oogarts in het Alrijne Ziekenhuis. Tijdens een coschap Oogheelkunde in Suriname werd zij gegrepen door het vak. Zij is gepromoveerd op de epidemiologie, etiologie en zorg van oogziekten in Suriname. Ook in Nederland trekt het vak haar aan: de snelle ontwikkelingen, en de combinatie van poliklinisch en chirurgisch werk. Nog steeds probeert zij drie keer per jaar oogheelkundige zorg te leveren in het buitenland, met name in de Caraïben.",
        ],
      },
    ],
    image: { src: fundusImages.original.src, alt: 'Fundusfoto met netvlies en bloedvaten', caption: 'Fundusfoto ter illustratie van het onderwerp.' },
    seo: { title: 'Met AI screenen op retinopathie – SightLine', description: 'Oogarts Janna Minderhoud vertelt in SightLine hoe RetScan kan helpen de oogheelkunde toegankelijk te houden.' },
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
    image: { src: fundusImages.heatmap.src, alt: 'Fundusfoto met heatmap' },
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
    title: 'Nieuws & inzichten',
    paragraphs: ['Lees het laatste nieuws over DonNed, interviews met onze oogartsen en bijdragen over de organisatie van de oogzorg.'],
  },
};
