import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../../../contexts/LanguageContext';
import { translations } from '../../../i18n/translations';
import { projects } from '../../../data/projects';
import { AnimatedSection } from '../../ui/AnimatedSection/AnimatedSection';
import { SectionTitle } from '../../ui/SectionTitle/SectionTitle';
import styles from './Projects.module.css';

const ExternalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export const Projects = () => {
  const { language } = useLanguage();
  const t = translations[language].projects;

  return (
    <AnimatedSection id="projects" className="w-full">
      <SectionTitle title={t.title} />

      <div className={styles.grid}>
        {projects.map((project, index) => {
          return (
            <motion.article
              key={project.id}
              className={styles.card}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.cardBody}>
                {/* Título do Projeto */}
                <h3 className={styles.projectName}>
                  {project.name}
                </h3>

                {/* Descrição Factual e Concisa */}
                <p className={styles.itemDesc}>
                  {project.description[language]}
                </p>
              </div>

              <div className={styles.cardFooter}>
                {/* Stacks usadas no projeto */}
                <div className={styles.techStackList}>
                  {project.tags.map((tag, idx) => {
                    const label = typeof tag === 'string' ? tag : tag[language];
                    return (
                      <span key={idx} className={styles.techTag}>
                        {label}
                      </span>
                    );
                  })}
                </div>

                {/* Ações */}
                <div className={styles.actions}>
                  <Link
                    to={`/project/${project.id}`}
                    className={styles.archLink}
                    aria-label={`${t.view_architecture}: ${project.name}`}
                  >
                    <span>{t.view_architecture}</span>
                    <ArrowRightIcon />
                  </Link>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.githubLink}
                    aria-label={`GitHub ${project.name}`}
                  >
                    <span>{t.github_repo}</span>
                    <ExternalIcon />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* CTA para mais projetos no GitHub */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[var(--border-strong)] bg-[var(--surface)] rounded-sm px-4 py-3 shadow-[3px_3px_0px_var(--border)]">
        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
          {language === 'pt'
            ? 'Quer explorar mais projetos, APIs e experimentos?'
            : 'Want to explore more projects, APIs, and experiments?'}
        </p>
        <a
          href="https://github.com/ElyssonAlvs"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold px-3.5 py-2 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-inset)] text-[var(--accent)] hover:border-[var(--accent)] hover:shadow-[3px_3px_0px_var(--accent)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150 w-fit shrink-0"
        >
          <span>
            {language === 'pt' ? 'Visitar GitHub completo' : 'Visit full GitHub'}
          </span>
          <ExternalIcon />
        </a>
      </div>
    </AnimatedSection>
  );
};
