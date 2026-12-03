function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export type ArticleBylineDisplay = {
  author: string;
  role?: string;
  publishedDate: string;
  publishedLabel?: string;
  updatedDate?: string;
  updatedDateTime?: string;
  updatedLabel?: string;
};

type ArticleBylineProps = {
  published: string;
  updated?: string;
  display?: ArticleBylineDisplay;
};

export function ArticleByline({ published, updated, display }: ArticleBylineProps) {
  const displayedUpdate = display?.updatedDateTime ?? updated;
  const showUpdated = displayedUpdate && displayedUpdate !== published;

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[#e1e5ec] pb-5 text-sm text-[#5f6877]">
      <span className="font-medium text-[#164E50]">{display?.author ?? "By Radhesh Agrawal"}</span>
      <span aria-hidden="true">·</span>
      <span>{display?.role ?? "Founder, Done For You"}</span>
      <span aria-hidden="true">·</span>
      <span>
        {display?.publishedLabel ?? "Published"} <time dateTime={published}>{display?.publishedDate ?? formatDate(published)}</time>
      </span>
      {showUpdated && (
        <>
          <span aria-hidden="true">·</span>
          <span>
            {display?.updatedLabel ?? "Updated"} <time dateTime={displayedUpdate}>{display?.updatedDate ?? formatDate(displayedUpdate)}</time>
          </span>
        </>
      )}
    </div>
  );
}
