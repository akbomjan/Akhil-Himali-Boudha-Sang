"use client";

import { useMemo, useState } from "react";
import { FileText, LogIn, ScrollText, ShieldCheck, Trash2, type LucideIcon } from "lucide-react";
import { useAdminStore } from "@/components/admin/admin-store";
import { Button } from "@/components/admin/ui/button";
import { Badge, type BadgeTone } from "@/components/admin/ui/badges";
import { Card } from "@/components/admin/ui/card";
import { EmptyState } from "@/components/admin/ui/empty-state";
import { SelectInput } from "@/components/admin/ui/form-controls";
import { PageHeader } from "@/components/admin/ui/page-header";
import { Pagination } from "@/components/admin/ui/pagination";
import { SearchInput } from "@/components/admin/ui/search-input";
import { cn } from "@/lib/admin/cn";
import type { ActivityType } from "@/lib/admin/types";

const PAGE_SIZE = 10;

const TYPE_META: Record<ActivityType, { label: string; tone: BadgeTone; icon: LucideIcon; className: string }> = {
  auth: { label: "Sign in", tone: "purple", icon: LogIn, className: "bg-admin-purple/10 text-admin-purple" },
  content: { label: "Content", tone: "plum", icon: FileText, className: "bg-admin-plum/10 text-admin-plum" },
  deletion: { label: "Deletion", tone: "danger", icon: Trash2, className: "bg-admin-danger-soft text-admin-danger" },
  admin: { label: "Administration", tone: "warning", icon: ShieldCheck, className: "bg-admin-gold/20 text-admin-gold-deep" },
};

export function ActivityLogsView() {
  const { state } = useAdminStore();
  const activities = state.activities;

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | ActivityType>("all");
  const [userFilter, setUserFilter] = useState("all");
  const [page, setPage] = useState(1);

  const administrators = useMemo(
    () => Array.from(new Set(activities.map((entry) => entry.userName))).sort((left, right) => left.localeCompare(right)),
    [activities],
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return activities.filter((entry) => {
      const matchesQuery =
        query.length === 0 ||
        [entry.action, entry.target, entry.userName].some((value) => value.toLowerCase().includes(query));
      const matchesType = typeFilter === "all" || entry.type === typeFilter;
      const matchesUser = userFilter === "all" || entry.userName === userFilter;
      return matchesQuery && matchesType && matchesUser;
    });
  }, [activities, search, typeFilter, userFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const from = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const to = Math.min(safePage * PAGE_SIZE, filtered.length);
  const hasFilters = search.trim().length > 0 || typeFilter !== "all" || userFilter !== "all";

  function resetFilters() {
    setSearch("");
    setTypeFilter("all");
    setUserFilter("all");
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Administration"
        title="Activity Logs"
        description="An audit trail of sign-ins, content creation, updates, deletions and administrative changes. Entries shown here are demonstration records."
      />

      <Card>
        <div className="flex flex-col gap-3 px-5 py-4 sm:px-6 xl:flex-row xl:items-center">
          <SearchInput
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            placeholder="Search actions, targets or administrators..."
            className="w-full xl:max-w-xs"
          />
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <SelectInput
              aria-label="Filter by activity type"
              value={typeFilter}
              onChange={(event) => {
                setTypeFilter(event.target.value as typeof typeFilter);
                setPage(1);
              }}
              wrapperClassName="w-full sm:w-44"
            >
              <option value="all">All types</option>
              <option value="auth">Sign in</option>
              <option value="content">Content</option>
              <option value="deletion">Deletion</option>
              <option value="admin">Administration</option>
            </SelectInput>
            <SelectInput
              aria-label="Filter by administrator"
              value={userFilter}
              onChange={(event) => {
                setUserFilter(event.target.value);
                setPage(1);
              }}
              wrapperClassName="w-full sm:w-52"
            >
              <option value="all">All administrators</option>
              {administrators.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </SelectInput>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="border-t border-admin-line/70">
            <EmptyState
              icon={ScrollText}
              title="No activity found"
              description="No log entries match your search or filters."
              action={
                hasFilters ? (
                  <Button variant="secondary" size="sm" onClick={resetFilters}>
                    Clear filters
                  </Button>
                ) : undefined
              }
              compact
            />
          </div>
        ) : (
          <>
            <div className="admin-scrollbar overflow-x-auto border-t border-admin-line/70">
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead className="bg-admin-subtle text-[11px] uppercase tracking-[0.08em] text-admin-muted">
                  <tr>
                    <th scope="col" className="px-5 py-2.5 font-semibold sm:px-6">Activity</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Type</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Administrator</th>
                    <th scope="col" className="px-5 py-2.5 font-semibold sm:px-6">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-admin-line/70">
                  {visible.map((entry) => {
                    const meta = TYPE_META[entry.type];
                    const Icon = meta.icon;
                    return (
                      <tr key={entry.id} className="align-middle transition-colors hover:bg-admin-subtle/50">
                        <td className="px-5 py-3.5 sm:px-6">
                          <div className="flex items-start gap-3">
                            <span
                              className={cn(
                                "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full",
                                meta.className,
                              )}
                            >
                              <Icon aria-hidden="true" className="size-4" />
                            </span>
                            <span className="min-w-0 max-w-[360px]">
                              <span className="block truncate text-[13px] font-semibold text-admin-ink">
                                {entry.action}
                              </span>
                              <span className="block truncate text-xs text-admin-muted">{entry.target}</span>
                            </span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <Badge tone={meta.tone}>{meta.label}</Badge>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <span className="block text-[13px] text-admin-ink">{entry.userName}</span>
                          <span className="block text-xs text-admin-muted">{entry.userRole}</span>
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-[13px] text-admin-muted sm:px-6">
                          {entry.time}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-3 border-t border-admin-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-[13px] text-admin-muted">
                Showing <span className="font-semibold text-admin-ink">{from}&ndash;{to}</span> of{" "}
                <span className="font-semibold text-admin-ink">{filtered.length}</span> log entries
              </p>
              <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
