import { Article, RadioProgram } from '../types';

export const DEFAULT_PLAYER_IMAGE =
  '/src/assets/images/player_studio_hero_1797619699737.jpg';

export const PRESET_COVERS = [
  {
    label: 'Studio Radio Sidi Maârouf',
    url: '/src/assets/images/player_studio_hero_1797619699737.jpg',
  },
  {
    label: 'Stade en soirée',
    url: '/src/assets/images/article_football_stadium_1797619698681.jpg',
  },
  {
    label: 'Tramway de Casablanca',
    url: '/src/assets/images/article_casablanca_tram_1797619700276.jpg',
  },
  {
    label: 'Ballon sur pelouse',
    url: '/src/assets/images/article_atlas_tactics_1797619700386.jpg',
  },
  {
    label: 'Quartier d’affaires Sidi Maârouf',
    url: '/src/assets/images/article_business_district_1797619700640.jpg',
  },
  {
    label: 'Terrain de quartier',
    url: '/src/assets/images/article_local_sports_1797619700373.jpg',
  },
];

export const RADIO_PROGRAMS: RadioProgram[] = [
  {
    id: 'matinale',
    timeRange: '07h00 – 10h00',
    startHour: 7,
    endHour: 10,
    title: 'La Matinale de Sidi Maârouf',
    host: 'Karim El Fassi',
    category: 'Information',
    description:
      'Trafic, météo, titres du jour et dossiers locaux pour bien démarrer la journée à Casablanca.',
  },
  {
    id: 'journal-midi',
    timeRange: '12h30 – 14h00',
    startHour: 12,
    endHour: 14,
    title: 'Le Journal du Midi',
    host: 'Salma Benali',
    category: 'Actualités',
    description:
      'Synthèse nationale et régionale, économie casablancaise et reportages de terrain.',
  },
  {
    id: 'sport-maroc',
    timeRange: '18h00 – 20h00',
    startHour: 18,
    endHour: 20,
    title: '100 % Sport Maroc',
    host: 'Youssef Amrani',
    category: 'Sport',
    description:
      'Botola Pro, Lions de l’Atlas, avant-matchs, réactions des entraîneurs et débats d’experts.',
  },
  {
    id: 'debat-soir',
    timeRange: '21h00 – 23h00',
    startHour: 21,
    endHour: 23,
    title: 'Le Grand Débat',
    host: 'Nadia Chraibi',
    category: 'Débat & Société',
    description:
      'Échanges ouverts avec les auditeurs sur le sport, la culture et la vie de quartier.',
  },
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'botola-pro-nouvelle-dynamique',
    slug: 'football-marocain-dynamique-botola-pro-saison',
    title:
      'Football marocain : ce que révèle la nouvelle dynamique de la Botola Pro cette saison',
    category: 'Sport',
    excerpt:
      'Intensité athlétique, éclosion des jeunes formés localement et ferveur dans les tribunes de Casablanca : décryptage d’un championnat en pleine transformation.',
    content: [
      'Jamais les débats d’après-match n’ont été aussi animés autour des terrains et sur l’antenne de Radio Sidi Maârouf. Cette saison de Botola Pro confirme une évolution de fond : les équipes misent davantage sur la transition rapide, le pressing coordonné et la valorisation de leurs centres de formation.',
      'À Casablanca comme dans les autres grandes places du football national, la présence de jeunes joueurs issus des catégories U19 et U23 change la lecture tactique des rencontres. Leur mobilité permet aux entraîneurs d’alterner plus facilement entre un bloc médian discipliné et des projections verticales dès la récupération du ballon.',
      'L’affluence dans les stades suit la même tendance. Les déplacements populaires et la qualité des ambiances rappellent combien le championnat domestique reste un pilier de la culture sportive marocaine. Pour les clubs engagés sur plusieurs tableaux, la gestion des effectifs et la récupération physique deviennent déterminantes à l’approche des phases décisives.',
      'Chaque soir dans « 100 % Sport Maroc », notre rédaction revient sur les faits marquants de la journée, les statistiques clés et la parole des acteurs du ballon rond. L’objectif demeure le même : proposer une analyse claire, documentée et accessible à tous les passionnés.',
    ],
    pullQuote:
      '« La Botola Pro gagne en rythme parce que les clubs font enfin confiance à leurs jeunes pour accélérer le jeu. »',
    author: 'Youssef Amrani',
    publishedAt: '2026-12-18',
    readTimeMinutes: 4,
    imageUrl: '/src/assets/images/article_football_stadium_1797619698681.jpg',
    imageCaption: 'Ambiance de match en soirée avant le coup d’envoi au Maroc.',
    imageAlt: 'Stade de football marocain illuminé en soirée avant le match',
    seoDescription:
      'Analyse complète de la nouvelle dynamique de la Botola Pro : tactique, jeunes talents de Casablanca et enjeux de la saison sur Radio Sidi Maârouf.',
    keywords: [
      'Botola Pro',
      'football marocain',
      'Casablanca sport',
      'Radio Sidi Maârouf',
      'analyse match Maroc',
    ],
    featured: true,
  },
  {
    id: 'sidi-maarouf-mobilite-durable',
    slug: 'sidi-maarouf-mobilite-durable-tramway-casablanca',
    title:
      'Sidi Maârouf à l’heure de la mobilité durable : nouveaux axes et quotidien des usagers',
    category: 'Casablanca',
    excerpt:
      'Entre correspondances tramway-bus, flux domicile-travail et aménagements piétons, comment se redessinent les déplacements au sud de Casablanca.',
    content: [
      'Carrefour stratégique entre les quartiers résidentiels, les zones universitaires et les pôles tertiaires, Sidi Maârouf concentre chaque jour des dizaines de milliers de trajets. La fluidité des déplacements figure donc parmi les préoccupations prioritaires des auditeurs de Radio Sidi Maârouf.',
      'L’extension des liaisons de transport en commun et la meilleure articulation entre lignes de tramway et bus à haut niveau de service offrent de nouvelles alternatives à la voiture individuelle aux heures de pointe. Pour de nombreux salariés et étudiants, le gain de prévisibilité compte autant que le temps de parcours lui-même.',
      'Les riverains insistent toutefois sur les derniers centaines de mètres : éclairage public, continuité des trottoirs, traversées sécurisées et stationnement organisé autour des stations restent des sujets suivis de près par la rédaction.',
      'Nous continuons de relayer chaque matin les informations pratiques sur la circulation et les retours d’expérience des habitants dans « La Matinale de Sidi Maârouf ».',
    ],
    pullQuote:
      '« Pour les usagers, une mobilité réussie commence par des horaires fiables et des cheminements sûrs autour des stations. »',
    author: 'Salma Benali',
    publishedAt: '2026-12-17',
    readTimeMinutes: 3,
    imageUrl: '/src/assets/images/article_casablanca_tram_1797619700276.jpg',
    imageCaption: 'Un tramway moderne circulant le long d’un grand boulevard casablancais.',
    imageAlt: 'Tramway rouge moderne sur un boulevard ensoleillé de Casablanca',
    seoDescription:
      'Point complet sur la mobilité, le tramway et les déplacements à Sidi Maârouf, Casablanca. Suivez l’info trafic en direct sur Radio Sidi Maârouf.',
    keywords: [
      'Sidi Maârouf',
      'tramway Casablanca',
      'mobilité Casablanca',
      'info trafic Sidi Maârouf',
      'actualités locales Casablanca',
    ],
  },
  {
    id: 'lions-atlas-enjeux-tactiques',
    slug: 'lions-atlas-enjeux-tactiques-echeances-continentales',
    title:
      'Lions de l’Atlas : les enjeux tactiques avant les prochaines échéances continentales',
    category: 'Sport',
    excerpt:
      'Animation sur les côtés, maîtrise des temps faibles et profondeur de banc : tour d’horizon des chantiers majeurs de la sélection marocaine.',
    content: [
      'À l’approche des prochains rendez-vous internationaux, la sélection marocaine aborde un cycle exigeant où la régularité et l’adaptabilité tactique feront la différence face à des adversaires regroupés.',
      'La première clé réside dans la capacité à déstabiliser un bloc bas sans déséquilibrer la structure défensive. Les combinaisons entre latéraux et ailiers, associées à la qualité de frappe hors de la surface, offrent des solutions précieuses lorsque les espaces se referment dans l’axe.',
      'Autre élément suivi par nos chroniqueurs : l’intégration progressive des nouveaux profils appelés en sélection. Disposer de joueurs capables d’élever le niveau d’intensité en seconde période transforme souvent l’issue des matchs à élimination directe.',
      'Retrouvez nos avant-matchs, compositions probables et analyses en direct sur Radio Sidi Maârouf dès 18h00.',
    ],
    pullQuote:
      '« La profondeur de banc est devenue l’arme la plus décisive du football international moderne. »',
    author: 'Youssef Amrani',
    publishedAt: '2026-12-16',
    readTimeMinutes: 3,
    imageUrl: '/src/assets/images/article_atlas_tactics_1797619700386.jpg',
    imageCaption: 'Séance d’entraînement et préparation tactique à la lumière de fin de journée.',
    imageAlt: 'Ballon de football posé sur la pelouse d’un stade au coucher du soleil',
    seoDescription:
      'Décryptage tactique des Lions de l’Atlas avant les prochaines compétitions continentales : milieux, côtés et profondeur de banc.',
    keywords: [
      'Lions de l’Atlas',
      'équipe du Maroc',
      'football africain',
      'tactique football',
      'radio sportive Maroc',
    ],
  },
  {
    id: 'sidi-maarouf-pole-innovation',
    slug: 'economie-casablanca-sidi-maarouf-pole-innovation',
    title:
      'Économie à Casablanca : Sidi Maârouf confirme son rôle de pôle technologique et d’affaires',
    category: 'Actualités',
    excerpt:
      'Entreprises de services numériques, centres de recherche et jeunes pousses : le quartier attire de nouvelles compétences et dynamise l’emploi local.',
    content: [
      'En une décennie, Sidi Maârouf est passé d’une zone périphérique en expansion à l’un des principaux moteurs économiques du Grand Casablanca. Les parcs tertiaires et immeubles contemporains accueillent aujourd’hui un écosystème dense mêlant grands groupes, cabinets de conseil et jeunes entreprises innovantes.',
      'Cette concentration crée des passerelles concrètes avec les écoles d’ingénieurs et campus voisins, facilitant l’insertion professionnelle des jeunes diplômés dans les métiers du numérique, de la finance et de la relation client.',
      'Au-delà des bureaux, le quartier développe progressivement une offre de services de proximité : restauration, salles de sport, espaces de coworking et initiatives culturelles qui prolongent la vie du secteur bien après la fermeture des bureaux.',
      'La rédaction économique de Radio Sidi Maârouf donne chaque semaine la parole aux entrepreneurs et salariés qui façonnent cette transformation.',
    ],
    author: 'Karim El Fassi',
    publishedAt: '2026-12-15',
    readTimeMinutes: 3,
    imageUrl: '/src/assets/images/article_business_district_1797619700640.jpg',
    imageCaption: 'Perspective d’un pôle d’affaires moderne inspiré de Sidi Maârouf à Casablanca.',
    imageAlt: 'Quartier d’affaires moderne avec immeubles vitrés et palmiers à Casablanca',
    seoDescription:
      'Comment Sidi Maârouf s’impose comme un pôle d’affaires et d’innovation majeur à Casablanca : emploi, numérique et vie économique.',
    keywords: [
      'économie Casablanca',
      'Sidi Maârouf entreprises',
      'emploi Casablanca',
      'quartier d’affaires Maroc',
      'actualités Casablanca',
    ],
  },
  {
    id: 'sport-de-proximite-quartiers',
    slug: 'sport-de-proximite-terrains-quartier-casablanca-jeunes',
    title:
      'Sport de proximité : comment les terrains de quartier forment les talents de demain',
    category: 'Sport',
    excerpt:
      'Tournois inter-quartiers, encadrement associatif et éducateurs bénévoles : plongée dans le vivier sportif populaire du sud de Casablanca.',
    content: [
      'Avant les projecteurs des grands stades, l’apprentissage du jeu commence presque toujours sur les terrains de proximité. À Sidi Maârouf et dans les arrondissements voisins, les tournois de fin de journée et du week-end rassemblent des centaines de jeunes passionnés.',
      'Derrière l’aspect récréatif, le rôle des associations sportives locales est fondamental. Elles transmettent la discipline collective, le respect de l’arbitrage et l’équilibre entre études et pratique sportive.',
      'Plusieurs anciens joueurs devenus éducateurs soulignent l’importance de maintenir des créneaux accessibles et bien éclairés afin d’offrir aux plus jeunes un cadre sain tout au long de l’année.',
      'Radio Sidi Maârouf suit régulièrement les compétitions amateurs et ouvre son micro aux clubs formateurs de la ville.',
    ],
    author: 'Nadia Chraibi',
    publishedAt: '2026-12-14',
    readTimeMinutes: 3,
    imageUrl: '/src/assets/images/article_local_sports_1797619700373.jpg',
    imageCaption: 'Entraînement de jeunes joueurs en fin d’après-midi sur un terrain de quartier.',
    imageAlt: 'Jeunes jouant au football sur un terrain de quartier au coucher du soleil au Maroc',
    seoDescription:
      'Reportage sur le sport de proximité à Sidi Maârouf et Casablanca : terrains de quartier, associations et formation des jeunes.',
    keywords: [
      'sport de proximité Casablanca',
      'football jeunes Maroc',
      'associations sportives Sidi Maârouf',
      'reportage local',
    ],
  },
  {
    id: 'entretien-radio-locale-numerique',
    slug: 'entretien-radio-locale-ere-numerique-voix-proximite',
    title:
      'Entretien : la radio locale à l’ère du numérique, pourquoi la proximité reste irremplaçable',
    category: 'Interviews',
    excerpt:
      'Écoute sur smartphone, flux direct accessible partout et lien humain avec les auditeurs : retour sur l’identité de la radio de quartier moderne.',
    content: [
      'À l’heure où les flux d’informations se multiplient sur les réseaux sociaux, la radio locale conserve un atout singulier : la confiance bâtie dans le temps grâce à une voix familière et vérifiée.',
      'Grâce à la diffusion en direct sur internet, un habitant de Sidi Maârouf peut désormais suivre son émission matinale aussi bien depuis son domicile qu’en déplacement professionnel ou à l’étranger. La radio franchit les frontières géographiques tout en gardant un ancrage local très fort.',
      'La combinaison de l’audio en direct et d’articles écrits clairs permet aussi aux auditeurs de retrouver les informations essentielles, d’approfondir un sujet sportif et de partager facilement un reportage autour d’eux.',
      'Chez Radio Sidi Maârouf, chaque édition est pensée pour informer sans précipitation, donner la parole aux habitants et faire vivre le sport avec passion et mesure.',
    ],
    pullQuote:
      '« La radio en ligne réunit le meilleur des deux mondes : la chaleur du direct et la liberté d’écoute sur mobile. »',
    author: 'Karim El Fassi',
    publishedAt: '2026-12-13',
    readTimeMinutes: 3,
    seoDescription:
      'Interview sur l’avenir de la radio locale en ligne au Maroc : proximité, mobile et complémentarité entre direct audio et articles.',
    keywords: [
      'radio locale Maroc',
      'écouter radio en ligne',
      'Radio Sidi Maârouf direct',
      'journalisme de proximité',
    ],
    coverTone: 'crimson',
  },
  {
    id: 'disciplines-qui-montent-maroc',
    slug: 'basketball-athletisme-handball-disciplines-montantes-maroc',
    title:
      'Basketball, athlétisme et handball : les disciplines collectives qui gagnent du terrain au Maroc',
    category: 'Sport',
    excerpt:
      'Au-delà du football, le sport marocain diversifie ses succès et attire un public de plus en plus nombreux dans les salles et sur les pistes.',
    content: [
      'Si le football occupe naturellement la première place dans les conversations, les autres disciplines sportives connaissent une belle vitalité à Casablanca et dans les principales villes du Royaume.',
      'Le basketball en salle séduit une nouvelle génération de supporters grâce à des rencontres serrées et rythmées. Le handball continue de s’appuyer sur des clubs historiques engagés dans les compétitions africaines, tandis que l’athlétisme et le demi-fond préparent la relève.',
      'Dans notre grille hebdomadaire, Radio Sidi Maârouf consacre une place régulière aux sports de salle, aux courses urbaines et aux performances des athlètes régionaux.',
    ],
    author: 'Youssef Amrani',
    publishedAt: '2026-12-12',
    readTimeMinutes: 2,
    seoDescription:
      'Panorama du basketball, handball et athlétisme au Maroc : résultats, clubs de Casablanca et couverture sportive sur Radio Sidi Maârouf.',
    keywords: [
      'basketball Maroc',
      'handball Maroc',
      'athlétisme Casablanca',
      'omnisports Maroc',
      'Radio Sidi Maârouf',
    ],
    coverTone: 'slate',
  },
  {
    id: 'vie-quartier-initiatives-citoyennes',
    slug: 'vie-de-quartier-sidi-maarouf-initiatives-culturelles-citoyennes',
    title:
      'Vie de quartier à Sidi Maârouf : initiatives culturelles, lecture et rendez-vous citoyens',
    category: 'Casablanca',
    excerpt:
      'Ateliers pour les enfants, conférences de quartier et actions solidaires : les rendez-vous qui renforcent le lien social à Casablanca.',
    content: [
      'Sidi Maârouf se distingue aussi par l’énergie de ses habitants et de ses collectifs associatifs. Tout au long de l’année, des rencontres culturelles, ateliers de lecture et campagnes citoyennes animent les espaces publics et les centres de proximité.',
      'Ces initiatives favorisent la rencontre entre générations et offrent aux familles des activités accessibles près de chez elles. Qu’il s’agisse de sensibilisation environnementale, de soutien scolaire ou d’événements sportifs solidaires, la mobilisation locale mérite d’être racontée.',
      'Vous organisez un événement à Sidi Maârouf ou dans les environs ? Publiez votre annonce ou contactez notre rédaction pour la relayer à l’antenne.',
    ],
    author: 'Salma Benali',
    publishedAt: '2026-12-11',
    readTimeMinutes: 2,
    seoDescription:
      'Découvrez les initiatives culturelles, associatives et citoyennes qui animent le quartier de Sidi Maârouf à Casablanca.',
    keywords: [
      'vie de quartier Sidi Maârouf',
      'culture Casablanca',
      'associations Casablanca',
      'événements Sidi Maârouf',
    ],
    coverTone: 'stone',
  },
];
