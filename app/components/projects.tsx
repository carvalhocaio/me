import { Container } from "./container";
import { SpotlightCard } from "./spotlight-card";
import { NewTabHint } from "./new-tab-hint";

type GitHubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
};

type ProjectCardData = {
  name: string;
  url: string;
  description: string;
  descriptionLang?: "en";
  tags: string[];
  stars: number;
};

function buildTags(repo: GitHubRepo): string[] {
  const tags: string[] = [];
  if (repo.language) tags.push(repo.language);
  if (repo.topics) {
    for (const topic of repo.topics) {
      if (tags.length >= 4) break;
      if (!tags.includes(topic)) tags.push(topic);
    }
  }
  return tags;
}

const GITHUB_USER = "carvalhocaio";
const PROJECT_LIMIT = 5;
const FEATURED_REPOS = [
  "trespass",
  "swath",
  "karasu-eval",
  "github-vault-mcp",
  "kurogane",
] as const;

const DESCRIPTIONS_PT: Record<string, string> = {
  trespass:
    "Scanner de segurança open-source para repositórios: segredos, CVEs de lockfiles (OSV.dev), SAST com CWE/OWASP e regras para agentes e MCP.",
  swath:
    "Agente em Google ADK que compara rotações de culturas no Cerrado com dados da NASA, custos da CONAB e outras fontes públicas.",
  "karasu-eval":
    "Harness de avaliação de LLMs em Python com juízes calibrados (Kappa de Cohen) e gate determinístico de CI.",
  "github-vault-mcp":
    "Servidor MCP local-first com índice SQLite FTS5/BM25 para memória arquitetural entre repositórios.",
  kurogane:
    "Pipeline de confiabilidade em Python combinando extração AST, Property-Based e Mutation Testing.",
};

const GITHUB_HEADERS: HeadersInit = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(process.env.GH_TOKEN && {
    Authorization: `Bearer ${process.env.GH_TOKEN}`,
  }),
};

async function fetchGitHub<T>(path: string): Promise<T | null> {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: GITHUB_HEADERS,
  });
  return res.ok ? ((await res.json()) as T) : null;
}

function isShowcaseable(repo: GitHubRepo): boolean {
  return !repo.fork && !repo.archived && repo.name !== "me";
}

function toCard(repo: GitHubRepo): ProjectCardData {
  const descriptionPt = DESCRIPTIONS_PT[repo.name];

  return {
    name: repo.name,
    url: repo.html_url,
    description:
      descriptionPt ?? repo.description ?? "Ainda sem descrição.",
    // As descrições no GitHub são em inglês; só as de DESCRIPTIONS_PT são pt-BR.
    descriptionLang: !descriptionPt && repo.description ? "en" : undefined,
    tags: buildTags(repo),
    stars: repo.stargazers_count,
  };
}

async function getFeaturedRepos(recent: GitHubRepo[]): Promise<GitHubRepo[]> {
  const repos = await Promise.all(
    FEATURED_REPOS.map(
      (name) =>
        recent.find((repo) => repo.name === name) ??
        fetchGitHub<GitHubRepo>(`/repos/${GITHUB_USER}/${name}`),
    ),
  );
  return repos.filter((repo): repo is GitHubRepo => repo !== null);
}

async function getProjects(): Promise<ProjectCardData[]> {
  try {
    const recent =
      (await fetchGitHub<GitHubRepo[]>(
        `/users/${GITHUB_USER}/repos?type=owner&sort=pushed&direction=desc&per_page=30`,
      )) ?? [];
    const featured = await getFeaturedRepos(recent);
    const featuredNames = new Set(featured.map((repo) => repo.name));
    const latest = recent.filter((repo) => !featuredNames.has(repo.name));

    return [...featured, ...latest]
      .filter(isShowcaseable)
      .slice(0, PROJECT_LIMIT)
      .map(toCard);
  } catch {
    return [];
  }
}

export async function Projects() {
  const projects = await getProjects();

  return (
    <section
      id="projects"
      className="border-t border-(--border) px-[clamp(20px,5vw,64px)] py-[clamp(52px,8vw,96px)]"
    >
      <Container>
        <div
          data-reveal
          className="mb-10 flex flex-wrap items-baseline justify-between gap-4"
        >
          <h2 className="font-mono text-base font-medium text-(--text) sm:text-lg">
            <span className="tabular text-(--accent)">[ 03 ]</span> projetos
            <span className="text-(--dim)"> — ls ./repos</span>
          </h2>
          <a
            href="https://github.com/carvalhocaio?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-mono text-xs text-(--dim) transition-colors hover:text-(--accent)"
          >
            git remote -v →
            <NewTabHint />
          </a>
        </div>

        {projects.length === 0 ? (
          <p data-reveal className="text-sm text-(--dim)">
            Não foi possível carregar os projetos agora — confira direto no{" "}
            <a
              href="https://github.com/carvalhocaio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--accent) underline underline-offset-4"
            >
              GitHub
              <NewTabHint />
            </a>
            .
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project, index) => (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
                className="group block h-full md:[&:first-child:nth-last-child(odd)]:col-span-2"
              >
                <SpotlightCard className="flex h-full flex-col justify-between gap-6 border border-(--border) bg-(--surface) p-6 transition-colors duration-300 group-hover:border-(--accent-border) group-hover:bg-(--surface-interactive)">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3 font-mono text-xs">
                      <span className="tabular text-(--accent)">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-(--dim) transition-all group-hover:translate-x-1 group-hover:text-(--accent)">
                        abrir →
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold tracking-tight text-(--text) transition-colors group-hover:text-(--accent)">
                      ./{project.name}
                    </h3>

                    <p
                      lang={project.descriptionLang}
                      className="max-w-[58ch] text-sm leading-relaxed text-(--dim)"
                    >
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--border) pt-4 font-mono">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-(--border) bg-(--bg) px-2 py-0.5 text-[11px] text-(--dim)"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.stars > 0 && (
                      <span className="tabular text-[11px] text-(--dim)">
                        ★ {project.stars}
                      </span>
                    )}
                  </div>
                </SpotlightCard>
                <NewTabHint />
              </a>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
