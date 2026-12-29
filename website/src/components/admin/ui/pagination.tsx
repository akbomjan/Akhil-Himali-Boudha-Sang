"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/admin/cn";

function buildPages(page: number, totalPages: number): Array<number | "gap"> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  const pages: Array<number | "gap"> = [1];
  if (page > 3) pages.push("gap");
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  for (let current = start; current <= end; current += 1) pages.push(current);
  if (page < totalPages - 2) pages.push("gap");
  pages.push(totalPages);
  return pages;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}) {
  if (totalPages <= 1) return null;
  const pages = buildPages(page, totalPages);

  return (
    <nav aria-label="Pagination" className={cn("flex items-center gap-1", className)}>
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="grid size-9 place-items-center rounded-lg border border-admin-line bg-admin-surface text-admin-ink transition-colors hover:bg-admin-subtle disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft aria-hidden="true" className="size-4" />
      </button>
      {pages.map((entry, index) =>
        entry === "gap" ? (
          <span key={`gap-${index}`} aria-hidden="true" className="px-1.5 text-sm text-admin-muted">
            ...
          </span>
        ) : (
          <button
            key={entry}
            type="button"
            aria-label={`Page ${entry}`}
            aria-current={entry === page ? "page" : undefined}
            onClick={() => onPageChange(entry)}
            className={cn(
              "size-9 rounded-lg text-[13px] font-semibold tabular-nums transition-colors",
              entry === page
                ? "bg-admin-purple text-admin-surface"
                : "text-admin-ink hover:bg-admin-subtle",
            )}
          >
            {entry}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="grid size-9 place-items-center rounded-lg border border-admin-line bg-admin-surface text-admin-ink transition-colors hover:bg-admin-subtle disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight aria-hidden="true" className="size-4" />
      </button>
    </nav>
  );
}
