/**
 * Contenu éditorial de la CIAD.
 * Source : flyer institutionnel et charte de l'organisation.
 * Tout le texte du site passe par ce fichier pour rester modifiable sans toucher aux composants.
 */

export const organisation = {
  sigle: "CIAD",
  nom: "Coalition des Ingénieurs Africains pour le Développement",
  slogan: "Éveiller les consciences, bâtir l'avenir de l'Afrique.",
  accroche: {
    ligne1: "Unir les ingénieurs,",
    ligne2: "transformer l'Afrique.",
  },
  chapeau:
    "La CIAD mobilise l'expertise africaine pour concevoir des solutions innovantes et durables au service du développement du continent.",
  baseline: "Ensemble, concevons. Construisons. Transformons.",
  siege: "Abidjan, Côte d'Ivoire",
  email: "info@ciad-africa.org",
  site: "www.ciad-africa.org",
  reseaux: [
    { nom: "LinkedIn", pseudo: "@ciad.africa", url: "https://www.linkedin.com/company/ciad-africa" },
    { nom: "Facebook", pseudo: "@ciad.africa", url: "https://www.facebook.com/ciad.africa" },
    { nom: "X", pseudo: "@ciad.africa", url: "https://x.com/ciad_africa" },
    { nom: "YouTube", pseudo: "@ciad.africa", url: "https://www.youtube.com/@ciad.africa" },
  ],
} as const;

export const vision = {
  titre: "Notre vision",
  texte:
    "Faire de l'Afrique un continent capable de concevoir, construire, exploiter et maintenir ses propres infrastructures grâce à l'expertise de ses ingénieurs.",
} as const;

export const mission = {
  titre: "Notre mission",
  intro: "Mobiliser les compétences africaines partout dans le monde afin de :",
  axes: [
    {
      titre: "Conseiller les gouvernements",
      detail:
        "Apporter une expertise technique indépendante aux décideurs publics dans la définition et l'arbitrage des grands projets structurants.",
    },
    {
      titre: "Élaborer des solutions techniques",
      detail:
        "Concevoir des réponses d'ingénierie adaptées aux réalités climatiques, économiques et sociales du continent.",
    },
    {
      titre: "Promouvoir l'innovation",
      detail:
        "Encourager la recherche appliquée et l'adoption de technologies au service des besoins africains.",
    },
    {
      titre: "Transférer les connaissances",
      detail:
        "Organiser la circulation du savoir entre la diaspora, les universités et les ingénieurs en exercice sur le continent.",
    },
    {
      titre: "Développer les capacités locales",
      detail:
        "Renforcer les compétences des bureaux d'études, entreprises et administrations techniques africaines.",
    },
    {
      titre: "Soutenir les investissements stratégiques",
      detail:
        "Sécuriser techniquement les projets à fort impact pour attirer et rassurer les financeurs.",
    },
  ],
} as const;

export const valeurs = [
  {
    titre: "Excellence",
    detail: "Exiger le meilleur niveau technique dans chaque avis, chaque étude, chaque projet.",
  },
  {
    titre: "Intégrité",
    detail: "Rendre des positions honnêtes et vérifiables, à l'abri des pressions et des intérêts particuliers.",
  },
  {
    titre: "Innovation",
    detail: "Chercher des solutions nouvelles plutôt que reproduire des modèles importés.",
  },
  {
    titre: "Solidarité",
    detail: "Faire réseau entre ingénieurs africains du continent et de la diaspora.",
  },
  {
    titre: "Professionnalisme",
    detail: "Respecter les règles de l'art, les délais et la rigueur due à chaque ouvrage.",
  },
  {
    titre: "Développement durable",
    detail: "Concevoir des infrastructures viables sur le long terme, sobres en ressources.",
  },
  {
    titre: "Transmission des connaissances",
    detail: "Former la relève et documenter les savoir-faire pour qu'ils restent en Afrique.",
  },
  {
    titre: "Indépendance scientifique",
    detail: "Fonder chaque recommandation sur les faits, les données et la méthode.",
  },
] as const;

export type Domaine = {
  slug: string;
  nom: string;
  resume: string;
  description: string;
  enjeux: readonly string[];
  actions: readonly string[];
};

export const domaines: readonly Domaine[] = [
  {
    slug: "infrastructures",
    nom: "Infrastructures",
    resume: "Routes, ponts, ouvrages d'art, bâtiments et aménagements urbains.",
    description:
      "Les infrastructures conditionnent tout le reste : l'accès aux marchés, aux soins, à l'école. La CIAD accompagne la conception, le contrôle et la maintenance d'ouvrages pensés pour durer dans le contexte africain.",
    enjeux: [
      "Vieillissement et défaut d'entretien du patrimoine existant",
      "Dépendance aux bureaux d'études et entreprises étrangers",
      "Normes de conception rarement adaptées aux climats locaux",
      "Urbanisation rapide et non planifiée des grandes villes",
    ],
    actions: [
      "Revue technique indépendante des projets structurants",
      "Appui à la rédaction de normes et cahiers des charges africains",
      "Formation aux méthodes de diagnostic et de maintenance d'ouvrages",
      "Mise en relation des maîtres d'ouvrage avec l'expertise du réseau",
    ],
  },
  {
    slug: "energie",
    nom: "Énergie",
    resume: "Production, transport, distribution et transition vers les renouvelables.",
    description:
      "Sans énergie fiable et abordable, aucune industrialisation n'est possible. La CIAD travaille sur l'accès à l'électricité, la fiabilité des réseaux et le déploiement des énergies renouvelables à l'échelle du continent.",
    enjeux: [
      "Taux d'accès à l'électricité encore très inégal selon les pays",
      "Réseaux de transport vieillissants et pertes techniques élevées",
      "Financement lourd des capacités de production",
      "Intégration des sources intermittentes aux réseaux existants",
    ],
    actions: [
      "Études d'opportunité sur les projets solaires, hydroélectriques et éoliens",
      "Appui à la planification des réseaux et aux interconnexions régionales",
      "Solutions décentralisées pour l'électrification rurale",
      "Formation des exploitants aux nouveaux mix énergétiques",
    ],
  },
  {
    slug: "mines",
    nom: "Mines",
    resume: "Exploitation responsable et transformation locale des ressources.",
    description:
      "L'Afrique exporte ses minerais bruts et réimporte les produits finis. La CIAD défend une ingénierie minière qui crée de la valeur sur place, dans le respect des populations et des milieux.",
    enjeux: [
      "Faible part de transformation locale des minerais",
      "Impacts environnementaux et réhabilitation des sites",
      "Négociation déséquilibrée des contrats d'exploitation",
      "Sécurité et conditions de travail sur les sites",
    ],
    actions: [
      "Expertise technique en appui aux États lors des négociations",
      "Promotion des filières de transformation locale",
      "Accompagnement des plans de réhabilitation et de gestion des résidus",
      "Programmes de formation aux métiers de la mine",
    ],
  },
  {
    slug: "agro-industrie",
    nom: "Agro-industrie",
    resume: "Irrigation, mécanisation, transformation et conservation des productions.",
    description:
      "Nourrir un continent en croissance suppose de produire davantage, mais surtout de perdre moins. La CIAD intervient sur l'ingénierie de l'eau agricole, la mécanisation et les chaînes de transformation.",
    enjeux: [
      "Pertes post-récolte considérables faute d'équipements",
      "Dépendance à la pluviométrie et stress hydrique croissant",
      "Faible mécanisation des exploitations",
      "Chaînes du froid et de logistique incomplètes",
    ],
    actions: [
      "Conception de périmètres irrigués et d'ouvrages hydro-agricoles",
      "Appui aux unités de transformation et de conditionnement",
      "Dimensionnement de chaînes du froid et de stockage",
      "Adaptation des équipements agricoles aux exploitations locales",
    ],
  },
  {
    slug: "numerique",
    nom: "Numérique",
    resume: "Connectivité, souveraineté des données, ingénierie logicielle et IA.",
    description:
      "Le numérique est le levier le plus rapide de transformation, à condition de maîtriser l'infrastructure et les données. La CIAD promeut une souveraineté numérique africaine construite par les ingénieurs du continent.",
    enjeux: [
      "Coût et couverture inégale de la connectivité",
      "Hébergement des données stratégiques hors du continent",
      "Fuite des talents en ingénierie logicielle",
      "Cybersécurité des services publics et financiers",
    ],
    actions: [
      "Appui aux stratégies nationales de souveraineté numérique",
      "Structuration de communautés d'ingénieurs logiciels et data",
      "Programmes de montée en compétences sur l'IA et la cybersécurité",
      "Conception de services publics numériques robustes et accessibles",
    ],
  },
  {
    slug: "transport",
    nom: "Transport",
    resume: "Rail, mobilité urbaine, ports, aéroports et corridors régionaux.",
    description:
      "L'intégration africaine passe par des corridors qui fonctionnent. La CIAD travaille sur les systèmes de transport, du rail interurbain à la mobilité quotidienne dans les métropoles.",
    enjeux: [
      "Réseaux ferroviaires hérités, peu interconnectés",
      "Congestion et sécurité routière dans les grandes villes",
      "Coûts logistiques parmi les plus élevés au monde",
      "Interopérabilité limitée entre pays voisins",
    ],
    actions: [
      "Études de faisabilité sur les corridors et projets ferroviaires",
      "Appui aux plans de mobilité urbaine et de transport de masse",
      "Optimisation des plateformes portuaires et logistiques",
      "Harmonisation technique entre États pour les corridors régionaux",
    ],
  },
] as const;

export const mobilisation = {
  titre: "Appel à la mobilisation",
  texte: [
    "L'Afrique ne manque ni de talents, ni de ressources.",
    "Ce qui lui manque, c'est une plateforme capable d'unir durablement ses compétences autour d'une vision commune.",
  ],
  appel: "Rejoignez la CIAD et ensemble, bâtissons l'Afrique de demain !",
  benefices: [
    {
      titre: "Un réseau mondial d'expertise",
      detail: "Des ingénieurs africains du continent et de la diaspora, dans toutes les disciplines.",
    },
    {
      titre: "Des projets à fort impact",
      detail: "Contribuer à des ouvrages et programmes qui changent le quotidien de millions de personnes.",
    },
    {
      titre: "Une influence sur les politiques publiques",
      detail: "Porter une parole technique crédible auprès des décideurs et des institutions.",
    },
    {
      titre: "Un héritage pour les générations futures",
      detail: "Transmettre un savoir-faire d'ingénierie qui reste et se perpétue en Afrique.",
    },
  ],
} as const;

/**
 * Indicateurs affichés en page d'accueil.
 * ⚠️ À valider par la direction avant mise en ligne : ces chiffres viennent de la maquette
 * de communication et doivent refléter la réalité de l'organisation au lancement.
 */
export const indicateurs = [
  { valeur: "+10 000", libelle: "Membres engagés" },
  { valeur: "54", libelle: "Pays africains couverts" },
  { valeur: "6", libelle: "Domaines d'intervention" },
  { valeur: "100+", libelle: "Projets en développement" },
  { valeur: "∞", libelle: "Possibilités d'impact" },
] as const;

export const activites = [
  {
    titre: "Conseil et expertise technique",
    detail:
      "Missions d'appui auprès des gouvernements, agences publiques et maîtres d'ouvrage sur les projets structurants : revue de conception, contre-expertise, aide à la décision.",
  },
  {
    titre: "Formation et renforcement de capacités",
    detail:
      "Séminaires, ateliers pratiques et parcours de certification destinés aux ingénieurs, techniciens et cadres des administrations techniques.",
  },
  {
    titre: "Recherche appliquée et innovation",
    detail:
      "Travaux menés avec les universités et centres de recherche africains sur les matériaux, l'énergie, l'eau et le numérique.",
  },
  {
    titre: "Colloques et rencontres professionnelles",
    detail:
      "Rendez-vous annuels réunissant ingénieurs, décideurs publics et partenaires financiers autour des grands chantiers du continent.",
  },
  {
    titre: "Mentorat et relève",
    detail:
      "Accompagnement des jeunes ingénieurs et des étudiants par des professionnels expérimentés du réseau.",
  },
  {
    titre: "Plaidoyer et influence",
    detail:
      "Contributions techniques aux débats publics, notes de position et recommandations adressées aux institutions régionales.",
  },
] as const;

export const publications = [
  {
    categorie: "Note de position",
    titre: "Pour une ingénierie africaine des infrastructures",
    resume:
      "Constats et recommandations sur la place des bureaux d'études africains dans la commande publique.",
    date: "À paraître",
  },
  {
    categorie: "Étude",
    titre: "Énergies renouvelables : intégrer l'intermittence aux réseaux africains",
    resume:
      "Analyse technique des conditions de raccordement des capacités solaires et éoliennes aux réseaux existants.",
    date: "À paraître",
  },
  {
    categorie: "Guide",
    titre: "Diagnostic et maintenance des ouvrages d'art",
    resume:
      "Méthodologie pratique destinée aux services techniques en charge du patrimoine routier.",
    date: "À paraître",
  },
  {
    categorie: "Rapport",
    titre: "Souveraineté numérique : où sont hébergées les données africaines ?",
    resume:
      "État des lieux de l'hébergement des données stratégiques et pistes d'infrastructure continentale.",
    date: "À paraître",
  },
] as const;

export const typesAdhesion = [
  {
    cle: "ingenieur",
    titre: "Ingénieur membre",
    profil: "Ingénieur diplômé, en exercice sur le continent ou dans la diaspora.",
    avantages: [
      "Accès au réseau et à l'annuaire des membres",
      "Participation aux groupes de travail par domaine",
      "Invitation aux colloques et rencontres CIAD",
      "Accès aux publications et ressources techniques",
    ],
  },
  {
    cle: "etudiant",
    titre: "Membre étudiant",
    profil: "Étudiant en école d'ingénieurs ou en cursus scientifique.",
    avantages: [
      "Programme de mentorat avec un ingénieur du réseau",
      "Accès aux formations et webinaires",
      "Opportunités de stage au sein des projets partenaires",
      "Tarif préférentiel sur les événements",
    ],
  },
  {
    cle: "institution",
    titre: "Membre institutionnel",
    profil: "Entreprise, bureau d'études, université, administration ou partenaire technique.",
    avantages: [
      "Partenariats sur les projets et programmes de formation",
      "Visibilité auprès du réseau d'ingénieurs",
      "Accès à l'expertise mobilisable de la coalition",
      "Participation aux instances consultatives",
    ],
  },
] as const;
