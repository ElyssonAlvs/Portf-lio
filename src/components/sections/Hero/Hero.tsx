import { Link } from 'react-router-dom';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { useLanguage } from '../../../contexts/LanguageContext';
import { translations } from '../../../i18n/translations';
import { AnimatedSection } from '../../ui/AnimatedSection/AnimatedSection';
import { Button } from '../../ui/button';
import cvFile from '../../../assets/cv/Elysson_Alves_CV.pdf';
import elyssonImg from '../../../assets/images/elysson.jpg';

interface HeroProps {
  setActiveTab?: (tab: string) => void;
}

const ArrowDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </svg>
);

const ExternalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export const Hero = ({ setActiveTab }: HeroProps) => {
  const { language } = useLanguage();
  const tHero = translations[language].hero;
  const tAbout = translations[language].about;
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: prefersReducedMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { staggerChildren: 0.07, delayChildren: 0.04 },
    },
  };

  const itemVariants: Variants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    if (setActiveTab) {
      setActiveTab(id);
    }
  };

  return (
    <AnimatedSection id="hero" className="w-full">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="pt-6 sm:pt-10 pb-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Coluna Esquerda: Neo-Brutalism Técnico */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Indicador sutil de status */}
            <motion.div
              variants={itemVariants}
              className="font-mono text-xs text-[var(--accent)] font-semibold inline-flex items-center gap-2 mb-3.5 px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--surface)] rounded-sm w-fit shadow-[3px_3px_0px_var(--border)]"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--state-verified)] inline-block animate-pulse motion-reduce:animate-none shrink-0" />
              <span>
                {language === 'pt'
                  ? 'Disponível para projetos'
                  : 'Available for projects'}
              </span>
            </motion.div>

            {/* Nome */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.08] font-extrabold tracking-tight text-[var(--text-primary)] font-display mb-2.5"
            >
              Elysson Alves
            </motion.h1>

            {/* Cargo */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg font-semibold text-[var(--text-secondary)] mb-4"
            >
              {tHero.role}
            </motion.p>

            {/* Bio editorial fluida */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed max-w-[62ch] mb-6"
            >
              {tAbout.bio}{' '}
              <Link
                to="/about"
                className="inline-flex items-center font-mono text-xs sm:text-[13px] font-bold text-[var(--accent)] hover:text-[var(--accent-hover)] underline underline-offset-4 decoration-2 transition-colors"
              >
                {language === 'pt' ? 'sobre mim...' : 'about me...'}
              </Link>
            </motion.p>

            {/* Ações Neo-Brutalistas */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              <Button
                onClick={() => scrollToSection('projects')}
                size="sm"
                className="h-9 px-4 rounded-sm font-mono text-xs font-bold transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 shadow-[3px_3px_0px_var(--accent)] hover:shadow-[5px_5px_0px_var(--accent)] whitespace-nowrap bg-[#09090b] text-[#ffffff] hover:bg-[#18181b] dark:bg-[#ffffff] dark:text-[#09090b] dark:hover:bg-[#f4f4f5] border border-[var(--border-strong)] gap-1.5 cursor-pointer"
              >
                <span>{tHero.cta_projects}</span>
                <ArrowDownIcon />
              </Button>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-9 px-3 rounded-sm font-mono text-xs border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[3px_3px_0px_var(--border)] hover:border-[var(--accent)] hover:shadow-[5px_5px_0px_var(--accent)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap gap-1.5"
              >
                <a href="https://github.com/ElyssonAlvs" target="_blank" rel="noopener noreferrer">
                  <GitHubIcon />
                  <span>{tHero.cta_github}</span>
                  <ExternalIcon />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-9 px-3 rounded-sm font-mono text-xs border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[3px_3px_0px_var(--border)] hover:border-[var(--accent)] hover:shadow-[5px_5px_0px_var(--accent)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap gap-1.5"
              >
                <a href="https://linkedin.com/in/elysson-alves" target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon />
                  <span>{tHero.cta_linkedin}</span>
                  <ExternalIcon />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-9 px-3 rounded-sm font-mono text-xs border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[3px_3px_0px_var(--border)] hover:border-[var(--accent)] hover:shadow-[5px_5px_0px_var(--accent)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap gap-1.5"
              >
                <a href={cvFile} download="Elysson_Alves_CV.pdf">
                  <DownloadIcon />
                  <span>{tHero.cta_cv}</span>
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Coluna Direita: Foto em Moldura Neo-Brutalista */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative group">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,var(--accent-glow)_0%,transparent_70%)] pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />
              <img
                src={elyssonImg}
                alt="Elysson Alves"
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[330px] lg:h-[330px] xl:w-[356px] xl:h-[356px] rounded-sm object-cover object-[center_20%] border-2 border-[var(--border-strong)] shadow-[7px_7px_0px_var(--accent)] group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-[10px_10px_0px_var(--accent)] transition-all duration-200 motion-reduce:transition-none motion-reduce:transform-none"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatedSection>
  );
};
