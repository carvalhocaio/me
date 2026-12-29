import { DENSHO_BASE_URL } from "@/app/lib/densho";
import { SITE_TIME_ZONE } from "@/app/lib/site";
import { Container } from "./container";
import { NewTabHint } from "./new-tab-hint";

export function Footer() {
  const year = new Intl.DateTimeFormat("pt-BR", {
    year: "numeric",
    timeZone: SITE_TIME_ZONE,
  }).format(new Date());

  return (
    <footer className="border-t border-(--border) px-[clamp(20px,5vw,64px)] py-7">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-(--dim)">
          <div className="flex items-center gap-3">
            <span className="tabular">© {year} carvalhocaio</span>
            <span aria-hidden="true">·</span>
            <a
              href={DENSHO_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center transition-colors hover:text-(--accent)"
            >
              densho 伝書
              <NewTabHint />
            </a>
          </div>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center transition-colors hover:text-(--accent)"
          >
            voltar ao topo ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
