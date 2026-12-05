export type Language = 'en' | 'es';

export type ArticleCategory = 'biomechanics' | 'scaling' | 'development';

export interface ArticleReference {
  authors: string;
  year?: string;
  title: string;
  publication: string;
}

export interface ArticleData {
  id: string;
  slug: string;
  category: ArticleCategory;
  categoryLabel: { en: string; es: string };
  readTimeMinutes: number;
  title: { en: string; es: string };
  date: { en: string; es: string };
  authorLine: { en: string; es: string };
  excerpt: { en: string; es: string };
  references: ArticleReference[];
}

export const MIAMI_OPEN_IMG = '/images/miamiopen.jpg';
export const BIG4_IMG = '/images/big4.jpeg';
export const CAJA_MAGICA_IMG = '/images/caja-magica.jpeg';

export const UI_TEXT = {
  en: {
    brandName: 'Gabriel Vasquez',
    underConstruction: 'Website is still under construction',
    heroKicker: 'Tennis Coaching · Biomechanics · Web Tools',
    heroTitlePrefix: 'Welcome to my ',
    heroTitleAccent: 'Tennis Portfolio',
    heroSubtitle:
      'Articles on tennis movement and player development, along with practical web tools I built for scoring matches, running tournaments, and managing courts.',
    aboutMeBtn: 'LinkedIn',
    readBlogBtn: 'Read Blog',
    tennisToolsBtn: 'Tennis Tools',
    galleryBtn: 'Gallery',
    exploreBelow: 'Explore Below',
    backToPortfolio: '← Back to Portfolio',
    returnToPortfolio: 'Return to Portfolio',
    backToBlog: '← Back to Blog',
    backToTools: '← Back to Tools',
    blogBannerTitle: 'Tennis Articles',
    blogSearchPlaceholder: 'Search articles by topic or keyword...',
    blogAllTopics: 'All Topics',
    blogNoResults: 'No articles match your search.',
    readTimeSuffix: 'min read',
    copyLink: 'Copy Link',
    linkCopied: 'Copied',
    previousArticle: 'Previous Article',
    nextArticle: 'Next Article',
    continueReading: 'More Articles',
    toolsTitle: 'Tennis Tools',
    toolsSubtitle:
      'Web tools I built to score matches, organize brackets and leagues, and keep track of academy schedules and players.',
    scorekeeperTitle: 'Scorekeeper Pro',
    scorekeeperDesc:
      'Live match scoring app with momentum charts and downloadable reports. Pick quick 1-tap scoring or detailed shot tracking.',
    simpleMvpBtn: 'Simple MVP',
    advancedStatsBtn: 'Advanced Stats',
    leagueOrganizerTitle: 'League & Tournament Organizer',
    leagueOrganizerDesc:
      'Build knockout brackets or round-robin leagues, verify scores with a 4-digit PIN, and keep standings updated automatically.',
    launchLeagueBtn: 'Open Organizer',
    academyManagerTitle: 'Academy Manager',
    academyManagerDesc:
      'Keep track of court assignments, player attendance, new student sign-ups, and 1–10 skill ratings in one place.',
    launchAcademyBtn: 'Open Manager',
    underDevelopmentBtn: 'Under Construction',
    referencesHeading: 'References',
    copyright: '© 2026 Gabriel Vasquez. All rights reserved.',
    langToggleLabel: 'ES · Español',
    navHome: 'Home',
    navBlog: 'Blog',
    navTools: 'Tools',
    navGallery: 'Gallery',
    galleryTitle: 'Photo Gallery',
    gallerySubtitle:
      'A collection of tennis photos from major stadiums, practice courts, and memorable moments around the tour.',
    allPhotos: 'All Photos',
    galleryReturnBtn: 'Return to Portfolio',
    // Home page sections
    aboutKicker: 'ABOUT ME',
    aboutHeading: 'Combining on-court coaching with simple, useful software.',
    aboutBody:
      'I study how tennis players move, learn, and make decisions during a match. Here I share practical coaching articles backed by sport science, plus lightweight web tools you can actually use on court.',
    aboutLinkedInCta: 'Connect on LinkedIn',
    featuredResearchKicker: 'LATEST WRITING',
    featuredResearchHeading: 'Recent Articles',
    viewAllArticles: 'View All Articles',
    toolsPreviewKicker: 'TENNIS TOOLS',
    toolsPreviewHeading: 'Made for the Court',
    viewToolsHub: 'See All Tools'
  },
  es: {
    brandName: 'Gabriel Vasquez',
    underConstruction: 'El sitio web sigue en construcción',
    heroKicker: 'Entrenamiento · Biomecánica · Herramientas Web',
    heroTitlePrefix: 'Bienvenido a mi ',
    heroTitleAccent: 'Portafolio de Tenis',
    heroSubtitle:
      'Artículos sobre movimiento y desarrollo de jugadores, junto con herramientas web prácticas para llevar marcadores, organizar torneos y gestionar canchas.',
    aboutMeBtn: 'LinkedIn',
    readBlogBtn: 'Leer Blog',
    tennisToolsBtn: 'Herramientas',
    galleryBtn: 'Galería',
    exploreBelow: 'Explorar',
    backToPortfolio: '← Volver al Portafolio',
    returnToPortfolio: 'Volver al Portafolio',
    backToBlog: '← Volver al Blog',
    backToTools: '← Volver a Herramientas',
    blogBannerTitle: 'Artículos de Tenis',
    blogSearchPlaceholder: 'Buscar artículos por tema o palabra clave...',
    blogAllTopics: 'Todos los Temas',
    blogNoResults: 'No se encontraron artículos con esa búsqueda.',
    readTimeSuffix: 'min de lectura',
    copyLink: 'Copiar Enlace',
    linkCopied: 'Copiado',
    previousArticle: 'Artículo Anterior',
    nextArticle: 'Siguiente Artículo',
    continueReading: 'Más Artículos',
    toolsTitle: 'Herramientas de Tenis',
    toolsSubtitle:
      'Herramientas web que creé para llevar marcadores en vivo, armar cuadros y ligas, y organizar horarios y alumnos de academia.',
    scorekeeperTitle: 'Scorekeeper Pro',
    scorekeeperDesc:
      'Aplicación para llevar el marcador punto por punto con gráficos y reportes descargables. Elige entre modo rápido o estadísticas detalladas.',
    simpleMvpBtn: 'MVP Simple',
    advancedStatsBtn: 'Estadísticas Avanzadas',
    leagueOrganizerTitle: 'Organizador de Ligas y Torneos',
    leagueOrganizerDesc:
      'Crea cuadros de eliminación directa o ligas todos contra todos, confirma marcadores con un PIN de 4 dígitos y actualiza tablas al instante.',
    launchLeagueBtn: 'Abrir Organizador',
    academyManagerTitle: 'Gestor de Academia',
    academyManagerDesc:
      'Organiza canchas, toma asistencia en vivo, registra nuevos alumnos y evalúa habilidades del 1 al 10 desde un solo lugar.',
    launchAcademyBtn: 'Abrir Gestor',
    underDevelopmentBtn: 'En Construcción',
    referencesHeading: 'Referencias',
    copyright: '© 2026 Gabriel Vasquez. Todos los derechos reservados.',
    langToggleLabel: 'EN · English',
    navHome: 'Inicio',
    navBlog: 'Artículos',
    navTools: 'Herramientas',
    navGallery: 'Galería',
    galleryTitle: 'Galería de Fotos',
    gallerySubtitle:
      'Fotos de estadios de tenis, sesiones de práctica y momentos especiales del circuito.',
    allPhotos: 'Todas las Fotos',
    galleryReturnBtn: 'Volver al Portafolio',
    // Home page sections
    aboutKicker: 'SOBRE MÍ',
    aboutHeading: 'Uniendo el entrenamiento en cancha con software práctico.',
    aboutBody:
      'Estudio cómo se mueven, aprenden y deciden los jugadores durante un partido. Aquí comparto artículos prácticos respaldados por ciencia del deporte y herramientas web simples pensadas para usar en cancha.',
    aboutLinkedInCta: 'Conectar en LinkedIn',
    featuredResearchKicker: 'LO MÁS RECIENTE',
    featuredResearchHeading: 'Artículos Recientes',
    viewAllArticles: 'Ver Todos los Artículos',
    toolsPreviewKicker: 'HERRAMIENTAS DE TENIS',
    toolsPreviewHeading: 'Hechas para la Cancha',
    viewToolsHub: 'Ver Herramientas'
  }
};

export const ARTICLES: ArticleData[] = [
  {
    id: 'split-step-misconception',
    slug: 'split-step-misconception',
    category: 'biomechanics',
    categoryLabel: {
      en: 'Biomechanics',
      es: 'Biomecánica'
    },
    readTimeMinutes: 5,
    title: {
      en: 'Beyond the Metronome: Why Modern Tennis Has Outgrown the "Bounce-Hit" Drill',
      es: 'Más Allá del Metrónomo: Por Qué el Tenis Moderno Superó el Ejercicio "Bote-Golpe"'
    },
    date: {
      en: 'June 26, 2026',
      es: '26 de junio de 2026'
    },
    authorLine: {
      en: 'By Gabriel Vasquez · Published June 26, 2026',
      es: 'Por Gabriel Vasquez · Publicado el 26 de junio de 2026'
    },
    excerpt: {
      en: 'For decades, coaches have used the "Bounce-Hit" drill to teach tracking and rhythm. With how fast the ball travels today, sport science shows why treating footwork like a fixed metronome can actually slow you down.',
      es: 'Durante años, los entrenadores han usado el ejercicio "Bote-Golpe" para enseñar ritmo y seguimiento visual. Con la velocidad actual del juego, la ciencia del deporte muestra por qué moverse como un metrónomo fijo puede frenarte.'
    },
    references: [
      {
        authors: 'International Tennis Performance Association (ITPA).',
        title: 'Tennis Performance Trainer (TPT) Certification Manual',
        publication: 'Section 5.9: "Split Step Misconception" (Biomechanical Frameworks for Advanced Agility and Movement Efficiency).'
      },
      {
        authors: 'Nieminen, V., et al.',
        year: '2014',
        title: '"Effects of neuromuscular function and split step on reaction speed in the simulated tennis response."',
        publication: 'European Journal of Sports Science, Vol. 14, No. 4, 318-326.'
      }
    ]
  },
  {
    id: 'slower-tennis-balls',
    slug: 'slower-tennis-balls',
    category: 'scaling',
    categoryLabel: {
      en: 'Ball Progression',
      es: 'Progresión de Pelotas'
    },
    readTimeMinutes: 6,
    title: {
      en: 'Why Slower Tennis Balls Are Not Just for Kids',
      es: 'Por Qué las Pelotas de Tenis Más Lentas No Son Solo para Niños'
    },
    date: {
      en: 'June 21, 2026',
      es: '21 de junio de 2026'
    },
    authorLine: {
      en: 'By Gabriel Vasquez · Published June 21, 2026',
      es: 'Por Gabriel Vasquez · Publicado el 21 de junio de 2026'
    },
    excerpt: {
      en: 'When players see red, orange, or green dot balls, most assume they are only for kids. In reality, slower balls are one of the best ways for adults and developing players to build cleaner strokes.',
      es: 'Cuando muchos ven pelotas rojas, naranjas o verdes, piensan que son solo para niños. En realidad, las pelotas más lentas son una de las mejores formas de mejorar la técnica a cualquier edad.'
    },
    references: [
      {
        authors: 'Kachel, K., Buszard, T., & Farrow, D.',
        year: '2014',
        title: 'The effect of modified tennis balls on baseline rally success and technical proficiency in adult introductory players.',
        publication: 'International Journal of Sports Science & Coaching, 9(5), 1145-1154.'
      },
      {
        authors: 'Fitzpatrick, A., Davids, K., & Stone, J. A.',
        year: '2017',
        title: 'Effects of scaling equipment on tennis performance and task completion in children and adults.',
        publication: 'Journal of Sports Sciences, 35(19), 1951-1958.'
      }
    ]
  },
  {
    id: 'faster-tennis-balls',
    slug: 'faster-tennis-balls',
    category: 'scaling',
    categoryLabel: {
      en: 'Ball Progression',
      es: 'Progresión de Pelotas'
    },
    readTimeMinutes: 6,
    title: {
      en: 'When Is a Player Ready to Use Faster Tennis Balls?',
      es: '¿Cuándo Está Listo un Jugador para Usar Pelotas Más Rápidas?'
    },
    date: {
      en: 'June 3, 2026',
      es: '3 de junio de 2026'
    },
    authorLine: {
      en: 'By Gabriel Vasquez · Published June 3, 2026',
      es: 'Por Gabriel Vasquez · Publicado el 3 de junio de 2026'
    },
    excerpt: {
      en: 'Many players move up to faster balls just because they hit a certain age. A better approach is looking at control, balance, and comfort in real rallies.',
      es: 'Muchos jugadores pasan a pelotas más rápidas solo por cumplir cierta edad. Lo correcto es fijarse en el control, el equilibrio y la comodidad en peloteos reales.'
    },
    references: [
      {
        authors: 'International Tennis Federation (ITF).',
        year: '2012',
        title: 'ITF Play and Stay Campaign Guidelines: Architectural Rules for Under-10 Tennis Competitions.',
        publication: 'ITF Coaching & Sport Science.'
      },
      {
        authors: 'Buszard, T., Farrow, D., Reid, M., & Masters, R. S.',
        year: '2014',
        title: "Scaling the equipment and play environment in children's sport to improve implicit learning.",
        publication: 'Nonlinear Dynamics, Psychology, and Life Sciences, 18(2), 213-232.'
      }
    ]
  },
  {
    id: 'importance-of-repetition',
    slug: 'importance-of-repetition',
    category: 'development',
    categoryLabel: {
      en: 'Player Development',
      es: 'Desarrollo de Jugadores'
    },
    readTimeMinutes: 5,
    title: {
      en: 'The Importance of Repetition in Sports and Learning',
      es: 'La Importancia de la Repetición en el Deporte y el Aprendizaje'
    },
    date: {
      en: 'April 28, 2026',
      es: '28 de abril de 2026'
    },
    authorLine: {
      en: 'By Gabriel Vasquez · Published April 28, 2026',
      es: 'Por Gabriel Vasquez · Publicado el 28 de abril de 2026'
    },
    excerpt: {
      en: 'Repetition is at the heart of getting better, both on the court and in school. Here is why consistent, focused practice builds skills that hold up under pressure.',
      es: 'La repetición es la base para mejorar, tanto en la cancha como en los estudios. Aquí explico por qué practicar con constancia y enfoque construye habilidades sólidas bajo presión.'
    },
    references: [
      {
        authors: 'Draganski, B., Gaser, C., Busch, V., Schuierer, G., Bogdahn, U., & May, A.',
        year: '2004',
        title: 'Neuroplasticity: Changes in grey matter induced by training.',
        publication: 'Nature, 427(6972), 311-312.'
      },
      {
        authors: 'Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C.',
        year: '1993',
        title: 'The role of deliberate practice in the acquisition of expert performance.',
        publication: 'Psychological Review, 100(3), 363-406.'
      }
    ]
  },
  {
    id: 'color-of-competition',
    slug: 'color-of-competition',
    category: 'scaling',
    categoryLabel: {
      en: 'Ball Progression',
      es: 'Progresión de Pelotas'
    },
    readTimeMinutes: 7,
    title: {
      en: 'The Colors of Competition: Court Sizes, Ball Progressions, and Real Skill Growth',
      es: 'Los Colores de la Competición: Tamaños de Cancha, Pelotas y Progreso Real'
    },
    date: {
      en: 'February 11, 2026',
      es: '11 de febrero de 2026'
    },
    authorLine: {
      en: 'By Gabriel Vasquez · Published February 11, 2026',
      es: 'Por Gabriel Vasquez · Publicado el 11 de febrero de 2026'
    },
    excerpt: {
      en: 'At first glance, red, orange, and green courts can look confusing. Here is how court sizes and ball speeds fit together—and why progression should follow skill, not age.',
      es: 'A primera vista, las canchas rojas, naranjas y verdes pueden parecer confusas. Aquí te muestro cómo encajan el tamaño de cancha y la velocidad de la pelota, y por qué avanzar depende del nivel y no de la edad.'
    },
    references: [
      {
        authors: 'International Tennis Federation (ITF).',
        year: '2012',
        title: 'Rules of Tennis - Appendix VII: Official Specifications for Stage 1, 2, and 3 Slower Balls.',
        publication: 'ITF Technical Publications.'
      },
      {
        authors: 'United States Tennis Association (USTA).',
        year: '2016',
        title: 'Junior Red, Orange, and Green Ball Tennis Regulations & Court Formatting Layouts.',
        publication: 'USTA Player Development.'
      },
      {
        authors: 'Buszard, T., Farrow, D., Reid, M., & Masters, R. S.',
        year: '2014',
        title: "Scaling the equipment and play environment in children's sport to improve implicit learning.",
        publication: 'Nonlinear Dynamics, Psychology, and Life Sciences, 18(2), 213-232.'
      }
    ]
  }
];
