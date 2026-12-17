import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../../../contexts/LanguageContext';
import { translations } from '../../../i18n/translations';
import { projects } from '../../../data/projects';
import knowledgeData from '../../../data/knowledge.json';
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
  const recentRepos = Array.isArray(knowledgeData.githubRepositories)
    ? knowledgeData.githubRepositories.slice(0, 5)
    : [];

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
                    rel="noopener noreferrer"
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

      {/* Repositórios recentes do GitHub + CTA */}
      <div className="mt-6 border border-[var(--border-strong)] bg-[var(--surface)] rounded-sm p-4 shadow-[3px_3px_0px_var(--border)] space-y-4">
        {recentRepos.length > 0 && (
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
              {language === 'pt'
                ? 'Atividade recente no GitHub (5 repositórios)'
                : 'Recent GitHub activity (5 repositories)'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {recentRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-[var(--border)] bg-[var(--surface-inset)] rounded-sm p-2.5 hover:border-[var(--accent)] transition-colors flex flex-col justify-between gap-1.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] truncate">
                      {repo.name}
                    </span>
                    <ExternalIcon />
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] line-clamp-2 leading-snug">
                    {repo.description || (language === 'pt' ? 'Repositório público' : 'Public repository')}
                  </p>
                  {repo.language && repo.language !== 'Unknown' && (
                    <span className="font-mono text-[10px] text-[var(--accent)]">
                      {repo.language}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {language === 'pt'
              ? 'Quer explorar mais projetos, APIs e experimentos?'
              : 'Want to explore more projects, APIs, and experiments?'}
          </p>
          <a
            href="https://github.com/ElyssonAlvs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold px-3.5 py-2 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-inset)] text-[var(--accent)] hover:border-[var(--accent)] hover:shadow-[3px_3px_0px_var(--accent)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150 w-fit shrink-0"
          >
            <span>
              {language === 'pt' ? 'Visitar GitHub completo' : 'Visit full GitHub'}
            </span>
            <ExternalIcon />
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
};
