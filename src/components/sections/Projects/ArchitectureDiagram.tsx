import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../../../data/projects';

interface ArchitectureDiagramProps {
  project: Project;
  language: 'pt' | 'en';
}

interface UmlClassSpec {
  className: string;
  attributes: string;
  method: string;
}

const UML_CLASS_SPECS: Record<string, UmlClassSpec> = {
  // Agentic Triage Engine
  'agentic-triage:client': {
    className: 'WebhookController',
    attributes: 'req: TriagePayload',
    method: 'ingest(req) → Context',
  },
  'agentic-triage:router': {
    className: 'ZeroCostRouter',
    attributes: 'sqlRules: QueryMap',
    method: 'route(ctx) → Decision',
  },
  'agentic-triage:langgraph': {
    className: 'TriageStateGraph',
    attributes: 'state: AgentState',
    method: 'step(state) → Action',
  },
  'agentic-triage:fastmcp': {
    className: 'FastMCPStdio',
    attributes: 'transport: stdio',
    method: 'invoke(tool) → Result',
  },
  'agentic-triage:db': {
    className: 'PostgresACIDRepo',
    attributes: 'pool: AsyncPG',
    method: 'commitTx() → SlotDTO',
  },
  'agentic-triage:hil': {
    className: 'SupervisorGate',
    attributes: 'interrupt: bool',
    method: 'approve() → FinalTriage',
  },

  // FinanceBOT
  'finance-bot:telegram': {
    className: 'TelegramBotUI',
    attributes: 'update: MsgEvent',
    method: 'parseInput() → RawMsg',
  },
  'finance-bot:n8n': {
    className: 'WebhookSwitch',
    attributes: 'schema: EventRule',
    method: 'sanitize() → CleanDTO',
  },
  'finance-bot:groq': {
    className: 'GroqLlamaClient',
    attributes: 'model: llama-3.3-70b',
    method: 'extract() → ExpenseJSON',
  },
  'finance-bot:fastapi': {
    className: 'AnalyticsService',
    attributes: 'ledger: DecimalStore',
    method: 'compute() → Balance',
  },
  'finance-bot:chromadb': {
    className: 'ChromaVectorStore',
    attributes: 'index: Embeddings',
    method: 'query(ctx) → Report',
  },

  // TaskAgentV2
  'task-agent:ui': {
    className: 'ChatGatewayUI',
    attributes: 'goal: TaskPrompt',
    method: 'dispatch() → TaskDTO',
  },
  'task-agent:gateway': {
    className: 'DualEngineRouter',
    attributes: 'mode: EngineType',
    method: 'selectEngine() → Mode',
  },
  'task-agent:crewai': {
    className: 'CrewAISpecialists',
    attributes: 'agents: Agent[3]',
    method: 'collaborate() → Draft',
  },
  'task-agent:langgraph': {
    className: 'StrictFlowGraph',
    attributes: 'schema: PydanticV2',
    method: 'execute() → Verified',
  },
  'task-agent:domain_db': {
    className: 'TaskDomainDB',
    attributes: 'auditLog: Postgres',
    method: 'persist() → TaskResult',
  },

  // REIC_WESAAC_code
  'reic-wesaac-code:cli': {
    className: 'ScenarioRunnerCLI',
    attributes: 'scenario: ScenarioDTO',
    method: 'load() → SprintInput',
  },
  'reic-wesaac-code:configs': {
    className: 'PromptYAMLRegistry',
    attributes: 'prompts: BARTConfig',
    method: 'bind(role) → Prompt',
  },
  'reic-wesaac-code:langgraph': {
    className: 'BDISprintGraph',
    attributes: 'agents: BDIState',
    method: 'deliberate() → Plan',
  },
  'reic-wesaac-code:guardrail': {
    className: 'ConstraintValidator',
    attributes: 'offlineMock: bool',
    method: 'verify() → ValidPlan',
  },
  'reic-wesaac-code:evals': {
    className: 'LangSmithEvaluator',
    attributes: 'runs: TelemetryLog',
    method: 'export() → ReportOut',
  },
};

const FINAL_OUTPUTS: Record<string, { pt: string; en: string }> = {
  'agentic-triage': {
    pt: 'Retorna a classificação clínica do paciente, agendamento confirmado no PostgreSQL sem conflitos ou encaminhamento para revisão médica.',
    en: 'Returns patient clinical triage classification, conflict-free PostgreSQL booking, or escalation for medical review.',
  },
  'finance-bot': {
    pt: 'Retorna no Telegram o lançamento categorizado, saldo atualizado com cálculo exato e resumo contextual das despesas.',
    en: 'Returns categorized expense confirmation in Telegram, exact updated balance, and contextual spending summary.',
  },
  'task-agent': {
    pt: 'Retorna o plano ou tarefa executada com saída tipada (Pydantic), registrada no PostgreSQL com histórico auditável.',
    en: 'Returns the executed plan or task with typed Pydantic output, persisted in PostgreSQL with an auditable trail.',
  },
  'reic-wesaac-code': {
    pt: 'Retorna a alocação otimizada da sprint respeitando 100% das restrições, além de relatórios de métricas em JSON, Markdown, CSV e LaTeX.',
    en: 'Returns optimized sprint allocation respecting 100% of constraints, plus metric reports in JSON, Markdown, CSV, and LaTeX.',
  },
};

const ChevronDownIcon = ({ open }: { open: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180 text-[var(--accent)]' : 'text-[var(--text-muted)]'}`}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

export const ArchitectureDiagram = ({ project, language }: ArchitectureDiagramProps) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const firstId = project.nodes[0]?.id;
    return firstId ? { [firstId]: true } : {};
  });

  const toggleNode = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allOpen = project.nodes.every((n) => openIds[n.id]);
  const toggleAll = () => {
    if (allOpen) {
      setOpenIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const n of project.nodes) next[n.id] = true;
      setOpenIds(next);
    }
  };

  const finalOutput = FINAL_OUTPUTS[project.id]?.[language] ?? project.solution[language];

  return (
    <section aria-label={`${project.name} Pipeline`} className="w-full flex flex-col gap-4">
      {/* Barra superior com controle de expandir/recolher */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {language === 'pt'
            ? `${project.nodes.length} marcos de execução até o retorno`
            : `${project.nodes.length} execution milestones to output`}
        </span>
        <button
          type="button"
          onClick={toggleAll}
          className="font-mono text-xs text-[var(--accent)] hover:underline cursor-pointer"
        >
          {allOpen
            ? (language === 'pt' ? 'Recolher tudo' : 'Collapse all')
            : (language === 'pt' ? 'Expandir tudo' : 'Expand all')}
        </button>
      </div>

      {/* Timeline Vertical de Marcos do Pipeline */}
      <div className="relative pl-6 sm:pl-8 flex flex-col gap-4">
        {/* Linha vertical conectora do pipeline */}
        <div
          aria-hidden="true"
          className="absolute left-[11px] sm:left-[15px] top-4 bottom-6 w-[2px] bg-[var(--border-strong)]"
        />

        {project.nodes.map((node, index) => {
          const isOpen = Boolean(openIds[node.id]);
          const stepNumber = String(index + 1).padStart(2, '0');
          const uml = UML_CLASS_SPECS[`${project.id}:${node.id}`] ?? {
            className: node.label.replace(/\s+/g, ''),
            attributes: `role: ${node.id}`,
            method: 'process() → Output',
          };

          return (
            <div key={node.id} className="relative">
              {/* Marcador numérico na linha do pipeline */}
              <div
                aria-hidden="true"
                className={`absolute -left-6 sm:-left-8 top-4 w-6 h-6 sm:w-8 sm:h-8 rounded-sm border-[1.5px] flex items-center justify-center font-mono text-[10px] sm:text-xs font-bold transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[var(--accent)] text-[#09090b] border-[var(--accent)] shadow-[2px_2px_0px_var(--border-strong)]'
                    : 'bg-[var(--surface)] text-[var(--accent)] border-[var(--border-strong)]'
                }`}
              >
                {stepNumber}
              </div>

              {/* Card do Marco com Dropdown */}
              <div
                className={`rounded-sm border-[1.5px] bg-[var(--surface)] transition-all duration-150 ${
                  isOpen
                    ? 'border-[var(--accent)] shadow-[4px_4px_0px_var(--accent)]'
                    : 'border-[var(--border-strong)] shadow-[3px_3px_0px_var(--border)] hover:border-[var(--accent)]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`milestone-body-${node.id}`}
                  onClick={() => toggleNode(node.id)}
                  className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 min-w-0">
                    <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                      {uml.className}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {node.role[language]}
                    </span>
                    <span className="hidden md:inline-block font-mono text-[11px] text-[var(--accent)] bg-[var(--surface-inset)] px-2 py-0.5 rounded-sm border border-[var(--border)]">
                      {uml.method}
                    </span>
                  </div>

                  <ChevronDownIcon open={isOpen} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`milestone-body-${node.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-3 border-t border-[var(--border)] flex flex-col gap-2.5 bg-[var(--surface-inset)]/40">
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {node.detail[language]}
                        </p>
                        <div className="flex flex-wrap gap-3 font-mono text-[11.5px]">
                          <span className="text-[var(--text-muted)]">
                            - {uml.attributes}
                          </span>
                          <span className="text-[var(--accent)]">
                            + {uml.method}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}

        {/* Marco Final: Retorno do Projeto */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -left-6 sm:-left-8 top-4 w-6 h-6 sm:w-8 sm:h-8 rounded-sm border-[1.5px] border-[var(--state-verified)] bg-[var(--state-verified)] text-[#09090b] flex items-center justify-center shadow-[2px_2px_0px_var(--border-strong)]"
          >
            <CheckCircleIcon />
          </div>

          <div className="rounded-sm border-[1.5px] border-[var(--state-verified)] bg-[var(--surface)] px-4 py-4 shadow-[4px_4px_0px_var(--state-verified)] flex flex-col gap-1.5">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--state-verified)]">
              {language === 'pt' ? 'Retorno Final' : 'Final Output'}
            </span>
            <p className="text-sm text-[var(--text-primary)] leading-relaxed">
              {finalOutput}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
