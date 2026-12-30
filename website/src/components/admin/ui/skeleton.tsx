import { cn } from "@/lib/admin/cn";

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-lg bg-admin-line/60", className)} />;
}
