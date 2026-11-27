import React, { useEffect, useMemo, useState } from 'react';
import {
  ARTICLES,
  ArticleCategory,
  ArticleData,
  BIG4_IMG,
  Language,
  MIAMI_OPEN_IMG,
  UI_TEXT
} from './data/articlesData';
import { ResilientImage } from './components/ResilientImage';
import { ArticleReader } from './components/ArticleReader';
import { ScorekeeperTool } from './components/ScorekeeperTool';
import { SimpleScorekeeper } from './components/SimpleScorekeeper';
import { TournamentEngineTool } from './components/TournamentEngineTool';
import { AcademyManagerTool } from './components/AcademyManagerTool';
import { GalleryPage } from './components/GalleryPage';
import { ScrollReveal, ScrollRevealGroup } from './components/ScrollReveal';
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Clock,
  Cpu,
  ExternalLink,
  Globe,
  Image as ImageIcon,
  Layers,
  Search,
  Target,
  Trophy,
  UserCheck,
  Wrench,
  X
} from 'lucide-react';

type ActivePage =
  | 'home'
  | 'blog'
  | 'article'
  | 'tools'
  | 'gallery'
  | 'scorekeeper-simple'
  | 'scorekeeper-complex'
  | 'league-organizer'
  | 'academy-manager';

const LINKEDIN_URL =
  'https://www.linkedin.com/in/gabriel-vasquez-herrera-8b7b9614a?utm_source=share_via&utm_content=profile&utm_medium=member_ios';

const LANG_STORAGE_KEY = 'gv_tennis_portfolio_lang';

function parseHashRoute(): { page: ActivePage; article: ArticleData } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'home') {
    return { page: 'home', article: ARTICLES[0] };
  }
  if (raw === 'blog') {
    return { page: 'blog', article: ARTICLES[0] };
  }
  if (raw.startsWith('blog/')) {
    const slug = raw.slice('blog/'.length);
    const found = ARTICLES.find((a) => a.slug === slug || a.id === slug);
    if (found) return { page: 'article', article: found };
    return { page: 'blog', article: ARTICLES[0] };
  }
  if (raw === 'tools') {
    return { page: 'tools', article: ARTICLES[0] };
  }
  if (raw === 'tools/scorekeeper-simple') {
    return { page: 'scorekeeper-simple', article: ARTICLES[0] };
  }
  if (raw === 'tools/scorekeeper-pro') {
    return { page: 'scorekeeper-complex', article: ARTICLES[0] };
  }
  if (raw === 'tools/league-organizer') {
    return { page: 'league-organizer', article: ARTICLES[0] };
  }
  if (raw === 'tools/academy-manager') {
    return { page: 'academy-manager', article: ARTICLES[0] };
  }
  if (raw === 'gallery') {
    return { page: 'gallery', article: ARTICLES[0] };
  }
  return { page: 'home', article: ARTICLES[0] };
}

function getHashForRoute(page: ActivePage, article?: ArticleData): string {
  switch (page) {
    case 'home':
      return '#/';
    case 'blog':
      return '#/blog';
    case 'article':
      return `#/blog/${article?.slug || ARTICLES[0].slug}`;
    case 'tools':
      return '#/tools';
    case 'scorekeeper-simple':
      return '#/tools/scorekeeper-simple';
    case 'scorekeeper-complex':
      return '#/tools/scorekeeper-pro';
    case 'league-organizer':
      return '#/tools/league-organizer';
    case 'academy-manager':
      return '#/tools/academy-manager';
    case 'gallery':
      return '#/gallery';
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'es') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const initialRoute = useMemo(() => parseHashRoute(), []);
  const [activePage, setActivePage] = useState<ActivePage>(initialRoute.page);
  const [selectedArticle, setSelectedArticle] = useState<ArticleData>(initialRoute.article);

  // Blog search & filter state
  const [blogSearch, setBlogSearch] = useState('');
  const [blogCategory, setBlogCategory] = useState<'all' | ArticleCategory>('all');

  const t = UI_TEXT[lang];
  const isEs = lang === 'es';

  // Persist language choice and update <html lang>
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  // Sync with browser Back / Forward buttons via hashchange
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setActivePage(next.page);
      setSelectedArticle(next.article);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Keep document.title contextual for tabs & bookmarks
  useEffect(() => {
    const base = 'Gabriel Vasquez — Tennis Portfolio';
    if (activePage === 'article') {
      document.title = `${selectedArticle.title[lang]} · Gabriel Vasquez`;
    } else if (activePage === 'blog') {
      document.title = `${t.blogBannerTitle} · Gabriel Vasquez`;
    } else if (activePage === 'tools') {
      document.title = `${t.toolsTitle} · Gabriel Vasquez`;
    } else if (activePage === 'gallery') {
      document.title = `${t.navGallery} · Gabriel Vasquez`;
    } else if (activePage === 'league-organizer') {
      document.title = `${t.leagueOrganizerTitle} · Gabriel Vasquez`;
    } else if (activePage === 'academy-manager') {
      document.title = `${t.academyManagerTitle} · Gabriel Vasquez`;
    } else if (activePage === 'scorekeeper-simple' || activePage === 'scorekeeper-complex') {
      document.title = `${t.scorekeeperTitle} · Gabriel Vasquez`;
    } else {
      document.title = base;
    }
  }, [activePage, selectedArticle, lang, t]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'es' : 'en'));
  };

  const handleOpenArticle = (article: ArticleData) => {
    setSelectedArticle(article);
    setActivePage('article');
    const targetHash = getHashForRoute('article', article);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticleById = (id: string) => {
    const found = ARTICLES.find((a) => a.id === id || a.slug === id);
    if (found) {
      handleOpenArticle(found);
    }
  };

  const handleNavigate = (page: ActivePage) => {
    setActivePage(page);
    const targetHash = getHashForRoute(page, selectedArticle);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isToolsSection =
    activePage === 'tools' ||
    activePage === 'scorekeeper-simple' ||
    activePage === 'scorekeeper-complex' ||
    activePage === 'league-organizer' ||
    activePage === 'academy-manager';

  const filteredArticles = useMemo(() => {
    const q = blogSearch.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchesCat = blogCategory === 'all' || article.category === blogCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title[lang].toLowerCase().includes(q) ||
        article.excerpt[lang].toLowerCase().includes(q) ||
        article.categoryLabel[lang].toLowerCase().includes(q)
      );
    });
  }, [blogCategory, blogSearch, lang]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F4F0] text-[#111315] selection:bg-[#0051FF] selection:text-white">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#F4F4F0]/95 backdrop-blur-md border-b border-[#E2E2DC]">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-1 sm:gap-3">
          {/* Brand Identity */}
          <button
            onClick={() => handleNavigate('home')}
            className="text-left group flex items-center gap-1.5 sm:gap-2.5 focus:outline-none shrink-0 cursor-pointer"
          >
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#0051FF] inline-block transition-transform group-hover:scale-125 shrink-0" />
            <span className="font-serif text-xs sm:text-xl md:text-2xl tracking-tight text-[#111315] font-bold whitespace-nowrap">
              {t.brandName}
            </span>
          </button>

          {/* Navigation Links & Language Toggle */}
          <div className="flex items-center gap-0.5 sm:gap-2 shrink-0">
            <nav aria-label="Main Navigation" className="flex items-center gap-0.5 sm:gap-1">
              <button
                onClick={() => handleNavigate('home')}
                aria-current={activePage === 'home' ? 'page' : undefined}
                className={`px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs md:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activePage === 'home'
                    ? 'bg-[#111315] text-white'
                    : 'text-[#5A6065] hover:text-[#111315] hover:bg-[#E2E2DC]/60'
                }`}
              >
                {t.navHome}
              </button>
              <button
                onClick={() => handleNavigate('blog')}
                aria-current={activePage === 'blog' || activePage === 'article' ? 'page' : undefined}
                className={`px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs md:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activePage === 'blog' || activePage === 'article'
                    ? 'bg-[#111315] text-white'
                    : 'text-[#5A6065] hover:text-[#111315] hover:bg-[#E2E2DC]/60'
                }`}
              >
                {t.navBlog}
              </button>
              <button
                onClick={() => handleNavigate('tools')}
                aria-current={isToolsSection ? 'page' : undefined}
                className={`px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs md:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isToolsSection
                    ? 'bg-[#111315] text-white'
                    : 'text-[#5A6065] hover:text-[#111315] hover:bg-[#E2E2DC]/60'
                }`}
              >
                {t.navTools}
              </button>
              <button
                onClick={() => handleNavigate('gallery')}
                aria-current={activePage === 'gallery' ? 'page' : undefined}
                className={`px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs md:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activePage === 'gallery'
                    ? 'bg-[#111315] text-white'
                    : 'text-[#5A6065] hover:text-[#111315] hover:bg-[#E2E2DC]/60'
                }`}
              >
                {t.navGallery}
              </button>
            </nav>

            <div className="h-4 w-[1px] bg-[#D5D5CE] mx-1" />

            {/* Language Switch Button */}
            <button
              onClick={toggleLanguage}
              aria-label="Toggle language between English and Spanish"
              className="group inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 text-[10px] sm:text-xs font-mono uppercase tracking-wider border border-[#111315] bg-white hover:bg-[#0051FF] hover:text-white hover:border-[#0051FF] text-[#111315] transition-colors cursor-pointer shrink-0"
            >
              <Globe className="w-3 h-3 text-[#0051FF] group-hover:text-white transition-colors" />
              <span className="sm:hidden">{lang === 'en' ? 'ES' : 'EN'}</span>
              <span className="hidden sm:inline">{lang === 'en' ? 'ES · Español' : 'EN · English'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {/* ================= HOME PAGE ================= */}
        {activePage === 'home' && (
          <div className="flex-1 flex flex-col">
            {/* Hero Section — Full-bleed Miami Open stadium court */}
            <section className="relative flex flex-col justify-between min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)] overflow-hidden">
              <div className="absolute inset-0 z-0">
                <ResilientImage
                  src={MIAMI_OPEN_IMG}
                  alt="Miami Open Stadium Court"
                  className="w-full h-full object-cover object-center"
                  fallbackLabel="Miami Open Court"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/60" />
              </div>

              {/* Hero Center Content */}
              <div className="relative z-10 max-w-4xl mx-auto w-full px-4 sm:px-6 py-12 sm:py-20 my-auto text-center animate-fade-in-up">
                <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#D2F800] font-semibold mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  {t.heroKicker}
                </p>

                <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-white font-extrabold tracking-tight leading-[1.06] mb-5 drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
                  {t.heroTitlePrefix}
                  <span className="font-cursive italic font-normal text-[#80B8FF]">{t.heroTitleAccent}</span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-white/95 max-w-2xl mx-auto font-medium leading-relaxed mb-8 sm:mb-10 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                  {t.heroSubtitle}
                </p>

                {/* Primary 4 Action Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-2xl mx-auto">
                  <button
                    onClick={() => handleNavigate('blog')}
                    className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-3.5 bg-[#0051FF]/80 hover:bg-[#0051FF] backdrop-blur-xl text-white border border-[#80B8FF]/60 font-semibold text-xs sm:text-sm transition-all shadow-lg cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.readBlogBtn}</span>
                  </button>

                  <button
                    onClick={() => handleNavigate('tools')}
                    className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-3.5 bg-[#D2F800]/85 hover:bg-[#D2F800] backdrop-blur-xl text-[#111315] border border-[#D2F800] font-bold text-xs sm:text-sm transition-all shadow-lg cursor-pointer"
                  >
                    <Wrench className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.tennisToolsBtn}</span>
                  </button>

                  <button
                    onClick={() => handleNavigate('gallery')}
                    className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-3.5 bg-white/20 hover:bg-white/35 backdrop-blur-xl text-white border border-white/45 font-semibold text-xs sm:text-sm transition-all shadow-lg cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.galleryBtn}</span>
                  </button>

                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-3.5 bg-black/45 hover:bg-black/70 backdrop-blur-xl text-white border border-white/35 font-semibold text-xs sm:text-sm transition-all shadow-lg cursor-pointer"
                  >
                    <span>{t.aboutMeBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-85 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Bottom Quick Preview Bar */}
              <div className="relative z-10 bg-[#111315]/80 backdrop-blur-md border-t border-white/15">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/85">
                  <div className="flex items-center gap-2.5 max-w-full">
                    <span className="font-mono uppercase tracking-wider text-[#D2F800] shrink-0">
                      {isEs ? 'Último Artículo:' : 'Latest Article:'}
                    </span>
                    <button
                      onClick={() => handleOpenArticle(ARTICLES[0])}
                      className="text-white hover:text-[#80B8FF] underline underline-offset-4 text-left truncate cursor-pointer"
                    >
                      {ARTICLES[0].title[lang]}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      document
                        .getElementById('portfolio-overview')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/80 hover:text-[#D2F800] transition-colors shrink-0 cursor-pointer"
                  >
                    <span>{t.exploreBelow}</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </section>

            {/* Key Metrics Strip */}
            <section id="portfolio-overview" className="bg-[#111315] text-white border-b border-white/10">
              <ScrollRevealGroup
                staggerMs={140}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6"
              >
                <ScrollReveal step={0} duration={850}>
                  <div className="border-l-2 border-[#0051FF] pl-4">
                    <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-white">0{ARTICLES.length}</div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-white/65 mt-0.5">
                      {isEs ? 'Artículos con Referencias' : 'Peer-Referenced Essays'}
                    </div>
                  </div>
                </ScrollReveal>
                <ScrollReveal step={1} duration={850}>
                  <div className="border-l-2 border-[#D2F800] pl-4">
                    <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-white">04</div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-white/65 mt-0.5">
                      {isEs ? 'Herramientas Interactivas' : 'Live On-Court Tools'}
                    </div>
                  </div>
                </ScrollReveal>
                <ScrollReveal step={2} duration={850}>
                  <div className="border-l-2 border-white/30 pl-4">
                    <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-white">EN / ES</div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-white/65 mt-0.5">
                      {isEs ? 'Contenido Bilingüe' : 'Full Bilingual Archive'}
                    </div>
                  </div>
                </ScrollReveal>
                <ScrollReveal step={3} duration={850}>
                  <div className="border-l-2 border-white/30 pl-4">
                    <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-white">ITF · ITPA</div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-white/65 mt-0.5">
                      {isEs ? 'Marcos de Ciencia Deportiva' : 'Sport Science Frameworks'}
                    </div>
                  </div>
                </ScrollReveal>
              </ScrollRevealGroup>
            </section>

            {/* About & Core Pillars Section */}
            <section className="py-14 sm:py-20 border-b border-[#E2E2DC]">
              <ScrollRevealGroup
                staggerMs={160}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                <ScrollReveal step={0} className="lg:col-span-5" duration={950}>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0051FF] font-semibold mb-2.5">
                    {t.aboutKicker}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#111315] leading-tight mb-4">
                    {t.aboutHeading}
                  </h2>
                  <p className="text-[#4A5056] text-base leading-relaxed mb-6">
                    {t.aboutBody}
                  </p>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#111315] hover:bg-[#0051FF] text-white text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
                  >
                    <span>{t.aboutLinkedInCta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </ScrollReveal>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <ScrollReveal step={1} duration={950} className="h-full">
                    <div className="h-full bg-white border border-[#E2E2DC] p-5 flex flex-col justify-between">
                      <div className="w-9 h-9 bg-[#0051FF]/10 text-[#0051FF] flex items-center justify-center mb-4">
                        <Activity className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg text-[#111315] mb-1.5">
                          {isEs ? 'Biomecánica' : 'Biomechanics'}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#5A6065] leading-relaxed">
                          {isEs
                            ? 'Pre-activación neuromuscular, ciclo de estiramiento-acortamiento y eficiencia en el split-step.'
                            : 'Neuromuscular pre-activation, stretch-shortening mechanics, and asymmetric split-step efficiency.'}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal step={2} duration={950} className="h-full">
                    <div className="h-full bg-white border border-[#E2E2DC] p-5 flex flex-col justify-between">
                      <div className="w-9 h-9 bg-[#D2F800]/40 text-[#111315] flex items-center justify-center mb-4">
                        <Target className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg text-[#111315] mb-1.5">
                          {isEs ? 'Escalado Técnico' : 'Skill Scaling'}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#5A6065] leading-relaxed">
                          {isEs
                            ? 'Progresión por compresión de pelota y dimensiones de cancha basada en control y no en edad.'
                            : 'Ball compression and court-grid progressions anchored to technical control rather than age.'}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal step={3} duration={950} className="h-full">
                    <div className="h-full bg-white border border-[#E2E2DC] p-5 flex flex-col justify-between">
                      <div className="w-9 h-9 bg-[#111315] text-white flex items-center justify-center mb-4">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg text-[#111315] mb-1.5">
                          {isEs ? 'Software en Cancha' : 'Court Software'}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#5A6065] leading-relaxed">
                          {isEs
                            ? 'Aplicaciones web ligeras para arbitraje, telemetría de partido, cuadros de torneos y academias.'
                            : 'Lightweight web applications for live umpiring, match telemetry, tournament draws, and academy ops.'}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </ScrollRevealGroup>
            </section>

            {/* Featured Research Preview */}
            <section className="py-14 sm:py-20 border-b border-[#E2E2DC] bg-white/60">
              <ScrollRevealGroup staggerMs={160} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal step={0} duration={900}>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0051FF] font-semibold mb-2">
                        {t.featuredResearchKicker}
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl text-[#111315]">
                        {t.featuredResearchHeading}
                      </h2>
                    </div>
                    <button
                      onClick={() => handleNavigate('blog')}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider font-semibold text-[#0051FF] hover:text-[#111315] transition-colors cursor-pointer self-start sm:self-auto"
                    >
                      <span>{t.viewAllArticles} ({ARTICLES.length})</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {ARTICLES.slice(0, 3).map((article, idx) => (
                    <ScrollReveal key={article.id} step={idx + 1} duration={950} className="h-full">
                      <article
                        onClick={() => handleOpenArticle(article)}
                        className="h-full group bg-white border border-[#E2E2DC] hover:border-[#0051FF] p-6 flex flex-col justify-between transition-all shadow-xs hover:shadow-md cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="px-2 py-0.5 bg-[#F4F4F0] border border-[#E2E2DC] font-mono text-[10px] uppercase tracking-wider text-[#111315] font-semibold">
                              {article.categoryLabel[lang]}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#5A6065]">
                              <Clock className="w-3 h-3" />
                              {article.readTimeMinutes} {t.readTimeSuffix}
                            </span>
                          </div>
                          <h3 className="font-serif text-xl text-[#111315] group-hover:text-[#0051FF] transition-colors leading-snug mb-3">
                            {article.title[lang]}
                          </h3>
                          <p className="text-sm text-[#4A5056] leading-relaxed line-clamp-3 mb-5">
                            {article.excerpt[lang]}
                          </p>
                        </div>
                        <div className="pt-4 border-t border-[#F0F0EC] flex items-center justify-between text-xs font-mono">
                          <span className="text-[#5A6065]">{article.date[lang]}</span>
                          <span className="inline-flex items-center gap-1 text-[#0051FF] font-semibold group-hover:translate-x-1 transition-transform">
                            <span>{isEs ? 'Leer' : 'Read'}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </article>
                    </ScrollReveal>
                  ))}
                </div>
              </ScrollRevealGroup>
            </section>

            {/* Interactive Suite Preview */}
            <section className="py-14 sm:py-20">
              <ScrollRevealGroup staggerMs={160} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal step={0} duration={900}>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0051FF] font-semibold mb-2">
                        {t.toolsPreviewKicker}
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl text-[#111315]">
                        {t.toolsPreviewHeading}
                      </h2>
                    </div>
                    <button
                      onClick={() => handleNavigate('tools')}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider font-semibold text-[#0051FF] hover:text-[#111315] transition-colors cursor-pointer self-start sm:self-auto"
                    >
                      <span>{t.viewToolsHub}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <ScrollReveal step={1} duration={950} className="h-full">
                    <div className="h-full bg-white border-2 border-[#111315] p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-10 h-10 bg-[#0051FF] text-white flex items-center justify-center">
                            <Layers className="w-5 h-5" />
                          </div>
                          <span className="px-2 py-0.5 bg-[#D2F800] text-[#111315] font-mono text-[10px] uppercase tracking-wider font-bold">
                            {isEs ? '2 Modos' : '2 Modes'}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl text-[#111315] mb-2">{t.scorekeeperTitle}</h3>
                        <p className="text-sm text-[#5A6065] leading-relaxed mb-5">{t.scorekeeperDesc}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleNavigate('scorekeeper-simple')}
                          className="py-2.5 px-3 bg-[#111315] hover:bg-[#2A2E33] text-white font-mono text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                        >
                          {t.simpleMvpBtn}
                        </button>
                        <button
                          onClick={() => handleNavigate('scorekeeper-complex')}
                          className="py-2.5 px-3 bg-[#0051FF] hover:bg-[#0040CC] text-white font-mono text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                        >
                          {t.advancedStatsBtn}
                        </button>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal step={2} duration={950} className="h-full">
                    <div className="h-full bg-white border border-[#E2E2DC] hover:border-[#0051FF] transition-colors p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-10 h-10 bg-[#111315] text-white flex items-center justify-center">
                            <Trophy className="w-5 h-5" />
                          </div>
                          <span className="px-2 py-0.5 bg-[#ECFDF5] text-[#059669] border border-[#059669]/20 font-mono text-[10px] uppercase tracking-wider font-bold">
                            {isEs ? 'Activo' : 'Live'}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl text-[#111315] mb-2">{t.leagueOrganizerTitle}</h3>
                        <p className="text-sm text-[#5A6065] leading-relaxed mb-5">{t.leagueOrganizerDesc}</p>
                      </div>
                      <button
                        onClick={() => handleNavigate('league-organizer')}
                        className="w-full py-2.5 px-4 bg-[#111315] hover:bg-[#0051FF] text-white font-mono text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                      >
                        {t.launchLeagueBtn}
                      </button>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal step={3} duration={950} className="h-full">
                    <div className="h-full bg-white border border-[#E2E2DC] hover:border-[#0051FF] transition-colors p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-10 h-10 bg-[#111315] text-white flex items-center justify-center">
                            <UserCheck className="w-5 h-5" />
                          </div>
                          <span className="px-2 py-0.5 bg-[#ECFDF5] text-[#059669] border border-[#059669]/20 font-mono text-[10px] uppercase tracking-wider font-bold">
                            {isEs ? 'Activo' : 'Live'}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl text-[#111315] mb-2">{t.academyManagerTitle}</h3>
                        <p className="text-sm text-[#5A6065] leading-relaxed mb-5">{t.academyManagerDesc}</p>
                      </div>
                      <button
                        onClick={() => handleNavigate('academy-manager')}
                        className="w-full py-2.5 px-4 bg-[#111315] hover:bg-[#0051FF] text-white font-mono text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                      >
                        {t.launchAcademyBtn}
                      </button>
                    </div>
                  </ScrollReveal>
                </div>
              </ScrollRevealGroup>
            </section>
          </div>
        )}

        {/* ================= BLOG PAGE ================= */}
        {activePage === 'blog' && (
          <div className="flex-1 pb-16">
            {/* Big Four Hero Banner */}
            <section className="relative w-full border-b border-[#111315] overflow-hidden">
              <div className="relative w-full">
                <ResilientImage
                  src={BIG4_IMG}
                  alt="The Big Four — Roger Federer, Rafael Nadal, Novak Djokovic, Andy Murray"
                  className="w-full h-auto sm:h-[340px] md:h-[400px] object-cover object-center block"
                  fallbackLabel="The Big Four — Tennis Articles"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/25" />

                <div className="absolute inset-0 z-10 max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8 flex flex-col justify-end py-3 sm:py-7">
                  <div>
                    <p className="font-mono text-[9px] sm:text-xs uppercase tracking-[0.2em] text-[#D2F800] mb-0.5 sm:mb-1 drop-shadow-xs">
                      {isEs ? 'PUBLICACIONES Y ANÁLISIS' : 'PUBLICATIONS & RESEARCH'}
                    </p>
                    <h1 className="font-serif text-2xl sm:text-5xl md:text-6xl text-white font-extrabold tracking-tight leading-none drop-shadow-md">
                      {t.blogBannerTitle}
                    </h1>
                  </div>
                </div>
              </div>
            </section>

            {/* Articles Filter + List Container */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
              {/* Search & Category Filter Bar */}
              <div className="bg-white border border-[#E2E2DC] p-4 sm:p-5 mb-7 space-y-4">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#5A6065] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={blogSearch}
                    onChange={(e) => setBlogSearch(e.target.value)}
                    placeholder={t.blogSearchPlaceholder}
                    className="w-full bg-[#F4F4F0] border border-[#E2E2DC] focus:border-[#0051FF] pl-10 pr-9 py-2.5 text-sm text-[#111315] placeholder:text-[#71777D] outline-none transition-colors"
                  />
                  {blogSearch && (
                    <button
                      onClick={() => setBlogSearch('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5A6065] hover:text-[#111315] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: 'all', label: t.blogAllTopics },
                      { id: 'biomechanics', label: isEs ? 'Biomecánica' : 'Biomechanics' },
                      { id: 'scaling', label: isEs ? 'Escalado de Equipamiento' : 'Equipment Scaling' },
                      { id: 'development', label: isEs ? 'Aprendizaje Motor' : 'Motor Learning' }
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setBlogCategory(cat.id)}
                      className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                        blogCategory === cat.id
                          ? 'bg-[#111315] text-white'
                          : 'bg-[#F4F4F0] text-[#5A6065] hover:text-[#111315] hover:bg-[#E2E2DC]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredArticles.length === 0 ? (
                <div className="bg-white border border-[#E2E2DC] p-10 text-center">
                  <p className="text-[#5A6065] text-sm mb-4">{t.blogNoResults}</p>
                  <button
                    onClick={() => {
                      setBlogSearch('');
                      setBlogCategory('all');
                    }}
                    className="px-4 py-2 bg-[#111315] hover:bg-[#0051FF] text-white text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {isEs ? 'Restablecer Filtros' : 'Reset Filters'}
                  </button>
                </div>
              ) : (
                <div className="space-y-5 sm:space-y-6">
                  {filteredArticles.map((article) => {
                    const globalIndex = ARTICLES.findIndex((a) => a.id === article.id);
                    return (
                      <ScrollReveal key={article.id} delay={0} duration={900}>
                        <article
                          onClick={() => handleOpenArticle(article)}
                          className="group bg-white border border-[#E2E2DC] hover:border-[#0051FF] p-5 sm:p-8 transition-all shadow-xs hover:shadow-md cursor-pointer"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2.5 py-0.5 bg-[#0051FF]/10 text-[#0051FF] font-mono text-[11px] uppercase tracking-wider font-semibold">
                                {article.categoryLabel[lang]}
                              </span>
                              <span className="font-mono text-xs uppercase tracking-widest text-[#5A6065]">
                                {article.date[lang]}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 font-mono text-xs text-[#5A6065]">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {article.readTimeMinutes} {t.readTimeSuffix}
                              </span>
                              <span>
                                0{globalIndex + 1} / 0{ARTICLES.length}
                              </span>
                            </div>
                          </div>

                          <h2 className="font-serif text-2xl sm:text-3xl text-[#111315] group-hover:text-[#0051FF] transition-colors leading-snug mb-3">
                            {article.title[lang]}
                          </h2>

                          <p className="text-[#3A3F44] text-sm sm:text-base leading-relaxed mb-5">
                            {article.excerpt[lang]}
                          </p>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-[#F0F0EC]">
                            <span className="text-xs font-mono text-[#5A6065]">
                              {article.authorLine[lang]}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-semibold text-[#0051FF] group-hover:translate-x-1 transition-transform">
                              <span>{isEs ? 'Leer Artículo' : 'Read Article'}</span>
                              <ChevronRight className="w-4 h-4" />
                            </span>
                          </div>
                        </article>
                      </ScrollReveal>
                    );
                  })}
                </div>
              )}

              {/* Bottom Return Button */}
              <div className="mt-10 sm:mt-12 text-center">
                <button
                  onClick={() => handleNavigate('home')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#111315] hover:bg-[#0051FF] text-white text-xs sm:text-sm font-mono uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.returnToPortfolio}</span>
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ================= INDIVIDUAL ARTICLE VIEW ================= */}
        {activePage === 'article' && (
          <ArticleReader
            article={selectedArticle}
            lang={lang}
            onBack={() => handleNavigate('blog')}
            onSelectArticle={handleOpenArticleById}
          />
        )}

        {/* ================= TENNIS TOOLS HUB ================= */}
        {activePage === 'tools' && (
          <div className="flex-1 py-8 sm:py-16">
            <ScrollRevealGroup staggerMs={160} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Header */}
              <ScrollReveal step={0} duration={900}>
                <div className="border-b border-[#E2E2DC] pb-6 sm:pb-8 mb-8 sm:mb-10">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0051FF] font-semibold mb-2">
                    {isEs ? 'SUITE INTERACTIVA DE CANCHA' : 'ON-COURT INTERACTIVE SUITE'}
                  </p>
                  <h1 className="font-serif text-3xl sm:text-5xl text-[#111315] tracking-tight mb-3">
                    {t.toolsTitle}
                  </h1>
                  <p className="text-[#5A6065] text-sm sm:text-lg max-w-2xl leading-relaxed">
                    {t.toolsSubtitle}
                  </p>
                </div>
              </ScrollReveal>

              {/* 3-Card Grid — All Tools Active */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                {/* Card 1: Scorekeeper Pro */}
                <ScrollReveal step={1} duration={950} className="h-full">
                  <div className="h-full bg-white border-2 border-[#111315] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <div className="w-11 h-11 bg-[#0051FF] text-white flex items-center justify-center">
                          <Layers className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-1 bg-[#D2F800] text-[#111315] font-mono text-[11px] uppercase tracking-wider font-semibold">
                          {isEs ? 'Activo · 2 Modos' : 'Live · 2 Modes'}
                        </span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl text-[#111315] mb-3">
                        {t.scorekeeperTitle}
                      </h2>

                      <p className="text-[#5A6065] text-sm sm:text-base leading-relaxed mb-5">
                        {t.scorekeeperDesc}
                      </p>

                      <div className="bg-[#F4F4F0] border border-[#E2E2DC] p-3.5 mb-6 space-y-2 text-xs text-[#3A3F44]">
                        <div className="flex items-start gap-2">
                          <span className="font-mono font-bold text-[#0051FF]">01.</span>
                          <span>
                            <strong>{t.simpleMvpBtn}:</strong>{' '}
                            {isEs
                              ? 'Botones directos de Winner y Error por jugador y barras de progreso en vivo.'
                              : 'Direct 1-tap Winner & Error buttons per player with live progress bars.'}
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-mono font-bold text-[#0051FF]">02.</span>
                          <span>
                            <strong>{t.advancedStatsBtn}:</strong>{' '}
                            {isEs
                              ? 'Control de 1er/2do saque, contador de rally, menú emergente de golpes (FH/BH, dirección) y pestañas detalladas.'
                              : '1st/2nd serve tracking, live rally counter, guided shot modal (FH/BH, stroke type, placement), and 3 stat tabs.'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <button
                        onClick={() => handleNavigate('scorekeeper-simple')}
                        className="w-full py-3 px-4 bg-[#111315] hover:bg-[#2A2E33] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer text-center"
                      >
                        {t.simpleMvpBtn}
                      </button>
                      <button
                        onClick={() => handleNavigate('scorekeeper-complex')}
                        className="w-full py-3 px-4 bg-[#0051FF] hover:bg-[#0040CC] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer text-center"
                      >
                        {t.advancedStatsBtn}
                      </button>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Card 2: League & Tournament Engine (Live!) */}
                <ScrollReveal step={2} duration={950} className="h-full">
                  <div className="h-full bg-white border border-[#E2E2DC] hover:border-[#0051FF] transition-colors p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <div className="w-11 h-11 bg-[#111315] text-white flex items-center justify-center">
                          <Trophy className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-1 bg-[#ECFDF5] border border-[#059669]/25 text-[#059669] font-mono text-[11px] uppercase tracking-wider font-semibold">
                          {isEs ? 'Activo · Cuadros y Ligas' : 'Live · Draws & Leagues'}
                        </span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl text-[#111315] mb-3">
                        {t.leagueOrganizerTitle}
                      </h2>

                      <p className="text-[#5A6065] text-sm sm:text-base leading-relaxed mb-5">
                        {t.leagueOrganizerDesc}
                      </p>

                      <div className="bg-[#F4F4F0] border border-[#E2E2DC] p-3.5 mb-6 space-y-2 text-xs text-[#3A3F44]">
                        <div className="flex items-start gap-2">
                          <span className="font-mono font-bold text-[#0051FF]">01.</span>
                          <span>
                            {isEs
                              ? 'Eliminación directa con BYEs automáticos o liga Round-Robin.'
                              : 'Single-elimination draws with automatic BYEs or Round-Robin leagues.'}
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-mono font-bold text-[#0051FF]">02.</span>
                          <span>
                            {isEs
                              ? 'Verificación de marcadores con PIN de 4 dígitos y avance automático.'
                              : '4-digit match PIN certification with instant bracket progression & standings.'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleNavigate('league-organizer')}
                        className="w-full py-3 px-4 bg-[#111315] hover:bg-[#0051FF] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Trophy className="w-4 h-4" />
                        <span>{t.launchLeagueBtn}</span>
                      </button>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Card 3: Academy Operations Manager (Live!) */}
                <ScrollReveal step={3} duration={950} className="h-full">
                  <div className="h-full bg-white border border-[#E2E2DC] hover:border-[#0051FF] transition-colors p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <div className="w-11 h-11 bg-[#111315] text-white flex items-center justify-center">
                          <UserCheck className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-1 bg-[#ECFDF5] border border-[#059669]/25 text-[#059669] font-mono text-[11px] uppercase tracking-wider font-semibold">
                          {isEs ? 'Activo · 4 Módulos' : 'Live · 4 Modules'}
                        </span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl text-[#111315] mb-3">
                        {t.academyManagerTitle}
                      </h2>

                      <p className="text-[#5A6065] text-sm sm:text-base leading-relaxed mb-5">
                        {t.academyManagerDesc}
                      </p>

                      <div className="bg-[#F4F4F0] border border-[#E2E2DC] p-3.5 mb-6 space-y-2 text-xs text-[#3A3F44]">
                        <div className="flex items-start gap-2">
                          <span className="font-mono font-bold text-[#0051FF]">01.</span>
                          <span>
                            {isEs
                              ? 'Asignación de canchas, asistencia en vivo y directorio de alumnos.'
                              : 'Court assignments, live player check-in logs, and searchable roster directory.'}
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-mono font-bold text-[#0051FF]">02.</span>
                          <span>
                            {isEs
                              ? 'Registro de nuevos atletas y evaluación técnica por habilidades.'
                              : 'New athlete intake form and interactive 1–10 biomechanical skill sliders.'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleNavigate('academy-manager')}
                        className="w-full py-3 px-4 bg-[#111315] hover:bg-[#0051FF] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
                      >
                        <UserCheck className="w-4 h-4" />
                        <span>{t.launchAcademyBtn}</span>
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Bottom Return Button */}
              <div className="mt-10 sm:mt-12 text-center">
                <button
                  onClick={() => handleNavigate('home')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#111315] hover:bg-[#0051FF] text-white text-xs sm:text-sm font-mono uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.returnToPortfolio}</span>
                </button>
              </div>
            </ScrollRevealGroup>
          </div>
        )}

        {/* ================= GALLERY PAGE ================= */}
        {activePage === 'gallery' && (
          <GalleryPage
            lang={lang}
            onNavigateHome={() => handleNavigate('home')}
          />
        )}

        {/* ================= SCOREKEEPER SIMPLE MVP ================= */}
        {activePage === 'scorekeeper-simple' && (
          <div className="flex-1 py-4 sm:py-10 px-2.5 sm:px-6">
            <SimpleScorekeeper
              lang={lang}
              onBack={() => handleNavigate('tools')}
            />
          </div>
        )}

        {/* ================= SCOREKEEPER ADVANCED STATS ================= */}
        {activePage === 'scorekeeper-complex' && (
          <div className="flex-1 py-4 sm:py-10 px-2.5 sm:px-6">
            <ScorekeeperTool
              mode="complex"
              lang={lang}
              onBack={() => handleNavigate('tools')}
            />
          </div>
        )}

        {/* ================= LEAGUE & TOURNAMENT ENGINE ================= */}
        {activePage === 'league-organizer' && (
          <div className="flex-1 py-6 sm:py-10 px-3 sm:px-6">
            <div className="max-w-6xl mx-auto">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => handleNavigate('tools')}
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#5A6065] hover:text-[#0051FF] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{isEs ? 'Volver a Herramientas' : 'Back to Tools'}</span>
                </button>
                <span className="font-mono text-xs uppercase tracking-wider text-[#0051FF] font-semibold">
                  {t.leagueOrganizerTitle}
                </span>
              </div>
              <TournamentEngineTool />
            </div>
          </div>
        )}

        {/* ================= ACADEMY OPERATIONS MANAGER ================= */}
        {activePage === 'academy-manager' && (
          <div className="flex-1 py-6 sm:py-10 px-3 sm:px-6">
            <div className="max-w-6xl mx-auto">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => handleNavigate('tools')}
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#5A6065] hover:text-[#0051FF] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{isEs ? 'Volver a Herramientas' : 'Back to Tools'}</span>
                </button>
                <span className="font-mono text-xs uppercase tracking-wider text-[#0051FF] font-semibold">
                  {t.academyManagerTitle}
                </span>
              </div>
              <AcademyManagerTool />
            </div>
          </div>
        )}
      </main>

      {/* Consistent Footer across all pages */}
      <footer className="bg-white border-t border-[#E2E2DC] py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5A6065] font-mono">
          <div>{t.copyright}</div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => handleNavigate('home')}
              className="hover:text-[#0051FF] transition-colors cursor-pointer"
            >
              {t.navHome}
            </button>
            <button
              onClick={() => handleNavigate('blog')}
              className="hover:text-[#0051FF] transition-colors cursor-pointer"
            >
              {t.navBlog}
            </button>
            <button
              onClick={() => handleNavigate('tools')}
              className="hover:text-[#0051FF] transition-colors cursor-pointer"
            >
              {t.navTools}
            </button>
            <button
              onClick={() => handleNavigate('gallery')}
              className="hover:text-[#0051FF] transition-colors cursor-pointer"
            >
              {t.navGallery}
            </button>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#0051FF] transition-colors"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
