type FeedItem = {
  key: string | number;
  href: string;
  title: string;
  date: string;
  readingTime?: string;
  tags?: string[];
};

type FeedListProps = {
  items: FeedItem[];
  emptyMessage: string;
  emptyLinkHref: string;
  emptyLinkLabel: string;
};

export function FeedList({
  items,
  emptyMessage,
  emptyLinkHref,
  emptyLinkLabel,
}: FeedListProps) {
  if (items.length === 0) {
    return (
      <p data-reveal className="text-sm text-(--dim)">
        {emptyMessage}{" "}
        <a
          href={emptyLinkHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-(--accent) underline underline-offset-4"
        >
          {emptyLinkLabel}
        </a>
        .
      </p>
    );
  }

  return (
    <div className="border-t border-(--border)">
      {items.map((item, index) => (
        <a
          key={item.key}
          data-reveal
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group grid grid-cols-1 items-center gap-3 border-b border-(--border) px-3 py-5 transition-colors hover:bg-(--surface) md:grid-cols-12 md:gap-4"
        >
          <span className="tabular flex items-center gap-3 font-mono text-xs text-(--dim) md:col-span-3">
            <span className="text-(--accent)">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{item.date}</span>
          </span>

          <div className="flex flex-col gap-2 md:col-span-7">
            <span className="font-display text-base font-medium text-(--text) transition-colors group-hover:text-(--accent) sm:text-[17px]">
              {item.title}
            </span>
            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 font-mono">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-(--border) bg-(--bg) px-1.5 py-0.5 text-[10px] text-(--dim)"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <span className="flex items-center justify-between gap-3 font-mono text-xs text-(--dim) md:col-span-2 md:justify-end">
            {item.readingTime && (
              <span className="tabular text-[11px]">{item.readingTime}</span>
            )}
            <span className="transition-all group-hover:translate-x-1 group-hover:text-(--accent)">
              ler →
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
