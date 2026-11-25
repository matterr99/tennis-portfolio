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
    heroKicker: 'Tennis Performance · Biomechanics · Software',
    heroTitlePrefix: 'Welcome to my ',
    heroTitleAccent: 'Tennis Portfolio',
    heroSubtitle:
      'Serving up peer-referenced biomechanics research, player development essays, and interactive on-court telemetry & tournament tools.',
    aboutMeBtn: 'LinkedIn',
    readBlogBtn: 'Read Blog',
    tennisToolsBtn: 'Tennis Tools',
    galleryBtn: 'Gallery',
    exploreBelow: 'Explore Portfolio',
    backToPortfolio: '← Back to Portfolio',
    returnToPortfolio: 'Return to Portfolio',
    backToBlog: '← Back to Blog',
    backToTools: '← Back to Tools',
    blogBannerTitle: 'Tennis Articles',
    blogSearchPlaceholder: 'Search articles by topic or keyword...',
    blogAllTopics: 'All Topics',
    blogNoResults: 'No articles match your current filter.',
    readTimeSuffix: 'min read',
    copyLink: 'Copy Link',
    linkCopied: 'Link Copied',
    previousArticle: 'Previous Article',
    nextArticle: 'Next Article',
    continueReading: 'Continue Reading',
    toolsTitle: 'Tennis Tools Hub',
    toolsSubtitle:
      'Interactive web tools built to track live match telemetry, run tournament draws and league standings, and coordinate academy operations.',
    scorekeeperTitle: 'Scorekeeper Pro',
    scorekeeperDesc:
      'Umpire-side match tracking app with live momentum charts and CSV export. Choose between 1-tap MVP logging or full stroke telemetry.',
    simpleMvpBtn: 'Simple MVP',
    advancedStatsBtn: 'Advanced Stats',
    leagueOrganizerTitle: 'League & Tournament Engine',
    leagueOrganizerDesc:
      'Generate single-elimination brackets or round-robin leagues, manage 4-digit match verification PINs, and compute live standings.',
    launchLeagueBtn: 'Launch Engine',
    academyManagerTitle: 'Academy Operations Manager',
    academyManagerDesc:
      'Coordinate court assignments, live player check-in rosters, student intake forms, and interactive 1–10 technical skill evaluations.',
    launchAcademyBtn: 'Launch Manager',
    underDevelopmentBtn: 'Under Construction',
    referencesHeading: 'References',
    copyright: '© 2026 Gabriel Vasquez. All rights reserved.',
    langToggleLabel: 'ES · Español',
    navHome: 'Home',
    navBlog: 'Blog',
    navTools: 'Tools',
    navGallery: 'Gallery',
    galleryTitle: 'Visual Archives & Photography',
    gallerySubtitle:
      'A curated visual index capturing premier tennis arenas, iconic match atmospheres, and moments from across the tour.',
    allPhotos: 'All Photos',
    galleryReturnBtn: 'Return to Portfolio',
    // Home page editorial sections
    aboutKicker: 'ABOUT & PHILOSOPHY',
    aboutHeading: 'Bridging on-court biomechanics with practical engineering.',
    aboutBody:
      'I study how athletes move, learn, and make decisions under match speed—translating peer-reviewed sport science into actionable coaching frameworks and lightweight web applications that work courtside.',
    aboutLinkedInCta: 'Connect on LinkedIn',
    featuredResearchKicker: 'FEATURED RESEARCH',
    featuredResearchHeading: 'Latest Publications & Analysis',
    viewAllArticles: 'View All Articles',
    toolsPreviewKicker: 'INTERACTIVE SUITE',
    toolsPreviewHeading: 'Built for Courtside Execution',
    viewToolsHub: 'Open Tools Hub'
  },
  es: {
    brandName: 'Gabriel Vasquez',
    underConstruction: 'El sitio web sigue en construcción',
    heroKicker: 'Rendimiento en Tenis · Biomecánica · Software',
    heroTitlePrefix: 'Bienvenido a mi ',
    heroTitleAccent: 'Portafolio de Tenis',
    heroSubtitle:
      'Artículos de biomecánica respaldados por ciencia del deporte, desarrollo de jugadores y herramientas interactivas para cancha y torneos.',
    aboutMeBtn: 'LinkedIn',
    readBlogBtn: 'Leer Blog',
    tennisToolsBtn: 'Herramientas',
    galleryBtn: 'Galería',
    exploreBelow: 'Explorar Portafolio',
    backToPortfolio: '← Volver al Portafolio',
    returnToPortfolio: 'Volver al Portafolio',
    backToBlog: '← Volver al Blog',
    backToTools: '← Volver a Herramientas',
    blogBannerTitle: 'Artículos de Tenis',
    blogSearchPlaceholder: 'Buscar artículos por tema o palabra clave...',
    blogAllTopics: 'Todos los Temas',
    blogNoResults: 'Ningún artículo coincide con tu búsqueda actual.',
    readTimeSuffix: 'min de lectura',
    copyLink: 'Copiar Enlace',
    linkCopied: 'Enlace Copiado',
    previousArticle: 'Artículo Anterior',
    nextArticle: 'Siguiente Artículo',
    continueReading: 'Seguir Leyendo',
    toolsTitle: 'Centro de Herramientas de Tenis',
    toolsSubtitle:
      'Herramientas web interactivas diseñadas para registrar telemetría en vivo, organizar cuadros de torneos y coordinar operaciones de academia.',
    scorekeeperTitle: 'Scorekeeper Pro',
    scorekeeperDesc:
      'Aplicación arbitral punto por punto con gráficos de momentum y exportación CSV. Elige entre registro directo MVP o telemetría avanzada.',
    simpleMvpBtn: 'MVP Simple',
    advancedStatsBtn: 'Estadísticas Avanzadas',
    leagueOrganizerTitle: 'Motor de Ligas y Torneos',
    leagueOrganizerDesc:
      'Genera cuadros de eliminación directa o ligas round-robin, valida marcadores con PIN de 4 dígitos y calcula tablas de posiciones en vivo.',
    launchLeagueBtn: 'Abrir Motor',
    academyManagerTitle: 'Gestor de Academia',
    academyManagerDesc:
      'Coordina asignaciones de canchas, asistencia en vivo, formularios de ingreso de alumnos y evaluaciones técnicas interactivas del 1 al 10.',
    launchAcademyBtn: 'Abrir Gestor',
    underDevelopmentBtn: 'En Construcción',
    referencesHeading: 'Referencias',
    copyright: '© 2026 Gabriel Vasquez. Todos los derechos reservados.',
    langToggleLabel: 'EN · English',
    navHome: 'Inicio',
    navBlog: 'Artículos',
    navTools: 'Herramientas',
    navGallery: 'Galería',
    galleryTitle: 'Archivos Visuales y Fotografía',
    gallerySubtitle:
      'Un índice visual curado que captura estadios emblemáticos, atmósferas de torneo y momentos destacados del circuito.',
    allPhotos: 'Todas las Fotos',
    galleryReturnBtn: 'Volver al Portafolio',
    // Home page editorial sections
    aboutKicker: 'SOBRE MÍ Y FILOSOFÍA',
    aboutHeading: 'Conectando la biomecánica en cancha con ingeniería práctica.',
    aboutBody:
      'Estudio cómo los atletas se mueven, aprenden y toman decisiones bajo la velocidad real de partido—traduciendo ciencia del deporte en marcos de entrenamiento accionables y aplicaciones web listas para usar en cancha.',
    aboutLinkedInCta: 'Conectar en LinkedIn',
    featuredResearchKicker: 'INVESTIGACIÓN DESTACADA',
    featuredResearchHeading: 'Últimas Publicaciones y Análisis',
    viewAllArticles: 'Ver Todos los Artículos',
    toolsPreviewKicker: 'SUITE INTERACTIVA',
    toolsPreviewHeading: 'Construido para Ejecutar en Cancha',
    viewToolsHub: 'Abrir Herramientas'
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
      es: 'Más Allá del Metrónomo: Por Qué el Tenis Moderno Ha Superado el Ejercicio "Bote-Golpe"'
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
      en: 'For decades, tennis coaches have relied on the "Bounce-Hit" drill to teach tracking and timing. But as baseline ball speeds have skyrocketed, sport science reveals why treating the game like a steady metronome might be holding your footwork back...',
      es: 'Durante décadas, los entrenadores de tenis han confiado en el ejercicio "Bote-Golpe" para enseñar seguimiento visual y ritmo. Pero a medida que la velocidad de bola desde el fondo se ha disparado, la ciencia del deporte revela por qué tratar el juego como un metrónomo fijo puede estar frenando tu juego de pies...'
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
      en: 'Equipment Scaling',
      es: 'Escalado de Equipamiento'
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
      en: 'When people see slower tennis balls—red, orange, or green dot—they often think those balls are only for kids. But this is one of the biggest misconceptions in tennis development...',
      es: 'Cuando la gente ve pelotas de tenis más lentas —rojas, naranjas o de punto verde—, suele pensar que son solo para niños. Sin embargo, este es uno de los mayores mitos en el desarrollo del tenis...'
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
      en: 'Equipment Scaling',
      es: 'Escalado de Equipamiento'
    },
    readTimeMinutes: 6,
    title: {
      en: 'When Is a Player Ready to Use Faster Tennis Balls?',
      es: '¿Cuándo Está Listo un Jugador para Usar Pelotas de Tenis Más Rápidas?'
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
      en: 'Many players think they should move to faster tennis balls based on age. But the truth is, players should move forward based on skill and comfort, not age...',
      es: 'Muchos jugadores creen que deben avanzar a pelotas más rápidas según la edad. Pero la realidad es que la progresión debe basarse en la habilidad técnica y el control, nunca en la edad cronológica...'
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
      en: 'Motor Learning',
      es: 'Aprendizaje Motor'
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
      en: 'Repetition is one of the most important elements of improvement, both in sports and in academics. It is through repeating actions that true progress happens...',
      es: 'La repetición es uno de los elementos más importantes de la mejora, tanto en el deporte como en el ámbito académico. Es a través de la repetición deliberada que ocurre el verdadero progreso...'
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
      en: 'Equipment Scaling',
      es: 'Escalado de Equipamiento'
    },
    readTimeMinutes: 7,
    title: {
      en: 'The Colors of Competition: Mapping Court Sizes, Ball Progressions, and True Skill Mastery',
      es: 'Los Colores de la Competición: Mapeo de Tamaños de Cancha, Progresión de Pelotas y Dominio Técnico'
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
      en: 'To the untrained eye, youth tennis looks like a chaotic, multi-colored festival. Discover the biomechanics and spatial mathematics behind court scaling, and why ball colors depend on skill rather than age...',
      es: 'Para el ojo no entrenado, el tenis juvenil parece un festival caótico y multicolor. Descubre la biomecánica y la matemática espacial detrás del escalado de canchas, y por qué el color de la pelota depende de la habilidad y no de la edad...'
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
