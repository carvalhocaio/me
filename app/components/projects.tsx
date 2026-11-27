import { Container } from "./container";
import { SpotlightCard } from "./spotlight-card";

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
  tags: string[];
  stars: number;
  featured: boolean;
};

const CURATED_METADATA: Record<
  string,
  { description?: string; tags: string[]; featured?: boolean }
> = {
  "karasu-eval": {
    description:
      "Framework de avaliação automatizada (LLM Evals) para agentes e pipelines de IA — métricas determinísticas, LLM-as-a-judge e regressão contínua.",
    tags: ["Python", "LLM Evals", "Vertex AI", "CI/CD"],
    featured: true,
  },
};

const FALLBACK_PROJECTS: ProjectCardData[] = [
  {
    name: "karasu-eval",
    url: "https://github.com/carvalhocaio/karasu-eval",
    description:
      "Framework de avaliação automatizada (LLM Evals) para agentes e pipelines de IA — métricas determinísticas, LLM-as-a-judge e regressão contínua.",
    tags: ["Python", "LLM Evals", "Vertex AI", "CI/CD"],
    stars: 0,
    featured: true,
  },
];

const BENTO_SPANS = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
] as const;

function buildTags(repo: GitHubRepo, curatedTags?: string[]): string[] {
  if (curatedTags && curatedTags.length > 0) return curatedTags;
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

async function getLatestProjects(): Promise<ProjectCardData[]> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    };
    if (process.env.GH_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GH_TOKEN}`;
    }
    const res = await fetch(
      "https://api.github.com/users/carvalhocaio/repos?type=owner&sort=pushed&direction=desc&per_page=12",
      { headers },
    );
    if (!res.ok) return FALLBACK_PROJECTS;

    const repos = (await res.json()) as GitHubRepo[];
    const filtered = repos
      .filter((repo) => !repo.fork && !repo.archived && repo.name !== "me")
      .slice(0, 4);

    if (filtered.length === 0) return FALLBACK_PROJECTS;

    const mapped: ProjectCardData[] = filtered.map((repo) => {
      const curated = CURATED_METADATA[repo.name];
      return {
        name: repo.name,
        url: repo.html_url,
        description:
          curated?.description ??
          repo.description ??
          "Repositório público no GitHub.",
        tags: buildTags(repo, curated?.tags),
        stars: repo.stargazers_count,
        featured: Boolean(curated?.featured),
      };
    });

    mapped.sort((a, b) => Number(b.featured) - Number(a.featured));
    return mapped;
  } catch {
    return FALLBACK_PROJECTS;
  }
}

export async function Projects() {
  const projects = await getLatestProjects();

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
            <span className="tabular text-(--accent)">[ 02 ]</span> projetos
            <span className="text-(--dim)"> — ls ./repos</span>
          </h2>
          <a
            href="https://github.com/carvalhocaio?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-(--dim) transition-colors hover:text-(--accent)"
          >
            git remote -v →
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {projects.map((project, index) => {
            const spanClass = BENTO_SPANS[index] ?? "md:col-span-6";
            return (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
                className={`group block ${spanClass}`}
              >
                <SpotlightCard className="flex h-full flex-col justify-between gap-6 border border-(--border) bg-(--surface) p-6 transition-colors group-hover:border-(--accent-border) group-hover:bg-(--surface-interactive)">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-3 font-mono text-xs">
                      <div className="flex items-center gap-2.5">
                        <span className="tabular text-(--accent)">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {project.featured && (
                          <span className="border border-(--accent-border) bg-(--accent-soft) px-1.5 py-0.5 text-[10px] text-(--accent) uppercase">
                            flagship
                          </span>
                        )}
                      </div>
                      <span className="text-(--dim) transition-transform group-hover:translate-x-0.5 group-hover:text-(--accent)">
                        abrir →
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold tracking-tight text-(--text) transition-colors group-hover:text-(--accent)">
                      ./{project.name}
                    </h3>

                    <p className="max-w-[60ch] text-sm leading-relaxed text-(--dim)">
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
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
