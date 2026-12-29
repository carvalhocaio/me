# carvalhocaio/me

Site pessoal de [Caio Carvalho](https://carvalhocaio.github.io/me/) — engenheiro de dados. Landing page única com estética editorial minimalista japonesa (`obsidian` / `washi`), construída com Next.js e Three.js.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Three.js](https://threejs.org) — campo de ondas *Karesansui* em GLSL no Hero
- Export estático (`output: 'export'`) — sem servidor, publicado como site estático
- Fontes Space Grotesk / Inter / JetBrains Mono

## Estrutura

Cada seção da página é um componente em `app/components/`: `header`, `hero` (com `KaresansuiCanvas`), `now` (frentes atuais em dados, agentes de IA e arquitetura backend), `projects` (os 4 repositórios públicos do GitHub atualizados mais recentemente, buscados no build), `posts` (destaque e pergaminhos recentes do [Densho](https://carvalhocaio.github.io/densho/), buscados no build via `app/lib/densho.ts`), `connect` e `footer`. O currículo atualizado fica em `public/resumee.pdf`, gerado a partir de `resume/resume.html`.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Currículo

Edite `resume/resume.html` e gere o PDF com o Chrome headless:

```fish
google-chrome --headless --no-pdf-header-footer --print-to-pdf=public/resumee.pdf resume/resume.html
```

## Build

```bash
npm run build
```

Gera o export estático em `dist/`.

## Deploy

Publicado no GitHub Pages via GitHub Actions (`.github/workflows/nextjs.yml`), a cada push na `main` e também uma vez por dia (cron), para manter a lista de projetos do GitHub e os pergaminhos do Densho atualizados sem redeploy manual.

Site no ar: **https://carvalhocaio.github.io/me/**
