import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "./components/container";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="px-[clamp(20px,5vw,64px)] py-[clamp(72px,14vw,160px)]"
    >
      <Container>
        <div className="flex max-w-[58ch] flex-col gap-6 font-mono">
          <p className="text-xs text-(--dim)">
            <span className="text-(--accent)">$</span> cd ./essa-pagina
          </p>
          <h1 className="font-display text-[clamp(40px,7vw,80px)] leading-[0.95] font-bold tracking-[-0.03em] text-(--text)">
            <span className="tabular text-(--accent)">404</span> — não
            encontrada
          </h1>
          <p className="font-sans text-[15px] leading-[1.65] text-(--dim) sm:text-base">
            Esse caminho não existe ou mudou de lugar. A página inicial tem os
            projetos, os pergaminhos do Densho e o contato.
          </p>
          <Link
            href="/"
            className="inline-flex min-h-11 w-fit items-center border border-(--accent) bg-(--accent) px-5 text-xs font-medium text-(--accent-contrast) transition-opacity hover:opacity-90"
          >
            [ voltar ao início ]
          </Link>
        </div>
      </Container>
    </main>
  );
}
