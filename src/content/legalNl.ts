const githubPrivacy = {
  label: 'Privacyverklaring van GitHub',
  href: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
};

export const legalNl = {
  privacyverklaring: {
    title: 'Privacyverklaring',
    intro: 'Hier leest u welke gegevens bij een bezoek aan de website van Digitaal Oognetwerk Nederland (DonNed) worden verwerkt en welke rechten u heeft.',
    sections: [
      {
        title: 'Bezoek aan de website',
        paragraphs: [
          'DonNed beheert deze informatieve website. De website heeft geen bezoekersaccounts, analysetools of advertentietracking.',
          'De website wordt gehost via GitHub Pages. Om pagina’s te leveren en de dienst te beveiligen kan GitHub technische gegevens verwerken, zoals uw IP-adres en gegevens over uw verzoek. GitHub beschrijft in zijn privacyverklaring hoe het deze gegevens verwerkt, bewaart en eventueel internationaal doorgeeft.',
        ],
        links: [githubPrivacy],
      },
      {
        title: 'Het contactformulier',
        paragraphs: [
          'Uw browser controleert de ingevulde velden. Als u op ‘Kopieer bericht’ klikt, plaatst de website uw bericht met uw naam en e-mailadres op uw klembord. De website verzendt de gegevens niet naar DonNed en slaat ze niet op een server op.',
          'Deel via deze website geen patiëntgegevens, medische informatie of netvliesbeelden.',
        ],
      },
      {
        title: 'Uw privacyrechten',
        paragraphs: [
          'Afhankelijk van de verwerking kunt u onder de AVG recht hebben op inzage, correctie, verwijdering, beperking van de verwerking en overdraagbaarheid van uw gegevens. U kunt in bepaalde gevallen ook bezwaar maken.',
          'Raadpleeg voor verzoeken over gegevens die GitHub verwerkt de contactmogelijkheden in de privacyverklaring van GitHub. U kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens.',
        ],
        links: [
          githubPrivacy,
          { label: 'Een klacht indienen bij de Autoriteit Persoonsgegevens', href: 'https://www.autoriteitpersoonsgegevens.nl/een-tip-of-klacht-indienen-bij-de-ap' },
        ],
      },
      {
        title: 'Cookies',
        paragraphs: ['Lees in het cookiebeleid welke cookies en vormen van browseropslag deze website gebruikt.'],
        links: [{ label: 'Bekijk het cookiebeleid', href: '/cookiebeleid/' }],
      },
    ],
  },
  cookiebeleid: {
    title: 'Cookiebeleid',
    intro: 'De DonNed-website plaatst zelf geen cookies en gebruikt geen vergelijkbare browseropslag.',
    sections: [
      {
        title: 'Cookies en vergelijkbare opslag',
        paragraphs: [
          'Cookies zijn kleine bestanden die een website in uw browser kan opslaan. Deze website bewaart ook geen gegevens in lokale opslag of sessieopslag van uw browser.',
          'DonNed gebruikt op deze website geen cookies voor statistieken, personalisatie of advertenties. Daarom toont de website geen cookiebanner.',
        ],
      },
      {
        title: 'Hosting en externe websites',
        paragraphs: [
          'GitHub Pages verzorgt de hosting van deze website. De verwerking van technische verzoekgegevens staat beschreven in de privacyverklaring.',
          'Als u een link naar een andere website volgt, kan die website eigen cookies of vergelijkbare technieken gebruiken. Het beleid van die website is dan van toepassing.',
        ],
        links: [{ label: 'Lees de privacyverklaring van DonNed', href: '/privacyverklaring/' }],
      },
      {
        title: 'Uw browserinstellingen',
        paragraphs: ['Via de instellingen van uw browser kunt u bestaande cookies wissen en instellen welke cookies uw browser toestaat. Deze instellingen gelden ook voor andere websites die u bezoekt.'],
      },
    ],
  },
} satisfies Record<string, {
  title: string;
  intro: string;
  sections: readonly {
    title: string;
    paragraphs: readonly string[];
    links?: readonly { label: string; href: string }[];
  }[];
}>;
