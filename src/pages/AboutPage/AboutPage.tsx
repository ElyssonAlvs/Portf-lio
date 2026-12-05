import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  aboutData,
  categoryLabels,
  type AboutImage,
  type MilestoneCategory,
} from '../../data/about';

const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const ArrowDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ZoomIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <line x1="11" y1="8" x2="11" y2="14" />
    <line x1="8" y1="11" x2="14" y2="11" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const ChevronIcon = ({ direction }: { direction: 'left' | 'right' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {direction === 'left' ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
  </svg>
);

const getCategoryBadgeClass = (category: MilestoneCategory): string => {
  if (category === 'award') {
    return 'border-[var(--state-verified)] text-[var(--state-verified)] bg-[var(--surface-inset)]';
  }
  if (category === 'work' || category === 'project') {
    return 'border-[var(--accent)] text-[var(--accent)] bg-[var(--surface-inset)]';
  }
  return 'border-[var(--border)] text-[var(--text-muted)] bg-[var(--surface-inset)]';
};

interface LightboxState {
  images: AboutImage[];
  index: number;
  year: string;
}

export const AboutPage = () => {
  const { language } = useLanguage();
  const intro = aboutData.intro[language];
  const contacts = aboutData.meta.contacts;
  const prefersReducedMotion = useReducedMotion();

  const [activeYear, setActiveYear] = useState<string>(aboutData.timeline[0]?.year ?? '2022');
  const [selectedCategory, setSelectedCategory] = useState<MilestoneCategory | 'all'>('all');
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const availableCategories = Array.from(
    new Set(
      aboutData.timeline.flatMap((entry) =>
        entry.pt.milestones.map((m) => m.category)
      )
    )
  );

  const filteredTimeline = aboutData.timeline
    .map((entry) => ({
      ...entry,
      milestonesForLang:
        selectedCategory === 'all'
          ? entry[language].milestones
          : entry[language].milestones.filter((m) => m.category === selectedCategory),
    }))
    .filter((entry) => selectedCategory === 'all' || entry.milestonesForLang.length > 0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const yearAttr = entry.target.getAttribute('data-year');
            if (yearAttr) setActiveYear(yearAttr);
          }
        });
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0.05,
      }
    );

    const yearElements = document.querySelectorAll('[data-year]');
    yearElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const handleStepLightbox = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.images.length;
      const nextIndex = (prev.index + delta + total) % total;
      return { ...prev, index: nextIndex };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowLeft') handleStepLightbox(-1);
      if (e.key === 'ArrowRight') handleStepLightbox(1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, handleCloseLightbox, handleStepLightbox]);

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const scrollToYear = (year: string) => {
    const el = document.getElementById(`year-${year}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveYear(year);
    }
  };

  const scrollToTimeline = () => {
    const el = document.getElementById('about-timeline');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-12">
      {/* Top Navigation */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="mb-6"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold px-3 py-1.5 rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[3px_3px_0px_var(--border)] hover:border-[var(--accent)] hover:shadow-[4px_4px_0px_var(--accent)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150"
        >
          <ArrowLeftIcon />
          <span>{language === 'pt' ? 'Voltar ao Portfólio' : 'Back to Portfolio'}</span>
        </Link>
      </motion.div>

      {/* Intro / Summary Section */}
      <motion.section
        aria-labelledby="about-intro-title"
        initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        className="border-2 border-[var(--border-strong)] bg-[var(--surface)] rounded-sm p-6 sm:p-8 shadow-[6px_6px_0px_var(--border)] mb-12"
      >
        <div className="font-mono text-xs text-[var(--accent)] font-semibold inline-flex items-center gap-2 mb-3 px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--surface-inset)] rounded-sm">
          <span>
            {language === 'pt' ? 'SOBRE MIM · HISTÓRIA & CONTEXTO' : 'ABOUT ME · STORY & CONTEXT'}
          </span>
        </div>

        <h1
          id="about-intro-title"
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] font-display mb-2"
        >
          {intro.title}
        </h1>

        <p className="text-sm sm:text-base font-semibold text-[var(--accent)] mb-5">
          {intro.subtitle}
        </p>

        <div className="space-y-4 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed max-w-[76ch] mb-6">
          {intro.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Dual-track Contact Chips + Timeline Prompt */}
        <div className="pt-5 border-t border-[var(--border)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2.5">
            {([contacts.industry, contacts.research] as const).map((contact) => {
              const isCopied = copiedEmail === contact.email;
              return (
                <button
                  key={contact.email}
                  type="button"
                  onClick={() => handleCopyEmail(contact.email)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-inset)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                  title={language === 'pt' ? 'Clique para copiar e-mail' : 'Click to copy email'}
                >
                  {isCopied ? <CheckIcon /> : <MailIcon />}
                  <span className="text-[var(--text-muted)]">{contact.label[language]}:</span>
                  <span className="font-semibold">
                    {isCopied
                      ? language === 'pt'
                        ? 'Copiado!'
                        : 'Copied!'
                      : contact.email}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={scrollToTimeline}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm font-mono text-xs font-bold border border-[var(--border-strong)] bg-[var(--accent)] text-[#09090b] shadow-[3px_3px_0px_var(--border-strong)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer shrink-0"
          >
            <span>{language === 'pt' ? 'Ver linha do tempo (2022–2026)' : 'Explore timeline (2022–2026)'}</span>
            <ArrowDownIcon />
          </button>
        </div>
      </motion.section>

      {/* Optional Timeline Section */}
      <section id="about-timeline" aria-labelledby="timeline-heading" className="scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs text-[var(--accent)] font-semibold uppercase tracking-wider mb-1">
              {language === 'pt' ? 'TRAJETÓRIA ANO A ANO' : 'YEAR-BY-YEAR JOURNEY'}
            </p>
            <h2 id="timeline-heading" className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] font-display">
              {language === 'pt' ? 'Linha do Tempo (2022 – 2026)' : 'Timeline (2022 – 2026)'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
              {intro.timelinePrompt}
            </p>
          </div>
        </div>

        {/* Sticky Year Selector + Category Filters */}
        <div className="sticky top-[68px] z-20 mb-8 space-y-2">
          <nav
            aria-label={language === 'pt' ? 'Navegação por ano' : 'Timeline year navigation'}
            className="py-2.5 px-3 rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] shadow-[4px_4px_0px_var(--border)] flex flex-wrap items-center gap-2"
          >
            <span className="font-mono text-[11px] text-[var(--text-muted)] uppercase tracking-wider px-1 shrink-0">
              {language === 'pt' ? 'Ano:' : 'Year:'}
            </span>
            {filteredTimeline.map((entry) => {
              const isActive = activeYear === entry.year;
              return (
                <button
                  key={entry.year}
                  type="button"
                  onClick={() => scrollToYear(entry.year)}
                  className={`relative font-mono text-xs font-bold px-3 py-1 rounded-sm border transition-colors duration-150 cursor-pointer shrink-0 ${
                    isActive
                      ? 'text-[#09090b] border-[var(--border-strong)] shadow-[2px_2px_0px_var(--border-strong)]'
                      : 'bg-[var(--surface-inset)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="about-active-year"
                      className="absolute inset-0 bg-[var(--accent)] rounded-sm -z-0"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                    />
                  )}
                  <span className="relative z-10">{entry.year}</span>
                </button>
              );
            })}
          </nav>

          {/* Category Filter Chips */}
          <div
            role="group"
            aria-label={language === 'pt' ? 'Filtrar marcos por categoria' : 'Filter milestones by category'}
            className="flex flex-wrap items-center gap-1.5 px-1"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`font-mono text-[11px] px-2.5 py-1 rounded-sm border transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[var(--surface)] border-[var(--accent)] text-[var(--accent)] font-bold'
                  : 'bg-[var(--surface-inset)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {language === 'pt' ? 'Todos' : 'All'}
            </button>
            {availableCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`font-mono text-[11px] px-2.5 py-1 rounded-sm border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--surface)] border-[var(--accent)] text-[var(--accent)] font-bold'
                      : 'bg-[var(--surface-inset)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {categoryLabels[cat][language]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline Spine & Year Articles */}
        <div className="relative pl-4 sm:pl-8 border-l-2 border-[var(--border-strong)] space-y-12">
          {filteredTimeline.map((entry) => {
            const locale = entry[language];
            const milestones = entry.milestonesForLang;
            const hasImages = entry.images.length > 0 && selectedCategory === 'all';

            return (
              <motion.article
                key={entry.year}
                id={`year-${entry.year}`}
                data-year={entry.year}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
                }
                className="relative scroll-mt-36"
              >
                {/* Year Node Marker */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[41px] top-1 w-4 h-4 rounded-sm bg-[var(--accent)] border-2 border-[var(--bg)] shadow-[0_0_0_2px_var(--border-strong)]"
                />

                {/* Year Header */}
                <div className="mb-5">
                  <div className="inline-flex items-center gap-2.5 mb-2">
                    <span className="font-mono text-sm sm:text-base font-extrabold px-2.5 py-0.5 rounded-sm bg-[var(--surface)] border-2 border-[var(--border-strong)] text-[var(--accent)] shadow-[3px_3px_0px_var(--border)]">
                      {entry.year}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] font-display">
                      {locale.headline}
                    </h3>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-[74ch]">
                    {locale.summary}
                  </p>
                </div>

                {/* Year Content: 2-col Milestones + Compact Photo Strip */}
                <div className="space-y-6">
                  {/* Milestones Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {milestones.map((item) => (
                      <motion.div
                        key={item.id}
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        transition={{ duration: 0.15 }}
                        className="border border-[var(--border-strong)] bg-[var(--surface)] rounded-sm p-4 shadow-[3px_3px_0px_var(--border)] hover:border-[var(--accent)] hover:shadow-[4px_4px_0px_var(--accent)] transition-colors flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <span className="font-mono text-[11px] font-bold text-[var(--accent)]">
                              {item.date}
                            </span>
                            <span
                              className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm border ${getCategoryBadgeClass(
                                item.category
                              )}`}
                            >
                              {categoryLabels[item.category][language]}
                            </span>
                          </div>
                          <h4 className="text-sm sm:text-[15px] font-bold text-[var(--text-primary)] mb-1">
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Compact Photo Mosaic */}
                  {hasImages && (
                    <div className="border border-[var(--border)] bg-[var(--surface-inset)] rounded-sm p-3.5 sm:p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                          {language === 'pt'
                            ? `Registros de ${entry.year} · ${entry.images.length} ${entry.images.length === 1 ? 'foto' : 'fotos'}`
                            : `${entry.year} Gallery · ${entry.images.length} ${entry.images.length === 1 ? 'photo' : 'photos'}`}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--accent)]">
                          {language === 'pt' ? 'Clique para ampliar' : 'Click to enlarge'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                        {entry.images.map((img, idx) => (
                          <figure
                            key={img.src}
                            className="group border border-[var(--border-strong)] bg-[var(--surface)] rounded-sm overflow-hidden shadow-[3px_3px_0px_var(--border)] hover:border-[var(--accent)] hover:shadow-[4px_4px_0px_var(--accent)] transition-all duration-150 flex flex-col"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setLightbox({
                                  images: entry.images,
                                  index: idx,
                                  year: entry.year,
                                })
                              }
                              className="relative block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                              aria-label={
                                language === 'pt'
                                  ? `Ampliar imagem: ${img.caption.pt}`
                                  : `Enlarge image: ${img.caption.en}`
                              }
                            >
                              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg)]">
                                <img
                                  src={img.src}
                                  alt={img.alt[language]}
                                  loading="lazy"
                                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300 motion-reduce:transition-none motion-reduce:transform-none"
                                />
                              </div>
                              <span
                                aria-hidden="true"
                                className="absolute top-1.5 right-1.5 p-1 rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] opacity-80 group-hover:opacity-100 group-hover:border-[var(--accent)] transition-opacity"
                              >
                                <ZoomIcon />
                              </span>
                            </button>
                            <figcaption className="px-2.5 py-2 text-[11px] leading-snug text-[var(--text-secondary)] border-t border-[var(--border)] bg-[var(--surface)] line-clamp-2 flex-grow">
                              {img.caption[language]}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={
              language === 'pt'
                ? `Galeria de fotos de ${lightbox.year}`
                : `Photo gallery from ${lightbox.year}`
            }
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09090b]/85 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border-2 border-[var(--border-strong)] bg-[var(--surface)] rounded-sm shadow-[8px_8px_0px_var(--accent)] overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[var(--surface-inset)]">
                <span className="font-mono text-xs font-bold text-[var(--accent)]">
                  {lightbox.year} · {lightbox.index + 1} / {lightbox.images.length}
                </span>
                <button
                  type="button"
                  onClick={handleCloseLightbox}
                  aria-label={language === 'pt' ? 'Fechar galeria' : 'Close gallery'}
                  className="p-1 rounded-sm border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className="relative flex items-center justify-center bg-[var(--bg)] max-h-[72vh]">
                <img
                  src={lightbox.images[lightbox.index].src}
                  alt={lightbox.images[lightbox.index].alt[language]}
                  className="max-h-[72vh] w-auto object-contain"
                />

                {lightbox.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleStepLightbox(-1)}
                      aria-label={language === 'pt' ? 'Foto anterior' : 'Previous photo'}
                      className="absolute left-3 p-2 rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[3px_3px_0px_var(--border)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      <ChevronIcon direction="left" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStepLightbox(1)}
                      aria-label={language === 'pt' ? 'Próxima foto' : 'Next photo'}
                      className="absolute right-3 p-2 rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[3px_3px_0px_var(--border)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      <ChevronIcon direction="right" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-4 py-3 border-t border-[var(--border)] bg-[var(--surface-inset)]">
                <p className="text-xs sm:text-sm text-[var(--text-primary)]">
                  {lightbox.images[lightbox.index].caption[language]}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
