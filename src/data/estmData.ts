import logoEstm from '../assets/estm/logo-estm.png';
import campusBuilding from '../assets/estm/directeur-diene.jpeg';
import slideMasterGlar from '../assets/estm/slide-1.png';
import slideStudentsClass from '../assets/estm/slide-2.png';
import slideElectricalLab from '../assets/estm/slide-3.png';
import slideOpenCampus from '../assets/estm/slide-4.png';
import newsAnerPhoto from '../assets/estm/actu-aner.jpg';
import newsMobilitePhoto from '../assets/estm/actu-mobilite.png';
import temoinNdeyeFatou from '../assets/estm/temoin-ndeye-fatou.jpeg';
import temoinExhausse from '../assets/estm/temoin-exhausse.jpeg';
import temoinAnge from '../assets/estm/temoin-ange.jpeg';

import partner1 from '../assets/estm/partenaires/p1.png';
import partner2 from '../assets/estm/partenaires/p2.png';
import partner3 from '../assets/estm/partenaires/p3.png';
import partner4 from '../assets/estm/partenaires/p4.png';
import partner5 from '../assets/estm/partenaires/p5.png';
import partner6 from '../assets/estm/partenaires/p6.png';
import partner7 from '../assets/estm/partenaires/p7.png';
import partner8 from '../assets/estm/partenaires/p8.png';
import partner9 from '../assets/estm/partenaires/p9.png';
import partner10 from '../assets/estm/partenaires/p10.png';
import partner11 from '../assets/estm/partenaires/p11.png';
import partner12 from '../assets/estm/partenaires/p12.png';

export type Department = 'tech' | 'management';
export type DegreeCycle = 'Licence' | 'Master';
export type StudyMode = 'Formation initiale' | 'Formation continue' | 'Formation à distance';

export interface ProgramItem {
  id: string;
  title: string;
  cycle: DegreeCycle;
  levelLabel: string;
  department: Department;
  departmentLabel: string;
  accreditation: string;
  modes: StudyMode[];
  summary: string;
  specializations?: string[];
  careers: string[];
  highlights: string[];
}

export interface NewsArticle {
  id: string;
  category: string;
  dateLabel: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  image?: string;
  imageAlt?: string;
  externalLink?: { label: string; href: string };
}

export interface TestimonialItem {
  id: string;
  name: string;
  originAndProgram: string;
  quote: string;
  photo: string;
}

export interface KeyMetric {
  value: string;
  label: string;
  detail: string;
}

export const ESTM_ASSETS = {
  logo: logoEstm,
  campusBuilding,
  slideMasterGlar,
  slideStudentsClass,
  slideElectricalLab,
  slideOpenCampus,
  newsAnerPhoto,
  newsMobilitePhoto,
} as const;

export const PARTNER_LOGOS = [
  { id: 'p1', src: partner1, alt: 'Partenaire académique et institutionnel ESTM 1' },
  { id: 'p2', src: partner2, alt: 'Partenaire académique et institutionnel ESTM 2' },
  { id: 'p3', src: partner3, alt: 'Partenaire académique et institutionnel ESTM 3' },
  { id: 'p4', src: partner4, alt: 'Partenaire académique et institutionnel ESTM 4' },
  { id: 'p5', src: partner5, alt: 'Partenaire académique et institutionnel ESTM 5' },
  { id: 'p6', src: partner6, alt: 'Partenaire académique et institutionnel ESTM 6' },
  { id: 'p7', src: partner7, alt: 'Partenaire académique et institutionnel ESTM 7' },
  { id: 'p8', src: partner8, alt: 'Partenaire académique et institutionnel ESTM 8' },
  { id: 'p9', src: partner9, alt: 'Partenaire académique et institutionnel ESTM 9' },
  { id: 'p10', src: partner10, alt: 'Partenaire académique et institutionnel ESTM 10' },
  { id: 'p11', src: partner11, alt: 'Partenaire académique et institutionnel ESTM 11' },
  { id: 'p12', src: partner12, alt: 'Partenaire académique et institutionnel ESTM 12' },
];

export const KEY_METRICS: KeyMetric[] = [
  {
    value: '2001',
    label: 'Année de fondation',
    detail: 'Plus de 25 ans d’enseignement supérieur à Dakar',
  },
  {
    value: '10 000+',
    label: 'Diplômés',
    detail: 'Cadres et ingénieurs actifs en Afrique et à l’international',
  },
  {
    value: '> 90 %',
    label: 'Insertion professionnelle',
    detail: 'Un réseau solide d’entreprises et de stages encadrés',
  },
  {
    value: '22+',
    label: 'Nationalités étudiantes',
    detail: 'Plus de 1 500 étudiants internationaux réunis sur le campus',
  },
];

export const DIRECTOR_MESSAGE = {
  name: 'M. Ousmane B. A. DIENE',
  role: "Directeur Général de l'ESTM",
  intro:
    "L’ESTM est une école d’Ingénieurs et de Spécialistes du Management à la pointe des dernières technologies, s’appuyant sur un corps professoral très expérimenté. Nous cultivons la passion, l’excellence, le savoir pratique et le professionnalisme.",
  quote:
    "« L’objectif de l’ESTM n’est pas seulement de délivrer des formations reconnues, innovantes et de qualité à nos étudiants, mais c’est aussi de les accompagner dans leur insertion professionnelle et dans la construction d’une belle carrière ! »",
  values: [
    {
      title: 'La Passion',
      desc: 'Susciter l’engagement et la curiosité intellectuelle autour des métiers de demain.',
    },
    {
      title: 'L’Excellence',
      desc: 'Des programmes exigeants accrédités par l’ANAQ-Sup et reconnus par le CAMES.',
    },
    {
      title: 'Le Savoir Pratique',
      desc: 'Laboratoires techniques, projets concrets, stages obligatoires et incubateur.',
    },
    {
      title: 'Le Professionnalisme',
      desc: 'Préparation directe aux certifications et aux responsabilités en entreprise.',
    },
  ],
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-ndeye-fatou',
    name: 'Ndeye Fatou',
    originAndProgram: 'Sénégalaise · Parcours Finance-Comptabilité',
    quote:
      "Pourquoi ESTM ? C'est une école à taille humaine ce qui facilite les échanges avec les enseignants. Les formations sont de qualité et permettent d'aborder le monde du travail sereinement.",
    photo: temoinNdeyeFatou,
  },
  {
    id: 't-exhausse',
    name: 'Exhaussé A. KENDE NZAMBI',
    originAndProgram: 'Congolais · Parcours Master 1 SSI',
    quote:
      "L’organisation du cursus, ses stages et projets permettent la mise en pratique des enseignements, transformant le savoir en expérience professionnelle.",
    photo: temoinExhausse,
  },
  {
    id: 't-ange',
    name: 'Ange BOUANGA',
    originAndProgram: 'Parcours Licence GEER',
    quote:
      "Pour ma part, j'ai passé à l'ESTM 3 merveilleuses années qui resteront gravées dans mes souvenirs. De ce fait, je recommande vivement cette école.",
    photo: temoinAnge,
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'lic-telecom-cyber',
    title: 'Télécommunications, Réseaux & Cybersécurité',
    cycle: 'Licence',
    levelLabel: 'Bac+3 · 180 crédits LMD',
    department: 'tech',
    departmentLabel: 'Sciences & Technologies',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Conception d’infrastructures réseaux, administration de systèmes sécurisés et déploiement de solutions de cybersécurité opérationnelle.',
    careers: [
      'Administrateur réseaux et systèmes',
      'Technicien supérieur en cybersécurité',
      'Intégrateur d’infrastructures télécoms',
    ],
    highlights: [
      'Travaux pratiques sur équipements réseaux et préparation aux certifications Cisco',
      'Sécurité des protocoles, supervision et détection d’intrusion',
      'Projet tutoré et stage immersif en entreprise en fin de cycle',
    ],
  },
  {
    id: 'lic-genie-logiciel',
    title: 'Génie Logiciel et Réseaux (ex Téléinformatique)',
    cycle: 'Licence',
    levelLabel: 'Bac+3 · 180 crédits LMD',
    department: 'tech',
    departmentLabel: 'Sciences & Technologies',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Maîtrise du développement d’applications web, mobiles et distribuées alliée à l’administration des réseaux d’entreprise.',
    careers: [
      'Développeur full-stack',
      'Analyste programmeur',
      'Administrateur d’infrastructures téléinformatiques',
    ],
    highlights: [
      'Architecture logicielle, bases de données relationnelles et NoSQL',
      'Méthodes agiles, génie logiciel et déploiement cloud',
      'Stage professionnel obligatoire et soutenance devant jury mixte',
    ],
  },
  {
    id: 'lic-cim',
    title: 'Communication, Informatique et Multimédia',
    cycle: 'Licence',
    levelLabel: 'Bac+3 · 180 crédits LMD',
    department: 'tech',
    departmentLabel: 'Sciences & Technologies',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue'],
    summary:
      'Formation hybride conjuguant ingénierie web, création numérique, design d’interfaces et stratégies de communication digitale.',
    careers: [
      'Chef de projet multimédia',
      'Designer d’interfaces et développeur front-end',
      'Chargé de communication numérique',
    ],
    highlights: [
      'Production audiovisuelle, design UI/UX et intégration web interactive',
      'Stratégie éditoriale digitale et gestion de projets numériques',
      'Ateliers studio et portfolio professionnel de fin d’études',
    ],
  },
  {
    id: 'lic-geer',
    title: 'Génie Électrique et Énergies Renouvelables',
    cycle: 'Licence',
    levelLabel: 'Bac+3 · 180 crédits LMD',
    department: 'tech',
    departmentLabel: 'Sciences & Technologies',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue'],
    summary:
      'Dimensionnement, installation et maintenance de systèmes électriques industriels et d’unités de production solaire et éolienne.',
    careers: [
      'Technicien supérieur en énergies renouvelables',
      'Chargé d’études photovoltaïques',
      'Superviseur de maintenance électrique',
    ],
    highlights: [
      'Électrotechnique, automatique et efficacité énergétique des bâtiments',
      'Dimensionnement de centrales solaires en lien avec les acteurs du secteur',
      'Travaux pratiques en laboratoire électrique sur bancs industriels',
    ],
  },
  {
    id: 'lic-gestion',
    title: 'Sciences de Gestion (6 spécialisations)',
    cycle: 'Licence',
    levelLabel: 'Bac+3 · 6 spécialisations',
    department: 'management',
    departmentLabel: 'Management & Communication',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Acquisition des fondamentaux du management des organisations avec choix parmi six spécialisations métier en troisième année.',
    specializations: [
      'Entrepreneuriat et Management de projets',
      'Gestion des Ressources Humaines',
      'Logistique et Transport',
      'Marketing et Communication',
      'Banque, Assurance & Finance',
      'Commerce International',
    ],
    careers: [
      'Chargé de projet junior',
      'Assistant ressources humaines ou logistique',
      'Entrepreneur et gestionnaire de PME',
    ],
    highlights: [
      'Comptabilité analytique, droit des sociétés et économie d’entreprise',
      'Études de cas réels d’entreprises sénégalaises et ouest-africaines',
      'Accompagnement via l’incubateur de l’ESTM pour les porteurs de projets',
    ],
  },
  {
    id: 'lic-finance',
    title: 'Finance-Comptabilité',
    cycle: 'Licence',
    levelLabel: 'Bac+3 · Référentiel SYSCOHADA',
    department: 'management',
    departmentLabel: 'Management & Communication',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Maîtrise des techniques comptables, fiscales et financières adaptées au référentiel SYSCOHADA révisé et aux normes internationales.',
    careers: [
      'Collaborateur comptable et financier',
      'Assistant auditeur interne ou externe',
      'Gestionnaire de trésorerie',
    ],
    highlights: [
      'Comptabilité générale, fiscalité des entreprises et analyse financière',
      'Contrôle de gestion et utilisation des progiciels comptables',
      'Préparation directe aux fonctions financières en cabinet ou en banque',
    ],
  },
  {
    id: 'lic-droit',
    title: 'Droit (2 spécialisations)',
    cycle: 'Licence',
    levelLabel: 'Bac+3 · 2 spécialisations',
    department: 'management',
    departmentLabel: 'Management & Communication',
    accreditation: 'ANAQ-Sup',
    modes: ['Formation initiale', 'Formation continue'],
    summary:
      'Formation juridique rigoureuse axée sur le droit des affaires OHADA, la gouvernance d’entreprise et l’environnement réglementaire du numérique.',
    specializations: ['Droit des Affaires & OHADA', 'Droit du Numérique et des Technologies'],
    careers: [
      'Juriste d’entreprise junior',
      'Assistant juridique en cabinet ou institution',
      'Chargé de conformité réglementaire',
    ],
    highlights: [
      'Droit des obligations, droit commercial OHADA et droit social',
      'Clinique juridique, rédaction d’actes et plaidoiries simulées',
      'Ouverture vers les métiers du conseil et de la conformité',
    ],
  },
  {
    id: 'mast-glar',
    title: 'Génie Logiciel et Administration Réseau (présentiel & 100 % en ligne)',
    cycle: 'Master',
    levelLabel: 'Bac+5 · Partenariat AUF disponible',
    department: 'tech',
    departmentLabel: 'Sciences & Technologies',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Conception d’architectures logicielles distribuées, DevOps, virtualisation et pilotage d’infrastructures systèmes complexes — disponible en présentiel et 100 % en ligne avec l’AUF.',
    careers: [
      'Architecte logiciel et systèmes',
      'Ingénieur DevOps / Cloud',
      'Chef de projet technique SI',
    ],
    highlights: [
      'Microservices, conteneurisation, intégration et déploiement continus',
      'Parcours 100 % en ligne en partenariat avec l’Agence Universitaire de la Francophonie (AUF)',
      'Pilotage de projets informatiques complexes en conditions réelles',
    ],
  },
  {
    id: 'mast-bigdata-ia',
    title: 'Big Data & Intelligence Artificielle',
    cycle: 'Master',
    levelLabel: 'Bac+5 · 120 crédits LMD',
    department: 'tech',
    departmentLabel: 'Sciences & Technologies',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Ingénierie des données massives, apprentissage automatique, modélisation prédictive et déploiement de systèmes d’intelligence artificielle en production.',
    careers: [
      'Data Scientist / Ingénieur IA',
      'Architecte Big Data',
      'Consultant en analytique avancée',
    ],
    highlights: [
      'Pipelines de données distribuées, machine learning et deep learning',
      'Gouvernance des données, cloud computing et MLOps',
      'Mémoire de recherche appliquée ou projet industriel en entreprise',
    ],
  },
  {
    id: 'mast-ssi',
    title: "Sécurité des Systèmes d'Information",
    cycle: 'Master',
    levelLabel: 'Bac+5 · 120 crédits LMD',
    department: 'tech',
    departmentLabel: 'Sciences & Technologies',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Audit de vulnérabilités, gouvernance de la cybersécurité, cryptographie appliquée et réponse aux incidents sur les systèmes critiques.',
    careers: [
      'Responsable de la sécurité des systèmes d’information (RSSI)',
      'Auditeur cybersécurité / Pentester',
      'Architecte sécurité cloud et réseaux',
    ],
    highlights: [
      'Tests d’intrusion, sécurité offensive et défensive, SOC et forensic',
      'Normes ISO 27001, gestion des risques et continuité d’activité',
      'Travaux pratiques en environnement virtualisé haute sécurité',
    ],
  },
  {
    id: 'mast-telecom-reseaux',
    title: 'Télécommunications et Réseaux',
    cycle: 'Master',
    levelLabel: 'Bac+5 · 120 crédits LMD',
    department: 'tech',
    departmentLabel: 'Sciences & Technologies',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue'],
    summary:
      'Ingénierie des réseaux mobiles nouvelle génération, transmission par fibre optique, IoT et planification des infrastructures télécoms.',
    careers: [
      'Ingénieur réseaux et télécommunications',
      'Architecte infrastructures opérateurs',
      'Chef de projet déploiement fibre & 4G/5G',
    ],
    highlights: [
      'Réseaux cellulaires, transmission optique et QoS des services IP',
      'Objets connectés (IoT) et réseaux étendus basse consommation',
      'Préparation aux certifications professionnelles réseaux',
    ],
  },
  {
    id: 'mast-geer',
    title: 'Génie Électrique et Énergies Renouvelables',
    cycle: 'Master',
    levelLabel: 'Bac+5 · 120 crédits LMD',
    department: 'tech',
    departmentLabel: 'Sciences & Technologies',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue'],
    summary:
      'Ingénierie avancée des réseaux électriques intelligents (smart grids), audit énergétique et conduite de grands projets d’énergies propres.',
    careers: [
      'Ingénieur en énergies renouvelables',
      'Auditeur et manager en efficacité énergétique',
      'Chef de projet centrales solaires et hybrides',
    ],
    highlights: [
      'Modélisation de réseaux intelligents, stockage d’énergie et micro-réseaux',
      'Montage technique et financier de projets énergétiques en Afrique de l’Ouest',
      'Synergies académiques et techniques avec l’ANER',
    ],
  },
  {
    id: 'mast-monetique',
    title: 'Monétique et Transactions Sécurisées',
    cycle: 'Master',
    levelLabel: 'Bac+5 · Fintech & Paiements',
    department: 'tech',
    departmentLabel: 'Sciences & Technologies',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Spécialisation de pointe sur les architectures de paiement électronique, cartes bancaires, mobile money, sécurité cryptographique et lutte contre la fraude.',
    careers: [
      'Ingénieur monétique et paiements digitaux',
      'Chef de projet Fintech / Mobile Money',
      'Responsable sécurité des transactions bancaires',
    ],
    highlights: [
      'Protocoles EMV, normes PCI-DSS, interopérabilité et switchs monétiques',
      'Cryptographie bancaire, authentification forte et gestion des risques fraude',
      'Forte employabilité dans les banques, GIE interbancaires et opérateurs',
    ],
  },
  {
    id: 'mast-finance',
    title: 'Finance-Comptabilité',
    cycle: 'Master',
    levelLabel: 'Bac+5 · Audit & Contrôle',
    department: 'management',
    departmentLabel: 'Management & Communication',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Expertise de haut niveau en ingénierie financière, audit légal et contractuel, contrôle de gestion stratégique et consolidation des comptes.',
    careers: [
      'Directeur administratif et financier (DAF)',
      'Auditeur financier senior / Contrôleur de gestion',
      'Analyste financier et gestionnaire de portefeuille',
    ],
    highlights: [
      'Normes IFRS & SYSCOHADA révisé, évaluation d’entreprise et fusions-acquisitions',
      'Gestion des risques financiers et audit des systèmes d’information comptables',
      'Séminaires animés par des experts-comptables et dirigeants financiers',
    ],
  },
  {
    id: 'mast-irh',
    title: 'Ingénierie des Ressources Humaines',
    cycle: 'Master',
    levelLabel: 'Bac+5 · 120 crédits LMD',
    department: 'management',
    departmentLabel: 'Management & Communication',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Pilotage stratégique du capital humain, gestion prévisionnelle des emplois et des compétences, dialogue social et transformation digitale RH.',
    careers: [
      'Directeur / Responsable des Ressources Humaines',
      'Consultant en organisation et gestion des talents',
      'Responsable SIRH et développement social',
    ],
    highlights: [
      'GPEC, audit social, droit du travail comparé et politique de rémunération',
      'Digitalisation des processus RH et conduite du changement',
      'Études de cas pratiques et mission conseil en entreprise',
    ],
  },
  {
    id: 'mast-mpi',
    title: 'Management de Projets et Innovation',
    cycle: 'Master',
    levelLabel: 'Bac+5 · Aligné PMP / Scrum',
    department: 'management',
    departmentLabel: 'Management & Communication',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Méthodologies internationales de conduite de projets complexes, financement de l’innovation, gestion des risques et pilotage agile.',
    careers: [
      'Chef de projet / Directeur de programmes',
      'Consultant en management de l’innovation',
      'Responsable PMO (Project Management Office)',
    ],
    highlights: [
      'Préparation alignée sur les certifications internationales PMP, CAPM et Scrum Master',
      'Planification budgétaire, suivi-évaluation et management d’équipes hybrides',
      'Immersion au sein de projets d’infrastructure et de transformation digitale',
    ],
  },
  {
    id: 'mast-mkt-comm',
    title: 'Marketing-Communication',
    cycle: 'Master',
    levelLabel: 'Bac+5 · 120 crédits LMD',
    department: 'management',
    departmentLabel: 'Management & Communication',
    accreditation: 'ANAQ-Sup & CAMES',
    modes: ['Formation initiale', 'Formation continue', 'Formation à distance'],
    summary:
      'Stratégie de marque, marketing analytique et digital, communication institutionnelle et développement commercial sur les marchés africains et internationaux.',
    careers: [
      'Directeur marketing et communication',
      'Responsable stratégie digitale et acquisition',
      'Consultant en image de marque et relations publiques',
    ],
    highlights: [
      'Études de marché, comportement du consommateur et marketing B2B/B2C',
      'Communication de crise, influence digitale et pilotage de campagnes omnicanales',
      'Ateliers d’agence et soutenance de recommandation stratégique réelle',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    code: 'CISCO',
    name: 'Cisco Networking Academy (CCNA)',
    detail: 'Préparation intégrée à la conception, configuration et sécurisation de réseaux d’entreprise.',
  },
  {
    code: 'PMP / SCRUM',
    name: 'Project Management & Agilité',
    detail: 'Préparation aux certifications internationales PMP, CAPM et Scrum Master.',
  },
  {
    code: 'ANAQ-SUP / CAMES',
    name: 'Double Reconnaissance Académique',
    detail: 'Programmes accrédités par l’ANAQ-Sup (Sénégal) et reconnus par le CAMES.',
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-aner',
    category: 'Partenariat institutionnel',
    dateLabel: '10 avril 2026',
    readTime: '3 min de lecture',
    title: "Signature de convention de partenariat entre l'ESTM et l'ANER",
    excerpt:
      "Nous avons eu le plaisir de signer une convention de partenariat avec l’Agence Nationale pour les Énergies Renouvelables (ANER) pour la transition énergétique et la formation pratique.",
    image: newsAnerPhoto,
    imageAlt:
      "Signature officielle de la convention de partenariat entre l'ESTM Dakar et l'Agence Nationale pour les Énergies Renouvelables (ANER)",
    body: [
      "L'École Supérieure de Technologie et de Management (ESTM) et l'Agence Nationale pour les Énergies Renouvelables (ANER) ont officialisé le 10 avril 2026 une convention de partenariat stratégique à Dakar.",
      "Cet accord permet aux étudiants des filières Génie Électrique et Énergies Renouvelables (Licence et Master) d'accéder à des terrains d'immersion professionnelle, à des projets techniques concrets et à l'expertise des ingénieurs de l'ANER.",
      "À travers cette collaboration, l'ESTM consolide sa mission de formation orientée vers l'emploi et la transition énergétique durable au Sénégal et en Afrique de l'Ouest.",
    ],
  },
  {
    id: 'news-mobilite-france',
    category: 'Mobilité internationale',
    dateLabel: '23 octobre 2025',
    readTime: '2 min de lecture',
    title: 'Mobilité académique : bon séjour en France à nos étudiants !',
    excerpt:
      'Nos étudiants Espoir LE BATAILLON (Licence 3 Sciences de gestion) et Habib CAMARA poursuivent leur parcours en mobilité académique dans nos établissements partenaires en France.',
    image: newsMobilitePhoto,
    imageAlt: 'Espoir LE BATAILLON et Habib CAMARA, étudiants de l’ESTM en mobilité académique en France',
    body: [
      "Dans le cadre des programmes d'échanges internationaux de l'ESTM, nos étudiants Espoir LE BATAILLON (Licence 3 Sciences de gestion) et Habib CAMARA ont rejoint nos établissements partenaires en France.",
      "Cette mobilité académique illustre l'accompagnement continu du Service des Relations Internationales de l'ESTM, qui prépare et suit chaque étudiant candidat aux échanges en Europe et en Afrique.",
      "L'ouverture internationale offre à nos lauréats une double expérience culturelle et professionnelle très appréciée sur le marché de l'emploi.",
    ],
  },
  {
    id: 'news-open-campus',
    category: 'Portes ouvertes · Point E',
    dateLabel: '14 novembre 2026 · 08h – 18h',
    readTime: 'Événement',
    title: 'Open Campus ESTM : viens tester ton futur métier à Dakar',
    excerpt:
      'Lycéens, bacheliers, étudiants et parents : démonstrations et expositions de projets, mini-foire de l’étudiant-entrepreneur et rencontres écoles-entreprises sur le campus.',
    image: slideOpenCampus,
    imageAlt: "Affiche officielle Open Campus ESTM Dakar du 14 novembre 2026",
    externalLink: {
      label: "S'inscrire sur opencampus.estm.sn",
      href: 'https://opencampus.estm.sn/',
    },
    body: [
      "L'ESTM ouvre les portes de son campus de l'Avenue Cheikh Anta Diop (en face de l'hôpital Fann) le 14 novembre 2026 de 08h à 18h à l'occasion de sa grande journée Open Campus.",
      "Au programme : démonstrations et expositions de projets technologiques et managériaux réalisés par les étudiants, mini-foire de l'étudiant-entrepreneur et rencontres directes avec les entreprises partenaires.",
      "Les conseillers pédagogiques et la Direction des Études accueillent lycéens, bacheliers, étudiants et parents pour construire chaque projet d'orientation.",
    ],
  },
  {
    id: 'news-master-glar-auf',
    category: 'Formation à distance',
    dateLabel: 'Appel à candidatures',
    readTime: '2 min de lecture',
    title: 'Master Génie Logiciel et Administration Réseaux 100 % en ligne (AUF)',
    excerpt:
      "En partenariat avec l'Agence Universitaire de la Francophonie (AUF), l'ESTM propose son Master GLAR reconnu ANAQ-Sup et CAMES intégralement à distance.",
    image: slideMasterGlar,
    imageAlt: "Visuel officiel du Master Génie Logiciel et Administration Réseaux 100 % en ligne ESTM x AUF",
    body: [
      "L'ESTM, en partenariat avec l'Agence Universitaire de la Francophonie (AUF), propose le Master Génie Logiciel et Administration Réseaux (GLAR) en format 100 % en ligne.",
      "Reconnu par l'ANAQ-Sup et le CAMES, ce cursus permet aux professionnels en activité et aux étudiants internationaux de développer une expertise pointue en architectures logicielles, réseaux et cloud sans contrainte géographique.",
    ],
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Soumission du dossier en ligne',
    description:
      'Déposez votre candidature sur candidat.estm.sn ou par courriel à inscription@estm.edu.sn avec les pièces justificatives requises.',
  },
  {
    step: '02',
    title: 'Étude académique & Entretien pédagogique',
    description:
      'La Direction des Études examine votre dossier et organise un entretien d’orientation adapté à la filière visée.',
  },
  {
    step: '03',
    title: 'Admission & Inscription définitive',
    description:
      'Finalisez votre inscription administrative et intégrez le campus Point E ou la plateforme de formation à distance.',
  },
];

export const REQUIRED_DOCUMENTS = {
  licence: [
    "Lettre de demande d'inscription adressée au Directeur des Études",
    'Copies légalisées du Baccalauréat (ou attestation de réussite) et relevés de notes',
    'Extrait de naissance datant de moins de 3 mois',
    "Copie de la Carte Nationale d'Identité (ou passeport pour les étudiants internationaux)",
    'Photos d’identité récentes au format réglementaire',
  ],
  master: [
    "Lettre de demande d'inscription adressée au Directeur des Études",
    'Copies légalisées du diplôme de Licence (Bac+3) et des relevés de notes L1, L2 et L3',
    'Curriculum Vitae détaillé et lettre de motivation précisant le projet professionnel',
    'Extrait de naissance et copie de la CNI (ou passeport pour les internationaux)',
    'Photos d’identité récentes au format réglementaire',
  ],
};

export const ESTM_SERVICES = [
  'Service Admission-Inscription',
  'Direction des Études',
  'Direction de la Formation continue',
  'Service Scolarité',
  'Service des relations internationales',
  'Service Partenariats entreprises',
  'Service Communication-développement',
];

export const CONTACT_INFO = {
  address: 'Avenue Cheikh Anta Diop, Point E (en face de l’Hôpital Fann)',
  poBox: 'BP 5549 Dakar-Fann, Dakar, Sénégal',
  phones: ['+221 33 825 28 89', '+221 71 062 00 55', '+221 71 062 00 48'],
  whatsapp: '+221 77 351 38 07',
  whatsappHref: 'https://wa.me/221773513807',
  emails: ['inscription@estm.edu.sn', 'estm@estm.edu.sn'],
  portalUrl: 'https://candidat.estm.sn',
  openCampusUrl: 'https://opencampus.estm.sn/',
  officialSite: 'https://www.estm.sn',
  facebookUrl: 'https://www.facebook.com/EstmSN/',
};
