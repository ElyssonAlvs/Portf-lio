import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../i18n/translations';
import { projects } from '../../data/projects';
import { ArchitectureDiagram } from '../../components/sections/Projects/ArchitectureDiagram';
import { Button } from '../../components/ui/button';
import styles from './ProjectDetail.module.css';

const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ExternalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const TECH_USAGE: Record<string, { pt: string; en: string }> = {
  FastMCP: {
    pt: 'Isola as ferramentas do agente via protocolo MCP (stdio), evitando acesso direto do modelo ao banco.',
    en: 'Isolates agent tools via MCP (stdio), preventing direct model access to the database.',
  },
  LangGraph: {
    pt: 'Orquestra o fluxo em grafo de estados, controlando transições, ciclos e retomada de execução.',
    en: 'Orchestrates the workflow as a state graph, controlling transitions, loops, and execution resume.',
  },
  LangChain: {
    pt: 'Padroniza a comunicação com os LLMs, prompts estruturados e parsing de respostas.',
    en: 'Standardizes LLM communication, structured prompts, and response parsing.',
  },
  LangSmith: {
    pt: 'Registra telemetria de execução, latência, consumo de tokens e taxa de sucesso dos experimentos.',
    en: 'Tracks execution telemetry, latency, token usage, and experiment success rates.',
  },
  PostgreSQL: {
    pt: 'Persistência relacional transacional (ACID) para garantir consistência dos dados e evitar conflitos.',
    en: 'Transactional relational storage (ACID) ensuring data consistency and preventing conflicts.',
  },
  Docker: {
    pt: 'Empacota aplicação e banco em containers reproduzíveis para desenvolvimento e produção.',
    en: 'Packages app and database into reproducible containers for development and production.',
  },
  Groq: {
    pt: 'Fornece inferência de LLM em baixa latência (LPU) para extração e raciocínio rápido.',
    en: 'Provides low-latency LLM inference (LPU) for fast extraction and reasoning.',
  },
  Python: {
    pt: 'Linguagem principal do backend, regras de negócio, tipagem e scripts de execução.',
    en: 'Core backend language for business logic, typing, and execution scripts.',
  },
  n8n: {
    pt: 'Recebe webhooks do Telegram, sanitiza entradas e roteia eventos para a API.',
    en: 'Receives Telegram webhooks, sanitizes inputs, and routes events to the API.',
  },
  ChromaDB: {
    pt: 'Banco vetorial para indexar histórico e realizar buscas semânticas por contexto.',
    en: 'Vector database for indexing history and running contextual semantic searches.',
  },
  Telegram: {
    pt: 'Interface conversacional onde o usuário envia despesas por texto ou áudio.',
    en: 'Conversational interface where users submit expenses via text or audio.',
  },
  FastAPI: {
    pt: 'Expõe endpoints REST assíncronos de alta performance e executa os cálculos determinísticos.',
    en: 'Exposes high-performance async REST endpoints and executes deterministic calculations.',
  },
  CrewAI: {
    pt: 'Coordena múltiplos agentes especialistas (Planejador, Executor, Revisor) em tarefas abertas.',
    en: 'Coordinates multiple specialist agents (Planner, Executor, Reviewer) on open-ended tasks.',
  },
  Pydantic: {
    pt: 'Valida contratos de entrada e saída em tempo de execução com tipagem estrita.',
    en: 'Validates input and output contracts at runtime with strict typing.',
  },
  Ollama: {
    pt: 'Permite executar modelos localmente (offline) sem depender de APIs externas.',
    en: 'Enables running local models (offline) without relying on external APIs.',
  },
  pytest: {
    pt: 'Executa a suíte de testes automatizados (343 testes) garantindo confiabilidade das regras.',
    en: 'Runs the automated test suite (343 tests) ensuring rule reliability.',
  },
};

export const ProjectDetail = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { language } = useLanguage();
  const navigate = useNavigate();
  const t = translations[language].project_detail;

  const currentIndex = projects.findIndex((p) => p.id === projectId);
  const project = currentIndex !== -1 ? projects[currentIndex] : null;

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (project) {
      document.title = `${project.name} | Elysson Alves`;
    }
  }, [projectId, project]);

  const handleBackToPortfolio = () => {
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  if (!project) {
    return (
      <div className={styles.detailContainer}>
        <div className="py-20 text-center flex flex-col items-center justify-center gap-4">
          <h2 className="text-xl font-bold font-display text-[var(--text-primary)]">
            {t.not_found_title}
          </h2>
          <p className="text-sm text-[var(--text-muted)] max-w-md">
            {t.not_found_desc}
          </p>
          <Button onClick={handleBackToPortfolio} variant="outline" className="font-mono text-xs">
            <ArrowLeftIcon />
            <span>{t.back}</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.detailContainer}>
      {/* Botão Superior Voltar */}
      <div>
        <button type="button" onClick={handleBackToPortfolio} className={styles.backBtn}>
          <ArrowLeftIcon />
          <span>{t.back}</span>
        </button>
      </div>

      {/* Header do Projeto */}
      <header className={styles.headerSection}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className={styles.title}>{project.name}</h1>

          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-9 px-3 rounded-sm border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[3px_3px_0px_var(--border)] hover:border-[var(--accent)] hover:shadow-[4px_4px_0px_var(--accent)] font-mono text-xs gap-1.5 transition-all"
          >
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              <span>{t.github_repo}</span>
              <ExternalIcon />
            </a>
          </Button>
        </div>

        <p className={styles.subtitle}>{project.subtitle[language]}</p>
      </header>

      {/* 1. Contexto & 2. Como foi feito */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-sm border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-[4px_4px_0px_var(--border)] flex flex-col gap-2">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
            {language === 'pt' ? '1. Contexto' : '1. Context'}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.problem[language]}
          </p>
        </div>

        <div className="rounded-sm border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-[4px_4px_0px_var(--border)] flex flex-col gap-2">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
            {language === 'pt' ? '2. Como foi feito' : '2. How it was built'}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.solution[language]}
          </p>
          <p className="text-xs leading-relaxed text-[var(--text-muted)] pt-2 border-t border-[var(--border)]">
            <strong className="text-[var(--text-primary)]">{project.adr.decision[language]}:</strong>{' '}
            {project.adr.rationale[language]}
          </p>
        </div>
      </section>

      {/* 3. Tecnologias usadas — como e para quê */}
      <section className="flex flex-col gap-3">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
          {language === 'pt'
            ? '3. Tecnologias usadas — como e para quê'
            : '3. Technologies used — how and why'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {project.tags.map((tag, idx) => {
            const label = typeof tag === 'string' ? tag : tag[language];
            const usage = TECH_USAGE[label]?.[language] ?? (
              language === 'pt'
                ? 'Componente central na arquitetura e execução do projeto.'
                : 'Core component in the project architecture and runtime.'
            );

            return (
              <div
                key={idx}
                className="rounded-sm border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] p-3.5 shadow-[3px_3px_0px_var(--border)] flex flex-col gap-1.5"
              >
                <span className="font-mono text-xs font-bold text-[var(--accent)]">
                  {label}
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {usage}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Pipeline dos dados (Início -> Etapas -> Retorno Final) */}
      <section className="flex flex-col gap-3">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
          {language === 'pt'
            ? '4. Pipeline dos dados (Início → Etapas → Retorno Final)'
            : '4. Data Pipeline (Input → Stages → Final Output)'}
        </h2>

        <ArchitectureDiagram project={project} language={language} />
      </section>

      {/* Navegação Inferior Anterior / Próximo */}
      <footer className={styles.navBottom}>
        <div>
          {prevProject ? (
            <Link to={`/project/${prevProject.id}`} className={styles.navBtn}>
              <ArrowLeftIcon />
              <span>{prevProject.name}</span>
            </Link>
          ) : (
            <button type="button" onClick={handleBackToPortfolio} className={styles.navBtn}>
              <ArrowLeftIcon />
              <span>{t.portfolio_home}</span>
            </button>
          )}
        </div>

        <div>
          {nextProject ? (
            <Link to={`/project/${nextProject.id}`} className={styles.navBtn}>
              <span>{nextProject.name}</span>
              <ArrowRightIcon />
            </Link>
          ) : (
            <button type="button" onClick={handleBackToPortfolio} className={styles.navBtn}>
              <span>{t.portfolio_home}</span>
              <ArrowRightIcon />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};
