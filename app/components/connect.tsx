import { Container } from "./container";
import { CopyEmailButton } from "./copy-email-button";
import { NewTabHint } from "./new-tab-hint";

const LINKS = [
  {
    id: "in",
    label: "linkedin",
    desc: "carreira e histórico",
    url: "https://www.linkedin.com/in/1caiocarvalho/",
  },
  {
    id: "gh",
    label: "github",
    desc: "código e open source",
    url: "https://github.com/carvalhocaio",
  },
  {
    id: "dn",
    label: "densho",
    desc: "pergaminhos técnicos e arquitetura",
    url: "https://carvalhocaio.github.io/densho/",
  },
] as const;

export function Connect() {
  return (
    <section
      id="connect"
      className="border-t border-(--border) px-[clamp(20px,5vw,64px)] py-[clamp(52px,8vw,96px)]"
    >
      <Container>
        <div
          data-reveal
          className="mb-10 flex flex-wrap items-baseline justify-between gap-4"
        >
          <h2 className="font-mono text-base font-medium text-(--text) sm:text-lg">
            <span className="tabular text-(--accent)">[ 04 ]</span> contato
            <span className="text-(--dim)"> — curl</span>
          </h2>
          <span className="font-mono text-xs text-(--dim)">
            canais diretos
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="border-t border-(--border) lg:col-span-7">
            {LINKS.map((link) => (
              <a
                key={link.id}
                data-reveal
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-(--border) px-3 py-4.5 font-mono text-(--text) transition-colors hover:bg-(--surface)"
              >
                <span className="flex min-w-0 items-baseline gap-4">
                  <span className="text-xs text-(--accent)">{link.id}</span>
                  <span className="text-sm font-medium transition-colors group-hover:text-(--accent)">
                    {link.label}
                  </span>
                  <span className="truncate text-xs text-(--dim)">
                    {link.desc}
                  </span>
                </span>
                <span className="shrink-0 text-xs text-(--dim) transition-transform group-hover:translate-x-0.5 group-hover:text-(--accent)">
                  →
                </span>
                <NewTabHint />
              </a>
            ))}
          </div>

          <div className="lg:col-span-5">
            <CopyEmailButton />
          </div>
        </div>
      </Container>
    </section>
  );
}
