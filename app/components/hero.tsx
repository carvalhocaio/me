import { RESUME_URL } from "@/app/lib/site";
import { Container } from "./container";
import { DecryptedText } from "./decrypted-text";
import { KaresansuiCanvas } from "./karesansui-canvas";
import { NewTabHint } from "./new-tab-hint";

const TELEMETRY_ROWS = [
  { label: "foco", value: "Plataformas de dados e IA multiagente" },
  { label: "stack", value: "Python · BigQuery · Vertex AI · dbt" },
  { label: "base", value: "Brasil · UTC-4" },
] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-[clamp(20px,5vw,64px)] pt-[clamp(64px,11vw,128px)] pb-[clamp(56px,8vw,96px)]"
    >
      <KaresansuiCanvas />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-(--bg) to-transparent"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-8">
            <div className="inline-flex w-fit items-center gap-2.5 border border-(--border) bg-(--surface) px-3 py-1.5 font-mono text-[11px] text-(--dim)">
              <span
                className="h-2 w-2 animate-[pulse-dot_2.2s_ease-in-out_infinite] rounded-full bg-(--accent) motion-reduce:animate-none"
                aria-hidden="true"
              />
              <span>
                status: trabalhando na{" "}
                <a
                  href="https://www.scheffer.agr.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-(--text) underline decoration-(--border) underline-offset-3 transition-colors hover:text-(--accent)"
                >
                  Scheffer
                  <NewTabHint />
                </a>
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <p className="font-mono text-xs tracking-wide text-(--dim)">
                <span className="text-(--accent)">$</span> whoami
              </p>

              <h1 className="font-display text-[clamp(44px,8.5vw,96px)] leading-[0.94] font-bold tracking-[-0.035em] text-(--text)">
                <DecryptedText
                  text="Caio"
                  encryptedClassName="text-(--accent)"
                  speed={26}
                />
                <DecryptedText
                  text=" Carvalho"
                  encryptedClassName="text-(--accent)"
                  speed={26}
                />
              </h1>

              <p className="font-mono text-xs tracking-wide text-(--accent) sm:text-[13px]">
                engenheiro de dados
              </p>
            </div>

            <p className="max-w-[58ch] text-[15px] leading-[1.65] text-(--dim) sm:text-base">
              Construo plataformas de dados em escala e sistemas multi-agentes
              em produção — do lakehouse e modelagem analítica no BigQuery a
              agentes no Vertex AI. Desenvolvo software desde 2018 e já levei
              mais de 1 TB de dados corporativos para a nuvem.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 font-mono">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center border border-(--accent) bg-(--accent) px-5 py-2.5 text-xs font-medium text-(--accent-contrast) transition-opacity hover:opacity-90"
              >
                [ ver currículo ]
                <NewTabHint />
              </a>
              <a
                href="mailto:caiocarvalho.py@gmail.com"
                className="inline-flex min-h-11 items-center border border-(--border) bg-(--surface) px-5 py-2.5 text-xs text-(--text) transition-colors hover:border-(--accent-border) hover:bg-(--surface-interactive) hover:text-(--accent)"
              >
                [ email ]
              </a>
            </div>
          </div>

          <aside
            aria-label="Telemetria atual"
            className="border border-(--border) bg-(--surface) p-5 font-mono lg:col-span-4"
          >
            <div className="mb-4 flex items-center justify-between border-b border-(--border) pb-3 text-[11px] text-(--dim)">
              <span>~/telemetry</span>
              <span className="tabular text-(--accent)">ONLINE</span>
            </div>
            <dl className="flex flex-col gap-3.5 text-xs">
              {TELEMETRY_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 border-b border-dashed border-(--border) pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-[10px] tracking-wider text-(--dim) uppercase">
                    {row.label}
                  </dt>
                  <dd className="text-(--text)">{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}
