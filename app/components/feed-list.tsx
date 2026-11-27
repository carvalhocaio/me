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
          className="group grid grid-cols-1 items-baseline gap-3 border-b border-(--border) px-3 py-5 transition-colors hover:bg-(--surface) md:grid-cols-12 md:gap-4"
        >
          <span className="tabular font-mono text-xs text-(--dim) md:col-span-2">
            <span className="mr-3 text-(--accent)">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item.date}
          </span>

          <span className="font-display text-base font-medium text-(--text) transition-colors group-hover:text-(--accent) md:col-span-7">
            {item.title}
          </span>

          <span className="flex items-center justify-between gap-3 font-mono text-[11px] text-(--dim) md:col-span-3 md:justify-end">
            {item.readingTime && (
              <span className="tabular">{item.readingTime}</span>
            )}
            <span className="transition-transform group-hover:translate-x-0.5 group-hover:text-(--accent)">
              ler →
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
