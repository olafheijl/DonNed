import { audiences as careAudiences } from './practiceNl';

export const locale = 'nl';

export const technologyLinks = [
  { path: '/retscan/', title: 'RetScan', description: 'Screening op diabetische retinopathie' },
  { path: '/ai-technologie/', title: 'AI & technologie', description: 'Van netvliesfoto tot AI-analyse' },
  { path: '/onderzoek-validatie/', title: 'Onderzoek & validatie', description: 'Klinische studies en publicaties' },
];

export const navigation = [
  {
    path: '/ai-in-uw-praktijk/', title: 'Voor zorgverleners',
    links: careAudiences.map(({ path, title, focus }) => ({ path, title, description: focus })),
  },
  { path: '/technologie/', title: 'Technologie', links: technologyLinks },
  {
    path: '/over-donned/', title: 'Over DonNed',
    links: [
      { path: '/over-donned/', title: 'Over ons', description: 'Onze missie en ons team' },
      { path: '/samenwerkingen/', title: 'Samenwerkingen', description: 'Onze partners in zorg en onderzoek' },
      { path: '/nieuws-inzichten/', title: 'Nieuws', description: 'Artikelen en interviews' },
    ],
  },
];

export const ui = {
  skip: 'Naar inhoud', menu: 'Menu', mainNav: 'Hoofdnavigatie', footerNav: 'Footernavigatie',
  meet: 'Kennismaken met DonNed', discover: 'Ontdek RetScan', research: 'Meer over ons onderzoek & validatie',
  technology: 'Meer over onze technologie', publications: 'Bekijk onze publicaties',
  collaborate: 'Samenwerken met DonNed', contact: 'Neem contact op', more: 'Lees meer',
  all: 'Alles', filter: 'Filter op categorie',
  required: 'Vul dit veld in.', emailError: 'Vul een geldig e-mailadres in.',
  subjects: ['Kennismaking', 'AI in mijn praktijk', 'RetScan', 'Samenwerking', 'Onderzoek', 'Andere vraag'],
};

export const sections = {
  partners: 'Academische en klinische samenwerkingen',
  challenge: 'Maatschappelijke zorguitdaging',
  science: 'Onderzoek & klinische validatie',
  ai: 'AI-technologie en modelontwikkeling',
  practice: 'Van onderzoek naar klinische praktijk',
  projects: 'Lopende onderzoeksprojecten',
  news: 'Nieuws',
};

export const audiences = ['Huisartsen en zorggroepen', 'Diagnostische centra', 'Oogzorginstellingen', 'Onderzoeks- en innovatiepartners'];
export const partnerGroups = [
  ['Wetenschappelijke samenwerkingen', ['Academische onderzoekspartners', 'Universitair medische centra', 'Klinische onderzoekspartners']],
  ['Implementatie en integratie', ['Zorgorganisaties', 'Technologiepartners', 'Implementatie- en integratiepartners']],
] as const;
export const metrics = ['Sensitiviteit', 'Specificiteit', 'Klinische prestatiemaat', 'Modelprestatie'];
export const placeholders = (label: string) => `[${label}]`;

export const pages = {
  'ai-in-uw-praktijk': { title: 'Voor zorgverleners', intro: 'Ontdek wat RetScan kan betekenen voor de oogscreening bij medisch diagnostische centra en huisartsen.', modules: [] },
  'retscan': { title: 'RetScan', intro: 'Beschrijving RetScan', visual: 'Afbeelding netvliesanalyse',
    modules: ['Onderliggende AI-modellen', 'Technologische mogelijkheden', 'Klinische workflow', 'Productvoordelen', 'Klinische prestaties', 'Wetenschappelijke validatie', 'Integratiemogelijkheden'] },
  'ai-technologie': { title: 'AI & technologie', intro: 'Beschrijving AI-model', visual: 'Visualisatie modelarchitectuur',
    modules: ['Netvliesbeeldanalyse', 'Modelprestaties', 'Toekomstig onderzoek en ontwikkeling'] },
  'onderzoek-validatie': { title: 'Onderzoek & validatie', intro: 'Beschrijving wetenschappelijk onderzoek', visual: 'Visualisatie klinische validatie',
    modules: ['Klinische validatie', 'Retrospectieve studies', 'Prospectieve studies', 'Onderzoeksmethodologie', 'Academische samenwerkingen'] },
  technologie: { title: 'Technologie', intro: 'Ontdek hoe RetScan netvliesfoto’s analyseert, hoe de AI werkt en hoe DonNed de resultaten onderzoekt.', modules: [] },
  'samenwerkingen': { title: 'Samenwerkingen', intro: 'Beschrijving wetenschappelijke samenwerking', visual: 'Afbeelding onderzoekssamenwerking', modules: [] },
  'nieuws-inzichten': { title: 'Nieuws', intro: 'Introductie nieuws', visual: 'Afbeelding uitgelicht artikel', modules: [] },
  'over-donned': { title: 'Over DonNed', intro: 'Beschrijving DonNed', visual: 'Afbeelding DonNed',
    modules: ['Missie', 'Visie', 'Ontstaansgeschiedenis', 'Team', 'Expertise', 'Samenwerkingspartners'] },
  'contact': { title: 'Contact', intro: 'Wilt u kennismaken of heeft u een vraag over oogscreening, RetScan of samenwerking? Bereid hier uw bericht voor. Verzenden via de website is nog niet mogelijk.', visual: '', modules: [] },
  'privacyverklaring': { title: 'Privacyverklaring', intro: 'Tekst privacyverklaring', visual: '', modules: [] },
  'cookiebeleid': { title: 'Cookiebeleid', intro: 'Tekst cookiebeleid', visual: '', modules: [] },
};

export const publications = [{
  title: '[Titel wetenschappelijke publicatie]', authors: '[Auteurs]', date: '[Publicatiedatum]',
  journal: '[Tijdschrift]', doi: '[DOI]', sourceLabel: '[Externe publicatielink]',
  downloadLabel: '[Downloadbare publicatie]', sourceUrl: '', downloadUrl: '',
}];

// Set this to '/beelden/fundus.jpg' after adding the photo to public/beelden.
export const homeFundusImage: string = '/beelden/Rechts Centraal.png';

export const pipeline = [
  {
    title: 'Trainingsdatasets',
    description: 'Selecteer netvliesbeelden die passen bij de taak waarvoor het model wordt ontwikkeld.',
  },
  {
    title: 'Data-annotatie',
    description: 'Leg per beeld vast welke kenmerken of bevindingen als voorbeeld dienen voor het model.',
  },
  {
    title: 'Beeldvoorbewerking',
    description: 'Controleer de beeldkwaliteit en bereid de foto’s op een consistente manier voor.',
  },
  {
    title: 'Modeltraining',
    description: 'Laat het model aan de hand van voorbeelden leren welke patronen relevant zijn voor de taak.',
  },
  {
    title: 'Modelevaluatie',
    description: 'Toets het model op beelden die het tijdens de training nog niet heeft gezien.',
  },
  {
    title: 'Modelverbetering',
    description: 'Bekijk waar het model fouten maakt en gebruik die inzichten voor de volgende ontwikkelronde.',
  },
];