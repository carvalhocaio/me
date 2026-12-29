import {
  DENSHO_BASE_URL,
  DENSHO_TRACKS,
  getDenshoScrolls,
} from "@/app/lib/densho";
import { Container } from "./container";
import { FeedList } from "./feed-list";
import { SpotlightCard } from "./spotlight-card";
import { NewTabHint } from "./new-tab-hint";

export async function Posts() {
  const { items: scrolls, totalCount } = await getDenshoScrolls(5);

  return (
    <section
      id="densho"
      className="border-t border-(--border) px-[clamp(20px,5vw,64px)] py-[clamp(52px,8vw,96px)]"
    >
      <Container>
        <div
          data-reveal
          className="mb-10 flex flex-wrap items-baseline justify-between gap-4"
        >
          <h2 className="font-mono text-base font-medium text-(--text) sm:text-lg">
            <span className="tabular text-(--accent)">[ 04 ]</span> densho
            <span className="text-(--dim)"> — 伝書</span>
          </h2>
          <a
            href={DENSHO_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-mono text-xs text-(--dim) transition-colors hover:text-(--accent)"
          >
            explorar pergaminhos →
            <NewTabHint />
          </a>
        </div>

        <SpotlightCard
          data-reveal
          className="mb-8 border border-(--border) bg-(--surface) p-6 transition-colors duration-300 hover:border-(--accent-border)"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-[60ch] flex-col gap-2.5">
              <div className="flex items-center gap-2.5 font-mono text-[11px] text-(--dim)">
                <span className="text-(--accent)">伝書 · BASE DE CONHECIMENTO</span>
                {totalCount > 0 && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span className="tabular">
                      {totalCount} pergaminhos publicados
                    </span>
                  </>
                )}
              </div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-(--text) sm:text-2xl">
                Pergaminhos técnicos e arquitetura de sistemas
              </h3>
              <p className="text-sm leading-relaxed text-(--dim)">
                Migrei meus textos para o{" "}
                <a
                  href={DENSHO_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-(--text) underline decoration-(--border) underline-offset-4 transition-colors hover:text-(--accent)"
                >
                  Densho
                  <NewTabHint />
                </a>
                : um registro vivo de engenharia para dissecar sistemas
                complexos, agentes de IA, arquitetura e fundamentos de software.
              </p>
            </div>

            <a
              href={DENSHO_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 border border-(--accent) bg-(--accent) px-4 py-2 font-mono text-xs font-medium text-(--accent-contrast) transition-opacity hover:opacity-90"
            >
              [ abrir densho → ]
              <NewTabHint />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-(--border) pt-5 sm:grid-cols-3">
            {DENSHO_TRACKS.map((track) => (
              <a
                key={track.slug}
                href={track.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1 border border-(--border) bg-(--bg) px-3.5 py-3 transition-colors hover:border-(--accent-border) hover:bg-(--surface-interactive)"
              >
                <span className="flex items-center justify-between font-mono text-xs font-medium text-(--text) transition-colors group-hover:text-(--accent)">
                  <span>{track.label}</span>
                  <span className="text-(--dim) transition-transform group-hover:translate-x-0.5 group-hover:text-(--accent)">
                    →
                  </span>
                </span>
                <span className="text-xs text-(--dim)">{track.desc}</span>
                <NewTabHint />
              </a>
            ))}
          </div>
        </SpotlightCard>

        <FeedList
          items={scrolls.map((scroll) => ({
            key: scroll.id,
            href: scroll.url,
            title: scroll.title,
            description: scroll.description,
            track: scroll.track,
            date: scroll.dateFormatted,
            readingTime: scroll.readingTime,
            tags: scroll.tags,
          }))}
          emptyMessage="Não foi possível carregar os pergaminhos agora — acesse direto no"
          emptyLinkHref={DENSHO_BASE_URL}
          emptyLinkLabel="Densho"
        />
      </Container>
    </section>
  );
}
