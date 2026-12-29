import { SITE_TIME_ZONE } from "./site";

export const DENSHO_BASE_URL = "https://carvalhocaio.github.io/densho";

export type DenshoTrack = {
  slug: string;
  label: string;
  url: string;
  desc: string;
};

export const DENSHO_TRACKS: readonly DenshoTrack[] = [
  {
    slug: "ai-agents",
    label: "IA & Agentes",
    url: `${DENSHO_BASE_URL}/ai-agents/`,
    desc: "Agentic loops, zero-trust, evals e ACI",
  },
  {
    slug: "architecture",
    label: "Arquitetura",
    url: `${DENSHO_BASE_URL}/architecture/`,
    desc: "Engenharia de contexto, memória e MCP",
  },
  {
    slug: "software-engineering",
    label: "Engenharia de Software",
    url: `${DENSHO_BASE_URL}/software-engineering/`,
    desc: "Oráculos de teste, AST e mutation testing",
  },
] as const;

export type DenshoScroll = {
  id: string;
  url: string;
  title: string;
  description?: string;
  track: string;
  dateFormatted: string;
  timestamp: number;
  readingTime: string;
  tags: string[];
};

const TRACK_LABELS: Record<string, string> = {
  "ai-agents": "IA & Agentes",
  architecture: "Arquitetura",
  "software-engineering": "Engenharia de Software",
};

const DEFAULT_SITE_DESC =
  "Pergaminhos técnicos, arquitetura de sistemas e registros contínuos de engenharia.";

const PT_MONTHS: Record<string, number> = {
  janeiro: 0,
  fevereiro: 1,
  março: 2,
  marco: 2,
  abril: 3,
  maio: 4,
  junho: 5,
  julho: 6,
  agosto: 7,
  setembro: 8,
  outubro: 9,
  novembro: 10,
  dezembro: 11,
};

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: SITE_TIME_ZONE,
});

type TagsJson = {
  mappings?: Array<{
    item?: { url?: string; title?: string };
    tags?: string[];
  }>;
};

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function parsePtDate(raw: string): Date | null {
  const match = raw.match(
    /(\d{1,2})\s+de\s+([a-zç]+)\s+de\s+(\d{4})(?:\s+(\d{2}):(\d{2}):(\d{2}))?/i,
  );
  if (!match) return null;
  const day = Number(match[1]);
  const month = PT_MONTHS[match[2].toLowerCase()];
  const year = Number(match[3]);
  if (month === undefined) return null;
  const hour = Number(match[4] ?? 12);
  const min = Number(match[5] ?? 0);
  const sec = Number(match[6] ?? 0);
  return new Date(Date.UTC(year, month, day, hour, min, sec));
}

async function fetchScrollDetails(
  relPath: string,
  lastmod: string | undefined,
  tagMap: Map<string, string[]>,
): Promise<DenshoScroll | null> {
  const url = `${DENSHO_BASE_URL}/${relPath}`;
  const trackSlug = relPath.split("/")[0] ?? "";
  const track = TRACK_LABELS[trackSlug] ?? trackSlug;

  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const html = await res.text();

    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const titleTagMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const rawH1 = h1Match
      ? stripTags(h1Match[1].replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, ""))
      : "";
    const rawTitleTag = titleTagMatch
      ? stripTags(titleTagMatch[1]).replace(/\s+-\s+densho$/i, "")
      : "";
    const title = rawH1 || rawTitleTag;
    if (!title) return null;

    const descMatch = html.match(
      /<meta\s+name=["']?description["']?\s+content=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i,
    );
    const metaDesc = decodeHtmlEntities(
      descMatch?.[1] ?? descMatch?.[2] ?? descMatch?.[3] ?? "",
    ).trim();
    const description =
      metaDesc && metaDesc !== DEFAULT_SITE_DESC ? metaDesc : undefined;

    const dateMatches = Array.from(
      html.matchAll(
        /git-revision-date-localized-plugin-date[^>]*title=(?:"([^"]*)"|'([^']*)')/gi,
      ),
    );
    const rawTimestamp =
      dateMatches[1]?.[1] ??
      dateMatches[1]?.[2] ??
      dateMatches[0]?.[1] ??
      dateMatches[0]?.[2];

    const parsedDate =
      (rawTimestamp ? parsePtDate(rawTimestamp) : null) ??
      (lastmod ? new Date(`${lastmod}T12:00:00Z`) : new Date());

    const articleMatch = html.match(
      /<article\b[^>]*>([\s\S]*?)(?:<aside\b class=["']?md-source-file|<\/article>)/i,
    );
    const words = articleMatch
      ? stripTags(articleMatch[1]).split(/\s+/).filter(Boolean).length
      : 600;
    const minutes = Math.max(2, Math.round(words / 200));

    const tags = tagMap.get(relPath) ?? (trackSlug ? [trackSlug] : []);

    return {
      id: relPath,
      url,
      title,
      description,
      track,
      dateFormatted: dateFormatter.format(parsedDate),
      timestamp: parsedDate.getTime(),
      readingTime: `${minutes} min`,
      tags: tags.slice(0, 3),
    };
  } catch {
    return null;
  }
}

export async function getDenshoScrolls(limit = 5): Promise<{
  items: DenshoScroll[];
  totalCount: number;
}> {
  try {
    const [sitemapRes, tagsRes] = await Promise.all([
      fetch(`${DENSHO_BASE_URL}/sitemap.xml`),
      fetch(`${DENSHO_BASE_URL}/tags.json`),
    ]);

    if (!sitemapRes.ok) {
      return { items: [], totalCount: 0 };
    }

    const sitemapXml = await sitemapRes.text();
    const tagMap = new Map<string, string[]>();

    if (tagsRes.ok) {
      const tagsJson = (await tagsRes.json()) as TagsJson;
      for (const entry of tagsJson.mappings ?? []) {
        const rel = entry.item?.url;
        if (rel && entry.tags) {
          tagMap.set(rel, entry.tags);
        }
      }
    }

    const urlEntries = Array.from(
      sitemapXml.matchAll(
        /<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?\s*<\/url>/g,
      ),
    );

    const articlePaths: Array<{ relPath: string; lastmod?: string }> = [];
    for (const match of urlEntries) {
      const fullUrl = match[1].trim();
      const lastmod = match[2]?.trim();
      const prefix = `${DENSHO_BASE_URL}/`;
      if (!fullUrl.startsWith(prefix)) continue;
      const relPath = fullUrl.slice(prefix.length);
      const segments = relPath.split("/").filter(Boolean);
      if (segments.length === 2) {
        articlePaths.push({ relPath, lastmod });
      }
    }

    const fetched = await Promise.all(
      articlePaths.map(({ relPath, lastmod }) =>
        fetchScrollDetails(relPath, lastmod, tagMap),
      ),
    );

    const scrolls = fetched
      .filter((item): item is DenshoScroll => item !== null)
      .sort((a, b) => b.timestamp - a.timestamp || a.title.localeCompare(b.title));

    return {
      items: scrolls.slice(0, limit),
      totalCount: scrolls.length,
    };
  } catch {
    return { items: [], totalCount: 0 };
  }
}
