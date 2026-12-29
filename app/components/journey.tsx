import { RESUME_URL } from "@/app/lib/site";
import { Container } from "./container";
import { NewTabHint } from "./new-tab-hint";

type Role = {
  start: string;
  end: string | null;
  startLabel: string;
  endLabel: string;
  title: string;
  company: string;
  summary: string;
};

const ROLES: Role[] = [
  {
    start: "2026-10",
    end: null,
    startLabel: "out 2026",
    endLabel: "atual",
    title: "Engenheiro de Dados",
    company: "Scheffer",
    summary:
      "Lakehouse na GCP em produção, plataforma multiempresa de dados agronômicos e governança com policy tags, OpenMetadata e Dataplex.",
  },
  {
    start: "2024-02",
    end: "2026-09",
    startLabel: "fev 2024",
    endLabel: "set 2026",
    title: "Analista de BI Pleno",
    company: "Scheffer",
    summary:
      "Pipelines de Oracle e sistemas agrícolas para o BigQuery com mais de 1 TB, CDC com Oracle LogMiner, dbt + MetricFlow e os primeiros agentes de IA em produção.",
  },
  {
    start: "2022-11",
    end: "2023-05",
    startLabel: "nov 2022",
    endLabel: "mai 2023",
    title: "Desenvolvedor de Software",
    company: "Instituto Atlântico",
    summary:
      "Funcionalidades para impressoras 3D com a equipe da HP, em Go no backend e React no frontend.",
  },
  {
    start: "2021-10",
    end: "2022-10",
    startLabel: "out 2021",
    endLabel: "out 2022",
    title: "Desenvolvedor de Software",
    company: "Magrathea Labs",
    summary:
      "Sistemas de gestão pecuária em Django e Go e integrações de saúde via REST após a aquisição pela Trusted.",
  },
  {
    start: "2018-02",
    end: "2021-10",
    startLabel: "fev 2018",
    endLabel: "out 2021",
    title: "Desenvolvedor Full-Stack",
    company: "Scheffer",
    summary:
      "Integrações do ERP com sistemas externos, apps de coleta agrícola em campo e sistemas web em Django, Flask e Vue.",
  },
];

export function Journey() {
  return (
    <section
      id="journey"
      className="border-t border-(--border) px-[clamp(20px,5vw,64px)] py-[clamp(52px,8vw,96px)]"
    >
      <Container>
        <div
          data-reveal
          className="mb-10 flex flex-wrap items-baseline justify-between gap-4"
        >
          <h2 className="font-mono text-base font-medium text-(--text) sm:text-lg">
            <span className="tabular text-(--accent)">[ 02 ]</span> trajetória
            <span className="text-(--dim)"> — git log --oneline</span>
          </h2>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-mono text-xs text-(--dim) transition-colors hover:text-(--accent)"
          >
            currículo completo (PDF) →
            <NewTabHint />
          </a>
        </div>

        <ol className="border-t border-(--border)">
          {ROLES.map((role) => (
            <li
              key={`${role.company}-${role.start}`}
              data-reveal
              className="grid grid-cols-1 gap-2 border-b border-(--border) py-5 md:grid-cols-[180px_1fr] md:gap-8"
            >
              <p className="tabular font-mono text-xs text-(--dim) md:pt-1">
                <time dateTime={role.start}>{role.startLabel}</time>
                {" — "}
                {role.end ? (
                  <time dateTime={role.end}>{role.endLabel}</time>
                ) : (
                  <span className="text-(--accent)">{role.endLabel}</span>
                )}
              </p>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-lg font-semibold tracking-tight text-(--text)">
                  {role.title}
                  <span className="font-sans text-sm font-normal text-(--dim)">
                    {" · "}
                    {role.company}
                  </span>
                </h3>
                <p className="max-w-[68ch] text-sm leading-relaxed text-(--dim)">
                  {role.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
