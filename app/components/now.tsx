import { Container } from "./container";
import { SpotlightCard } from "./spotlight-card";

const FOCUS = [
  {
    n: "01",
    title: "Plataforma de Dados",
    desc: "Lakehouse em produção na GCP — Airflow 3, dbt + MetricFlow e BigQuery, catálogo declarativo, mascaramento com policy tags e governança no OpenMetadata e no Dataplex.",
    tags: ["BigQuery", "dbt", "Airflow 3", "OpenMetadata"],
  },
  {
    n: "02",
    title: "Agentes de IA",
    desc: "Sistemas multi-agentes em produção — Google ADK no Vertex AI, servidores MCP, RAG, guardrails de execução e avaliação automatizada (evals).",
    tags: ["Vertex AI", "Google ADK", "MCP", "Evals"],
  },
  {
    n: "03",
    title: "Arquitetura Backend",
    desc: "APIs e plataformas onde dados e inteligência se encontram — serviços multiempresa no Cloud Run com Terraform, produtos de dados fullstack (Next.js) e integrações corporativas.",
    tags: ["Python", "FastAPI", "Terraform", "Cloud Run"],
  },
] as const;

export function Now() {
  return (
    <section
      id="now"
      className="border-t border-(--border) px-[clamp(20px,5vw,64px)] py-[clamp(52px,8vw,96px)]"
    >
      <Container>
        <div
          data-reveal
          className="mb-10 flex flex-wrap items-baseline justify-between gap-4"
        >
          <h2 className="font-mono text-base font-medium text-(--text) sm:text-lg">
            <span className="tabular text-(--accent)">[ 01 ]</span> agora
            <span className="text-(--dim)"> — ps aux</span>
          </h2>
          <span className="font-mono text-xs text-(--dim)">
            frentes em produção
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {FOCUS.map((item) => (
            <SpotlightCard
              key={item.n}
              data-reveal
              className="flex flex-col justify-between gap-6 border border-(--border) bg-(--surface) p-6 transition-colors duration-300 hover:border-(--accent-border)"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="tabular text-(--accent)">{item.n}</span>
                  <span className="text-[10px] text-(--dim) uppercase">
                    ativo
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-(--text)">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-(--dim)">
                  {item.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-(--border) pt-4 font-mono">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-(--border) bg-(--bg) px-2 py-0.5 text-[11px] text-(--dim)"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
