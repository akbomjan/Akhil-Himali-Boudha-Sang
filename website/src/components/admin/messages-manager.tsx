"use client";

import { useMemo, useState } from "react";
import { Archive, ArchiveRestore, Eye, Mail, MailOpen, Reply, Search } from "lucide-react";
import { useAdminStore } from "@/components/admin/admin-store";
import { Button, IconButton } from "@/components/admin/ui/button";
import { MessageStatusBadge } from "@/components/admin/ui/badges";
import { Card } from "@/components/admin/ui/card";
import { EmptyState } from "@/components/admin/ui/empty-state";
import { Modal } from "@/components/admin/ui/modal";
import { PageHeader } from "@/components/admin/ui/page-header";
import { Pagination } from "@/components/admin/ui/pagination";
import { SearchInput } from "@/components/admin/ui/search-input";
import { cn } from "@/lib/admin/cn";
import { initialsFromName } from "@/lib/admin/format";
import type { ContactMessage, MessageStatus } from "@/lib/admin/types";

const PAGE_SIZE = 8;

const STATUS_TABS: Array<{ key: "all" | MessageStatus; label: string }> = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "read", label: "Read" },
  { key: "replied", label: "Replied" },
  { key: "archived", label: "Archived" },
];

export function MessagesManager() {
  const { state, updateMessageStatus } = useAdminStore();
  const messages = state.messages;

  const [statusFilter, setStatusFilter] = useState<"all" | MessageStatus>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const base: Record<"all" | MessageStatus, number> = {
      all: messages.length,
      new: 0,
      read: 0,
      replied: 0,
      archived: 0,
    };
    for (const message of messages) base[message.status] += 1;
    return base;
  }, [messages]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return messages.filter((message) => {
      const matchesStatus = statusFilter === "all" || message.status === statusFilter;
      const matchesQuery =
        query.length === 0 ||
        [message.name, message.email, message.subject, message.message].some((value) =>
          value.toLowerCase().includes(query),
        );
      return matchesStatus && matchesQuery;
    });
  }, [messages, statusFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const from = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const to = Math.min(safePage * PAGE_SIZE, filtered.length);

  const selected = selectedId ? (messages.find((message) => message.id === selectedId) ?? null) : null;

  function openMessage(message: ContactMessage) {
    setSelectedId(message.id);
    if (message.status === "new") {
      updateMessageStatus(message.id, "read", { silent: true });
    }
  }

  function changeStatus(message: ContactMessage, status: MessageStatus) {
    updateMessageStatus(message.id, status);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Contact Management"
        title="Contact Messages"
        description="Read enquiries submitted through the public website contact form. Opening a new message marks it as read; you can mark messages as unread, replied or archived at any time."
      />

      <Card>
        <div className="flex flex-col gap-3 px-5 pt-5 sm:px-6">
          <div className="admin-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Message status">
            {STATUS_TABS.map((tab) => {
              const active = statusFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setStatusFilter(tab.key);
                    setPage(1);
                  }}
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold transition-colors",
                    active
                      ? "border-admin-purple bg-admin-purple text-admin-surface"
                      : "border-admin-line bg-admin-surface text-admin-ink hover:bg-admin-subtle",
                  )}
                >
                  {tab.label}
                  <span
                    className={cn(
                      "rounded-full px-1.5 text-[11px] font-bold tabular-nums leading-5",
                      active ? "bg-admin-surface/20 text-admin-surface" : "bg-admin-subtle text-admin-muted",
                    )}
                  >
                    {counts[tab.key]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 px-5 py-4 sm:px-6 sm:flex-row sm:items-center">
          <SearchInput
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            placeholder="Search by sender, subject or message..."
            className="w-full sm:max-w-sm"
          />
        </div>

        {messages.length === 0 ? (
          <div className="border-t border-admin-line/70">
            <EmptyState
              icon={Mail}
              title="No messages yet"
              description="Enquiries submitted through the public website contact form will arrive here."
            />
          </div>
        ) : filtered.length === 0 ? (
          <div className="border-t border-admin-line/70">
            <EmptyState
              icon={Search}
              title="No messages found"
              description="Nothing matches this view or search term."
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setStatusFilter("all");
                    setSearch("");
                    setPage(1);
                  }}
                >
                  Show all messages
                </Button>
              }
              compact
            />
          </div>
        ) : (
          <>
            <div className="admin-scrollbar overflow-x-auto border-t border-admin-line/70">
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="bg-admin-subtle text-[11px] uppercase tracking-[0.08em] text-admin-muted">
                  <tr>
                    <th scope="col" className="px-5 py-2.5 font-semibold sm:px-6">Sender</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Subject</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Received</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Status</th>
                    <th scope="col" className="px-5 py-2.5 text-right font-semibold sm:px-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-admin-line/70">
                  {visible.map((message) => (
                    <tr
                      key={message.id}
                      className={cn(
                        "align-middle transition-colors hover:bg-admin-subtle/50",
                        message.status === "new" && "bg-admin-orange/[0.035]",
                      )}
                    >
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="grid size-9 shrink-0 place-items-center rounded-full bg-admin-plum/10 text-xs font-bold text-admin-plum"
                          >
                            {initialsFromName(message.name)}
                          </span>
                          <span className="min-w-0">
                            <span
                              className={cn(
                                "block truncate text-[13px]",
                                message.status === "new"
                                  ? "font-bold text-admin-ink"
                                  : "font-semibold text-admin-ink",
                              )}
                            >
                              {message.name}
                            </span>
                            <span className="block max-w-[190px] truncate text-xs text-admin-muted">
                              {message.email}
                            </span>
                          </span>
                        </div>
                      </td>
                      <td className="max-w-[300px] px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => openMessage(message)}
                          className="block w-full min-w-0 text-left"
                        >
                          <span
                            className={cn(
                              "block truncate text-[13px] text-admin-ink hover:text-admin-purple",
                              message.status === "new" && "font-semibold",
                            )}
                          >
                            {message.subject}
                          </span>
                          <span className="block truncate text-xs text-admin-muted">{message.message}</span>
                        </button>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[13px] text-admin-muted">
                        {message.receivedAt}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <MessageStatusBadge status={message.status} />
                      </td>
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="flex items-center justify-end gap-0.5">
                          <IconButton
                            label={`Read message: ${message.subject}`}
                            onClick={() => openMessage(message)}
                          >
                            <Eye aria-hidden="true" className="size-4" />
                          </IconButton>
                          {message.status !== "archived" ? (
                            <>
                              <IconButton
                                label={
                                  message.status === "new"
                                    ? `Mark as read: ${message.subject}`
                                    : `Mark as unread: ${message.subject}`
                                }
                                onClick={() => changeStatus(message, message.status === "new" ? "read" : "new")}
                              >
                                {message.status === "new" ? (
                                  <MailOpen aria-hidden="true" className="size-4" />
                                ) : (
                                  <Mail aria-hidden="true" className="size-4" />
                                )}
                              </IconButton>
                              {message.status !== "replied" ? (
                                <IconButton
                                  label={`Mark as replied: ${message.subject}`}
                                  onClick={() => changeStatus(message, "replied")}
                                >
                                  <Reply aria-hidden="true" className="size-4" />
                                </IconButton>
                              ) : null}
                              <IconButton
                                label={`Archive message: ${message.subject}`}
                                onClick={() => changeStatus(message, "archived")}
                              >
                                <Archive aria-hidden="true" className="size-4" />
                              </IconButton>
                            </>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-3 border-t border-admin-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-[13px] text-admin-muted">
                Showing <span className="font-semibold text-admin-ink">{from}&ndash;{to}</span> of{" "}
                <span className="font-semibold text-admin-ink">{filtered.length}</span> messages
              </p>
              <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        )}
      </Card>

      {selected ? (
        <Modal
          open
          onClose={() => setSelectedId(null)}
          size="lg"
          title={selected.subject}
          description={`Received ${selected.receivedAt} from ${selected.name}`}
          footer={
            <>
              <Button variant="ghost" onClick={() => setSelectedId(null)}>
                Close
              </Button>
              {selected.status !== "archived" ? (
                <>
                  <Button
                    variant="secondary"
                    onClick={() => changeStatus(selected, selected.status === "replied" ? "read" : "replied")}
                  >
                    <Reply aria-hidden="true" className="size-4" />
                    {selected.status === "replied" ? "Mark as read" : "Mark as replied"}
                  </Button>
                  <Button variant="secondary" onClick={() => changeStatus(selected, "archived")}>
                    <Archive aria-hidden="true" className="size-4" />
                    Archive
                  </Button>
                </>
              ) : (
                <Button variant="secondary" onClick={() => changeStatus(selected, "read")}>
                  <ArchiveRestore aria-hidden="true" className="size-4" />
                  Restore to inbox
                </Button>
              )}
            </>
          }
        >
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <MessageStatusBadge status={selected.status} />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => changeStatus(selected, selected.status === "new" ? "read" : "new")}
              >
                {selected.status === "new" ? "Mark as read" : "Mark as unread"}
              </Button>
            </div>

            <dl className="grid gap-4 rounded-xl border border-admin-line bg-admin-subtle/60 p-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.08em] text-admin-muted">Sender</dt>
                <dd className="mt-1 text-sm font-medium text-admin-ink">{selected.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.08em] text-admin-muted">Email address</dt>
                <dd className="mt-1 text-sm font-medium text-admin-ink">
                  <a href={`mailto:${selected.email}`} className="text-admin-purple hover:underline">
                    {selected.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.08em] text-admin-muted">Phone</dt>
                <dd className="mt-1 text-sm font-medium text-admin-ink">{selected.phone || "Not provided"}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.08em] text-admin-muted">Country</dt>
                <dd className="mt-1 text-sm font-medium text-admin-ink">{selected.country || "Not provided"}</dd>
              </div>
            </dl>

            <div>
              <h3 className="text-sm font-semibold text-admin-ink">Message</h3>
              <p className="mt-2 whitespace-pre-line rounded-xl border border-admin-line bg-admin-surface p-4 text-sm leading-7 text-admin-ink">
                {selected.message}
              </p>
            </div>

            <p className="text-xs leading-5 text-admin-muted">
              Replies are sent from your email account once the backend email service is connected. Marking a message as
              replied only updates its status.
            </p>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}
