import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  compact = false,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  compact?: boolean;
}) {
  return (
    <div className={`flex flex-col items-center justify-center px-6 text-center ${compact ? "py-10" : "py-14"}`}>
      <div className="grid size-12 place-items-center rounded-full bg-admin-subtle text-admin-muted">
        <Icon aria-hidden="true" className="size-5" />
      </div>
      <h3 className="mt-4 text-sm font-semibold text-admin-ink">{title}</h3>
      {description ? <p className="mt-1 max-w-sm text-pretty text-[13px] leading-5 text-admin-muted">{description}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
