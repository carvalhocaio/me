import { Container } from "./container";
import { FeedList } from "./feed-list";

type DevToArticle = {
  id: number;
  title: string;
  url: string;
  published_at: string;
  reading_time_minutes?: number;
  tag_list?: string[];
};

async function getLatestPosts(): Promise<DevToArticle[]> {
  try {
    const res = await fetch(
      "https://dev.to/api/articles?username=carvalhocaio&per_page=4",
    );
    if (!res.ok) return [];
    const articles = (await res.json()) as DevToArticle[];
    return articles
      .sort(
        (a, b) =>
          new Date(b.published_at).getTime() -
          new Date(a.published_at).getTime(),
      )
      .slice(0, 4);
  } catch {
    return [];
  }
}

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export async function Posts() {
  const posts = await getLatestPosts();

  return (
    <section
      id="posts"
      className="border-t border-(--border) px-[clamp(20px,5vw,64px)] py-[clamp(52px,8vw,96px)]"
    >
      <Container>
        <div
          data-reveal
          className="mb-10 flex flex-wrap items-baseline justify-between gap-4"
        >
          <h2 className="font-mono text-base font-medium text-(--text) sm:text-lg">
            <span className="tabular text-(--accent)">[ 03 ]</span> posts
            <span className="text-(--dim)"> — curl dev.to/api</span>
          </h2>
          <a
            href="https://dev.to/carvalhocaio"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-(--dim) transition-colors hover:text-(--accent)"
          >
            ver perfil →
          </a>
        </div>

        <FeedList
          items={posts.map((post) => ({
            key: post.id,
            href: post.url,
            title: post.title,
            date: dateFormatter.format(new Date(post.published_at)),
            readingTime: post.reading_time_minutes
              ? `${post.reading_time_minutes} min`
              : undefined,
            tags: post.tag_list?.slice(0, 3),
          }))}
          emptyMessage="Não foi possível carregar os posts agora — confira direto no"
          emptyLinkHref="https://dev.to/carvalhocaio"
          emptyLinkLabel="dev.to"
        />
      </Container>
    </section>
  );
}
