import type { ReactNode } from "react";
import { roleLabel } from "@/lib/admin/current-user";
import { cn } from "@/lib/admin/cn";
import type { ContentStatus, MessageStatus, RoleKey } from "@/lib/admin/types";

export type BadgeTone = "success" | "neutral" | "warning" | "accent" | "purple" | "plum" | "danger";

const toneStyles: Record<BadgeTone, { container: string; dot: string }> = {
  success: { container: "bg-admin-success-bg text-admin-success", dot: "bg-admin-success" },
  neutral: { container: "bg-admin-line/60 text-admin-muted", dot: "bg-admin-muted" },
  warning: { container: "bg-admin-gold/20 text-admin-gold-deep", dot: "bg-admin-gold" },
  accent: { container: "bg-admin-orange/15 text-admin-orange-deep", dot: "bg-admin-orange" },
  purple: { container: "bg-admin-purple/10 text-admin-purple-strong", dot: "bg-admin-purple" },
  plum: { container: "bg-admin-plum/10 text-admin-plum", dot: "bg-admin-plum" },
  danger: { container: "bg-admin-danger-soft text-admin-danger", dot: "bg-admin-danger" },
};

export function Badge({
  tone = "neutral",
  dot = false,
  children,
  className,
}: {
  tone?: BadgeTone;
  dot?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold leading-none",
        toneStyles[tone].container,
        className,
      )}
    >
      {dot ? <span aria-hidden="true" className={cn("size-1.5 rounded-full", toneStyles[tone].dot)} /> : null}
      {children}
    </span>
  );
}

const contentStatusText: Record<ContentStatus, { label: string; tone: BadgeTone }> = {
  published: { label: "Published", tone: "success" },
  draft: { label: "Draft", tone: "neutral" },
  scheduled: { label: "Scheduled", tone: "warning" },
};

export function ContentStatusBadge({ status }: { status: ContentStatus }) {
  const config = contentStatusText[status];
  return (
    <Badge tone={config.tone} dot>
      {config.label}
    </Badge>
  );
}

const messageStatusText: Record<MessageStatus, { label: string; tone: BadgeTone }> = {
  new: { label: "New", tone: "accent" },
  read: { label: "Read", tone: "neutral" },
  replied: { label: "Replied", tone: "success" },
  archived: { label: "Archived", tone: "neutral" },
};

export function MessageStatusBadge({ status }: { status: MessageStatus }) {
  const config = messageStatusText[status];
  return (
    <Badge tone={config.tone} dot>
      {config.label}
    </Badge>
  );
}

const roleTone: Record<RoleKey, BadgeTone> = {
  "super-admin": "purple",
  administrator: "plum",
  "content-manager": "accent",
  editor: "neutral",
};

export function RoleBadge({ role }: { role: RoleKey }) {
  return <Badge tone={roleTone[role]}>{roleLabel(role)}</Badge>;
}

export function ActiveBadge({ active }: { active: boolean }) {
  return (
    <Badge tone={active ? "success" : "neutral"} dot>
      {active ? "Active" : "Inactive"}
    </Badge>
  );
}
