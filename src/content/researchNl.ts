import { fundusImages } from './fundusImages';
export const researchNl = {
  "hero": {
    "title": "Onderzoek en klinische validatie van RetScan",
    "paragraphs": [
      "Hoe vaak herkent het model een afwijking? En hoe vaak beoordeelt het een beeld zonder afwijkingen correct? De antwoorden hangen onder meer af van de onderzochte patiëntengroep en de ernst van de afwijkingen."
    ]
  },
  "approach": {
    "title": "Onderzoek als basis voor innovatie",
    "paragraphs": [
      "De ontwikkeling van medische AI begint bij een relevante klinische onderzoeksvraag. Technologie heeft pas daadwerkelijk meerwaarde wanneer deze aansluit bij de behoeften van de zorg en de prestaties wetenschappelijk kunnen worden onderbouwd.",
      "Bij DonNed verbinden wij medische expertise, wetenschappelijk onderzoek en AI-modelontwikkeling."
    ],
    "label": "ONZE WETENSCHAPPELIJKE BENADERING",
    "items": [
      {
        "title": "Klinische relevantie",
        "description": "Onze onderzoeksgebieden komen voort uit vraagstukken binnen de oogheelkundige praktijk. De klinische behoefte vormt het uitgangspunt voor de ontwikkeling van nieuwe AI-toepassingen.",
        "icon": "eye"
      },
      {
        "title": "Wetenschappelijke onderbouwing",
        "description": "De ontwikkeling en evaluatie van AI-modellen zijn gericht op het verkrijgen van inzicht in modelprestaties, mogelijkheden en beperkingen.",
        "icon": "research"
      },
      {
        "title": "Onafhankelijke validatie",
        "description": "Onafhankelijke evaluatie speelt een belangrijke rol bij het beoordelen van de betrouwbaarheid en klinische toepasbaarheid van medische AI.",
        "icon": "validation"
      }
    ]
  },
  "validation": {
    "title": "Van modelprestaties naar klinische toepasbaarheid",
    "paragraphs": [
      "Vergelijk de omstandigheden van het onderzoek met die in uw praktijk. Denk aan de patiënten die u screent, de gebruikte camera’s en de kwaliteit van de beelden.",
      "Bespreek ook welke bevindingen volgens de geldende Nederlandse richtlijnen om vervolgonderzoek vragen. Dat bepaalt welke uitkomstmaat voor uw praktijk relevant is."
    ],
    "label": "KLINISCHE VALIDATIE",
    "items": [
      {
        "title": "Onafhankelijke testgegevens",
        "description": "Evaluatie van een AI-model aan de hand van gegevens die niet zijn gebruikt voor de training van het model.",
        "icon": "report"
      },
      {
        "title": "Medische referentiebeoordeling",
        "description": "Vergelijking van de AI-resultaten met een geschikte klinische referentiestandaard.",
        "icon": "eye"
      },
      {
        "title": "Evaluatie van modelprestaties",
        "description": "Beoordeling van relevante prestatie-indicatoren, waaronder sensitiviteit, specificiteit en statistische onzekerheid.",
        "icon": "model"
      },
      {
        "title": "Klinische interpretatie",
        "description": "Beoordeling van de betekenis van de onderzoeksresultaten voor de beoogde toepassing binnen de oogzorg.",
        "icon": "validation"
      }
    ]
  },
  "results": {
    "title": "Onafhankelijke validatie van het initiële RetScan-model",
    "paragraphs": [
      "Nederlandse oogartsen hebben het eerste RetScan-model onafhankelijk klinisch gevalideerd op verschillende datasets. Ze onderzochten onder meer of het model onderscheid kon maken tussen beelden zonder zichtbare tekenen van de aandoening en beelden met milde afwijkingen.",
      "Sensitiviteit geeft aan welk deel van de onderzoeken mét de gezochte afwijking het model herkent. Specificiteit geeft aan welk deel van de onderzoeken zonder die afwijking het model correct als negatief beoordeelt.",
      "Voor de interpretatie van beide maten maakt het uit welke afwijkingen meetellen. Hieronder staan de drie grenzen die bij de beoordeling van diabetische retinopathie een rol spelen."
    ],
    "label": "ONDERZOEKSOPZET",
    "outcomes": [
      {
        "title": "Any-DR",
        "description": "Aanwezigheid van diabetische retinopathie, inclusief milde vormen van de aandoening."
      },
      {
        "title": "More-than-mild DR (mtmDR)",
        "description": "Diabetische retinopathie waarbij de ernst verder gaat dan de milde vorm."
      },
      {
        "title": "Vision-threatening DR (vtDR)",
        "description": "Visusbedreigende diabetische retinopathie, zoals gedefinieerd binnen de betreffende studie."
      }
    ]
  },
  "areas": {
    "title": "Medische AI voor vroegtijdige herkenning van oogziekten",
    "paragraphs": [
      "Netvliesbeelden bevatten informatie die relevant kan zijn voor het herkennen van verschillende oogheelkundige aandoeningen.",
      "DonNed onderzoekt hoe kunstmatige intelligentie kan worden ingezet om deze informatie te analyseren en bij te dragen aan vroegtijdige herkenning van oogziekten."
    ],
    "label": "ONZE ONDERZOEKSGEBIEDEN",
    "items": [
      {
        "subtitle": "Diabetic Retinopathy – DR",
        "status": "Initieel model onafhankelijk gevalideerd",
        "goal": "De ontwikkeling van medische AI die aansluit bij de Nederlandse screeningspraktijk en kan bijdragen aan efficiëntere triage en een gerichtere inzet van zorgcapaciteit.",
        "statusDetail": "Het initiële RetScan-model is onafhankelijk gevalideerd. De resultaten vormen het fundament voor verdere ontwikkeling en optimalisatie van de technologie.",
        "title": "Diabetische retinopathie",
        "paragraphs": [
          "Diabetische retinopathie is een complicatie van diabetes waarbij afwijkingen ontstaan in het netvlies. Deze afwijkingen kunnen zich ontwikkelen voordat patiënten klachten ervaren.",
          "DonNed richt zich met RetScan op de geautomatiseerde analyse van fundusbeelden, met bijzondere aandacht voor het herkennen van milde vormen van diabetische retinopathie en het onderscheid tussen negatieve screeningsonderzoeken en onderzoeken die verdere beoordeling vereisen."
        ],
        "image": fundusImages.original.src,
        "imageAlt": "Fundusfoto ter illustratie van netvliesonderzoek",
        "link": "/technologie/#retscan"
      },
      {
        "subtitle": "Glaucoma",
        "status": "Conceptmodel gereed",
        "goal": "Het ontwikkelen van AI-technologie voor het identificeren van hoogrisicopatiënten die mogelijk baat hebben bij aanvullend oogheelkundig onderzoek.",
        "statusDetail": "Een eerste conceptmodel is ontwikkeld. Verdere ontwikkeling, evaluatie en klinische validatie vormen de volgende stappen.",
        "title": "Glaucoom",
        "paragraphs": [
          "Glaucoom is een oogheelkundige aandoening waarbij schade aan de oogzenuw kan ontstaan. Vroegtijdige herkenning van patiënten met een verhoogd risico is belangrijk, omdat eenmaal ontstane schade doorgaans niet kan worden hersteld.",
          "DonNed onderzoekt hoe AI-analyse van netvliesbeelden kan bijdragen aan het herkennen van kenmerken die samenhangen met een verhoogd risico op glaucoom."
        ],
        "image": "/beelden/Rechts Centraal.png",
        "imageAlt": "Fundusfoto waarop de oogzenuw zichtbaar is",
        "link": null
      }
    ]
  },
  "future": {
    "title": "Leeftijdsgebonden maculadegeneratie",
    "paragraphs": [
      "Bij leeftijdsgebonden maculadegeneratie (LMD) raakt de macula beschadigd. Dit is het deel van het netvlies waarmee u scherp ziet, bijvoorbeeld tijdens het lezen.",
      "Op langere termijn wil DonNed verkennen welke veranderingen in de macula op netvliesfoto’s zichtbaar zijn en of AI kan helpen die te herkennen. Dit is een mogelijke onderzoeksvraag voor de toekomst."
    ]
  },
  "road": {
    "title": "Van wetenschappelijk onderzoek naar klinische toepassing",
    "paragraphs": [
      "De ontwikkeling van medische AI is een continu proces waarin wetenschappelijke inzichten, technologische ontwikkeling en klinische evaluatie elkaar versterken.",
      "DonNed onderzoekt nieuwe toepassingsmogelijkheden en werkt aan verdere ontwikkeling en validatie van AI-modellen voor de oogheelkunde."
    ],
    "label": "VERDERE ONTWIKKELING",
    "items": [
      {
        "title": "Wetenschappelijk onderzoek",
        "description": "Identificatie en onderzoek van relevante klinische vraagstukken.",
        "icon": "research"
      },
      {
        "title": "Conceptmodel",
        "description": "Ontwikkeling van een eerste AI-model en onderzoek naar de technische haalbaarheid.",
        "icon": "model"
      },
      {
        "title": "Evaluatie en validatie",
        "description": "Onderzoek naar modelprestaties, klinische relevantie en toepasbaarheid.",
        "icon": "validation"
      },
      {
        "title": "Klinische toepassing",
        "description": "Verdere voorbereiding van de technologie voor integratie binnen passende zorgprocessen.",
        "icon": "triage"
      }
    ]
  },
  "partners": {
    "title": "Samen werken aan nieuwe inzichten",
    "paragraphs": [
      "De ontwikkeling en validatie van medische AI vragen om samenwerking tussen onderzoekers, oogheelkundige experts en technologieontwikkelaars.",
      "Voor vervolgonderzoek naar glaucoom en maculadegeneratie wil DonNed de samenwerking zoeken met Erasmus MC, Het Oogziekenhuis Rotterdam en het Nederlands Oogheelkundig Gezelschap (NOG)."
    ],
    "label": "WETENSCHAPPELIJKE SAMENWERKING",
    "items": [
      {
        "title": "Het Oogziekenhuis Rotterdam",
        "description": "Samenwerking op het gebied van oogheelkundig onderzoek en de ontwikkeling van nieuwe AI-toepassingen binnen de oogzorg.",
        "logo": "oog ziekenhuis rotterdam.png"
      },
      {
        "title": "Erasmus MC",
        "description": "Wetenschappelijke samenwerking gericht op medische AI en nieuwe mogelijkheden voor de vroegtijdige herkenning van oogheelkundige aandoeningen.",
        "logo": "erasmus mc.png"
      }
    ]
  },
  "publications": {
    "title": "Wetenschappelijke publicaties",
    "paragraphs": [
      "Wetenschappelijke kennisdeling vormt een belangrijk onderdeel van onderzoek en innovatie. Via publicaties en onderzoeksresultaten maken wij inzichten uit de ontwikkeling en validatie van medische AI toegankelijk."
    ],
    "label": "PUBLICATIES EN ONDERZOEKSRESULTATEN"
  },
  "contact": {
    "title": "Samen de toekomst van medische AI onderzoeken.",
    "paragraphs": [
      "Bent u actief binnen oogheelkundig onderzoek, klinische validatie of medische technologie?",
      "DonNed staat open voor wetenschappelijke samenwerkingen die bijdragen aan de ontwikkeling en validatie van nieuwe AI-toepassingen binnen de oogzorg.",
      "Wij gaan graag met u in gesprek."
    ]
  }
} as const;

export type ResearchPublication = {
  title: string;
  authors: readonly string[];
  year: number;
  journal?: string;
  type: 'Peer-reviewed publicatie' | 'Onderzoeksrapport' | 'Congresbijdrage' | 'Overig artikel';
  summary: string;
  source: { doi: string; url?: string } | { doi?: string; url: string };
  reportUrl?: string;
};

type PerformanceMeasure = { value: string; confidenceInterval: string };

export type VerifiedStudy = {
  population: string;
  datasetSize: string;
  design: string;
  referenceStandard: string;
  modelVersion: string;
  source: string;
  sourceUrl: string;
  outcomes: {
    anyDr: { sensitivity: PerformanceMeasure; specificity: PerformanceMeasure };
    moreThanMildDr: { sensitivity: PerformanceMeasure; specificity?: PerformanceMeasure };
    visionThreateningDr: { sensitivity: PerformanceMeasure; specificity?: PerformanceMeasure };
  };
};

// Populate these only after checking the original publication and model version.
export const verifiedResearchResults: VerifiedStudy | null = null;
export const verifiedPublications: readonly ResearchPublication[] = [];
