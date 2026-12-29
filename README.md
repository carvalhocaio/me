# carvalhocaio/me

Site pessoal de [Caio Carvalho](https://carvalhocaio.github.io/me/) — engenheiro de dados. Landing page única com estética editorial minimalista japonesa (`obsidian` / `washi`), construída com Next.js e Three.js.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Three.js](https://threejs.org) — campo de ondas *Karesansui* em GLSL no Hero
- Export estático (`output: 'export'`) — sem servidor, publicado como site estático
- Fontes Space Grotesk / Inter / JetBrains Mono (`next/font/google`)

## Estrutura

Cada seção da página é um componente em `app/components/`:

- `header` — navegação entre seções, menu mobile e o seletor de tema
- `hero` — apresentação, com o `KaresansuiCanvas` (quadro estático na carga; anima a partir da primeira interação, a 30 fps)
- `now` — frentes atuais em dados, agentes de IA e arquitetura backend
- `journey` — trajetória profissional em uma linha por cargo, com link para o currículo completo
- `projects` — projetos escolhidos à mão em `FEATURED_REPOS`, na ordem da lista, com dados buscados no build. Se algum não carregar, a vaga vai para o repositório público com push mais recente. Descrições em pt-BR em `DESCRIPTIONS_PT`; as demais vêm do GitHub marcadas com `lang="en"`
- `posts` — destaque e pergaminhos recentes do [Densho](https://carvalhocaio.github.io/densho/), buscados no build via `app/lib/densho.ts`
- `connect` e `footer`

Outros pontos:

- **Tema** — `auto` (segue o `prefers-color-scheme` do sistema), `obsidian` e `washi`. A escolha fica no `localStorage` (`theme-preference`) e é aplicada por um script inline antes da pintura, sem flash de tema errado.
- **SEO** — metadata, Open Graph e Twitter Card em `app/layout.tsx`, imagem de compartilhamento em `public/og.png`, `app/sitemap.ts`, `app/robots.ts` e JSON-LD `Person`. URLs e fuso horário do site em `app/lib/site.ts`.
- **404** — `app/not-found.tsx`, exportada como `404.html`.
- **Acessibilidade** — skip link, foco visível, alvos de toque de 44 px, conteúdo legível sem JavaScript e suporte a `prefers-reduced-motion`.

## Desenvolvimento local

```fish
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). Para checar tipos e lint:

```fish
npx tsc --noEmit
npm run lint
```

## Currículo

O currículo fica em `public/caio-carvalho-curriculo.pdf` (a URL vem de `RESUME_URL`, em `app/lib/site.ts`). Edite `resume/resume.html` e gere o PDF com o Chrome headless:

```fish
google-chrome --headless --no-pdf-header-footer --print-to-pdf=public/caio-carvalho-curriculo.pdf resume/resume.html
```

`public/resumee.pdf` é o nome antigo, mantido temporariamente para não quebrar links já compartilhados.

## Build

```fish
npm run build
```

Gera o export estático em `dist/`. Com `GITHUB_ACTIONS=true` o build usa o basePath `/me`, como no GitHub Pages. A busca de repositórios aceita um `GH_TOKEN` opcional, para fugir do limite de requisições anônimas da API do GitHub.

## Deploy

Publicado no GitHub Pages via GitHub Actions (`.github/workflows/nextjs.yml`), a cada push na `main` e também uma vez por dia (cron), para manter a lista de projetos do GitHub e os pergaminhos do Densho atualizados sem redeploy manual.

Site no ar: **https://carvalhocaio.github.io/me/**

## Segurança

O workflow `.github/workflows/trespass.yml` roda o [Trespass](https://github.com/carvalhocaio/trespass) em push e PR para a `main`, toda segunda-feira e sob demanda. Ele procura segredos, padrões de SAST, riscos de IA/MCP e CVEs das dependências (OSV.dev), falha com achados `high` ou `critical` e envia o relatório SARIF para o Code Scanning do repositório.

Falsos positivos são marcados na própria linha, restritos à regra:

```tsx
// trespass-ignore-next-line: xss-dangerouslysetinnerhtml — motivo
```
