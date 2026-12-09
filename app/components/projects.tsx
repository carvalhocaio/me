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
      "https://api.github.com/users/carvalhocaio/repos?type=owner&sort=pushed&direction=desc&per_page=10",
      { headers },
    );
    if (!res.ok) return [];

    const repos = (await res.json()) as GitHubRepo[];
    return repos
      .filter((repo) => !repo.fork && !repo.archived && repo.name !== "me")
      .slice(0, 4)
      .map((repo) => ({
        name: repo.name,
        url: repo.html_url,
        description: repo.description ?? "Ainda sem descrição.",
        tags: buildTags(repo),
        stars: repo.stargazers_count,
      }));
  } catch {
    return [];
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
                className="group block h-full"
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

                    <p className="max-w-[58ch] text-sm leading-relaxed text-(--dim)">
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
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
