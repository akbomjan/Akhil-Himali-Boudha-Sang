export function SerpPreview({
  url,
  title,
  description,
}: {
  url: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-admin-line bg-admin-subtle/70 p-3.5" aria-label="Search result preview">
      <p className="flex items-center gap-1.5 truncate text-xs text-admin-muted">
        <span
          aria-hidden="true"
          className="grid size-4 shrink-0 place-items-center rounded-full bg-admin-surface text-[9px] font-bold text-admin-purple"
        >
          A
        </span>
        <span className="truncate">{url}</span>
      </p>
      <p className="mt-1.5 line-clamp-1 text-[17px] leading-snug text-admin-purple-strong">
        {title || "Page title preview"}
      </p>
      <p className="mt-1 line-clamp-2 text-[13px] leading-5 text-admin-muted">
        {description || "Meta description preview — summarise this page in one or two clear sentences."}
      </p>
    </div>
  );
}
