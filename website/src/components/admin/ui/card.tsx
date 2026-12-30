import type { ReactNode } from "react";
import { cn } from "@/lib/admin/cn";

export function Card({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section
      id={id}
      className={cn(
        "rounded-xl border border-admin-line bg-admin-surface shadow-[0_1px_2px_rgba(41,37,45,0.04)]",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function CardHeader({
  title,
  description,
  action,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-start justify-between gap-3 px-5 pb-4 pt-5 sm:px-6", className)}>
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold tracking-tight text-admin-ink">{title}</h2>
        {description ? <p className="mt-1 max-w-xl text-[13px] leading-5 text-admin-muted">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
