"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Eye, FileText, FolderOpen, Pencil, Plus, Search, Tag, Trash2 } from "lucide-react";
import { ContentEditor } from "@/components/admin/content-editor";
import { useAdminStore } from "@/components/admin/admin-store";
import { Button, IconButton, buttonStyles } from "@/components/admin/ui/button";
import { Badge, ContentStatusBadge } from "@/components/admin/ui/badges";
import { Card } from "@/components/admin/ui/card";
import { CategoryManager } from "@/components/admin/ui/category-manager";
import { EmptyState } from "@/components/admin/ui/empty-state";
import { SelectInput } from "@/components/admin/ui/form-controls";
import { ConfirmDialog } from "@/components/admin/ui/modal";
import { Modal } from "@/components/admin/ui/modal";
import { PageHeader } from "@/components/admin/ui/page-header";
import { Pagination } from "@/components/admin/ui/pagination";
import { SearchInput } from "@/components/admin/ui/search-input";
import { SerpPreview } from "@/components/admin/ui/serp-preview";
import { CONTENT_MODULES, type ContentModuleDefinition } from "@/lib/admin/content-modules";
import { formatScheduleLabel } from "@/lib/admin/format";
import type { ContentItem, ContentModuleKey } from "@/lib/admin/types";

type DialogState =
  | { type: "create" }
  | { type: "edit"; item: ContentItem }
  | { type: "view"; item: ContentItem }
  | { type: "delete"; item: ContentItem }
  | { type: "categories" }
  | null;

const PAGE_SIZE = 6;
const SLUG_BASE: Record<ContentModuleKey, string> = {
  work: "our-work",
  heritage: "buddhist-heritage",
  impact: "impact",
  news: "news",
};

function ContentPreviewModal({
  definition,
  item,
  onClose,
  onEdit,
}: {
  definition: ContentModuleDefinition;
  item: ContentItem;
  onClose: () => void;
  onEdit: () => void;
}) {
  const paragraphs = item.body.split(/\n{2,}/).filter((paragraph) => paragraph.trim().length > 0);
  const metaEntries = definition.extraFields
    .map((field) => ({
      label: field.label,
      value:
        field.type === "toggle"
          ? item.meta[field.key] === "true"
            ? "Yes"
            : "No"
          : (item.meta[field.key] ?? "").trim(),
    }))
    .filter((entry) => entry.value.length > 0);

  return (
    <Modal
      open
      onClose={onClose}
      size="lg"
      title={item.title}
      description={`${definition.label} · Last updated ${item.updatedAt} by ${item.updatedBy}`}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button onClick={onEdit}>
            <Pencil aria-hidden="true" className="size-4" />
            Edit
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <ContentStatusBadge status={item.status} />
          <Badge tone="purple">{item.category}</Badge>
          {item.status === "scheduled" && item.scheduledFor ? (
            <Badge tone="warning">Publishes {formatScheduleLabel(item.scheduledFor)}</Badge>
          ) : null}
        </div>

        {item.featuredImage ? (
          <div className="overflow-hidden rounded-xl border border-admin-line bg-admin-subtle">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.featuredImage.src}
              alt={item.featuredImage.name}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        ) : null}

        {item.excerpt ? <p className="text-[15px] font-medium leading-7 text-admin-ink">{item.excerpt}</p> : null}

        <div className="flex flex-col gap-3.5 text-sm leading-7 text-admin-ink/90">
          {paragraphs.length > 0 ? (
            paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)
          ) : (
            <p className="text-admin-muted">No full content has been written yet.</p>
          )}
        </div>

        {metaEntries.length > 0 ? (
          <dl className="grid gap-4 rounded-xl border border-admin-line bg-admin-subtle/60 p-4 sm:grid-cols-2">
            {metaEntries.map((entry) => (
              <div key={entry.label}>
                <dt className="text-xs font-medium uppercase tracking-[0.08em] text-admin-muted">{entry.label}</dt>
                <dd className="mt-1 text-sm font-medium text-admin-ink">{entry.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="border-t border-admin-line pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-admin-muted">Search preview</p>
          <div className="mt-2.5">
            <SerpPreview
              url={`himalayanbuddhist.org › ${SLUG_BASE[item.module]} › ${item.slug}`}
              title={item.seoTitle || item.title}
              description={item.seoDescription || item.excerpt}
            />
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function ContentModule({ module }: { module: ContentModuleKey }) {
  const definition = CONTENT_MODULES[module];
  const { state, saveContentItem, deleteContentItem, addCategory, removeCategory } = useAdminStore();
  const items = state.collections[module];
  const categories = state.categories[module];

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<DialogState>(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchesQuery =
        query.length === 0 ||
        [item.title, item.excerpt, item.category].some((value) => value.toLowerCase().includes(query));
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [items, search, categoryFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const from = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const to = Math.min(safePage * PAGE_SIZE, filtered.length);

  const usage = useMemo(
    () =>
      Object.fromEntries(
        categories.map((category) => [category, items.filter((item) => item.category === category).length]),
      ),
    [categories, items],
  );

  function resetFilters() {
    setSearch("");
    setCategoryFilter("all");
    setStatusFilter("all");
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Website Content"
        title={definition.label}
        description={definition.description}
        actions={
          <>
            {definition.publicPath ? (
              <Link
                href={definition.publicPath}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({ variant: "secondary" })}
              >
                View on website
                <ExternalLink aria-hidden="true" className="size-4 text-admin-muted" />
              </Link>
            ) : null}
            <Button onClick={() => setDialog({ type: "create" })}>
              <Plus aria-hidden="true" className="size-4" />
              Add {definition.singular}
            </Button>
          </>
        }
      />

      <Card>
        <div className="flex flex-col gap-3 px-5 py-4 sm:px-6 xl:flex-row xl:items-center">
          <SearchInput
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            placeholder={`Search ${definition.plural.toLowerCase()}...`}
            className="w-full xl:max-w-xs"
          />
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <SelectInput
              aria-label={definition.categoryLabel}
              value={categoryFilter}
              onChange={(event) => {
                setCategoryFilter(event.target.value);
                setPage(1);
              }}
              wrapperClassName="w-full sm:w-48"
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </SelectInput>
            <SelectInput
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setPage(1);
              }}
              wrapperClassName="w-full sm:w-40"
            >
              <option value="all">All statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              {definition.supportsSchedule ? <option value="scheduled">Scheduled</option> : null}
            </SelectInput>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="self-start xl:ml-auto xl:self-center"
            onClick={() => setDialog({ type: "categories" })}
          >
            <Tag aria-hidden="true" className="size-4 text-admin-muted" />
            Manage categories
          </Button>
        </div>

        {items.length === 0 ? (
          <div className="border-t border-admin-line/70">
            <EmptyState
              icon={FolderOpen}
              title={`No ${definition.plural.toLowerCase()} yet`}
              description={`Create the first ${definition.singular.toLowerCase()} to have it appear on the public website.`}
              action={
                <Button onClick={() => setDialog({ type: "create" })}>
                  <Plus aria-hidden="true" className="size-4" />
                  Add {definition.singular}
                </Button>
              }
            />
          </div>
        ) : filtered.length === 0 ? (
          <div className="border-t border-admin-line/70">
            <EmptyState
              icon={Search}
              title="No matches found"
              description="Nothing matches your search or filters. Try a different term or clear the filters."
              action={
                <Button variant="secondary" size="sm" onClick={resetFilters}>
                  Clear filters
                </Button>
              }
              compact
            />
          </div>
        ) : (
          <>
            <div className="admin-scrollbar overflow-x-auto border-t border-admin-line/70">
              <table className="w-full min-w-[880px] table-fixed text-left text-sm">
                <colgroup>
                  <col />
                  <col className="w-[15%]" />
                  {definition.listColumn ? <col className="w-[14%]" /> : null}
                  <col className="w-[112px]" />
                  <col className="w-[142px]" />
                  <col className="w-[148px]" />
                </colgroup>
                <thead className="bg-admin-subtle text-[11px] uppercase tracking-[0.08em] text-admin-muted">
                  <tr>
                    <th scope="col" className="px-5 py-2.5 font-semibold sm:px-6">Title</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Category</th>
                    {definition.listColumn ? (
                      <th scope="col" className="px-4 py-2.5 font-semibold">{definition.listColumn.label}</th>
                    ) : null}
                    <th scope="col" className="px-4 py-2.5 font-semibold">Status</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Updated</th>
                    <th scope="col" className="px-4 py-2.5 text-right font-semibold sm:px-5">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-admin-line/70">
                  {visible.map((item) => (
                    <tr key={item.id} className="align-middle transition-colors hover:bg-admin-subtle/50">
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="size-11 shrink-0 overflow-hidden rounded-lg border border-admin-line bg-admin-subtle">
                            {item.featuredImage ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={item.featuredImage.src} alt="" className="h-full w-full object-cover" />
                            ) : (
                              <span className="grid h-full w-full place-items-center text-admin-muted">
                                <FileText aria-hidden="true" className="size-4" />
                              </span>
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold text-admin-ink">{item.title}</span>
                            <span className="block truncate text-xs text-admin-muted">
                              {item.excerpt || "No short description yet"}
                            </span>
                          </span>
                        </div>
                      </td>
                      <td className="truncate px-4 py-3.5 text-[13px] text-admin-ink">{item.category}</td>
                      {definition.listColumn ? (
                        <td className="truncate px-4 py-3.5 text-[13px] text-admin-muted">
                          {definition.listColumn.value(item)}
                        </td>
                      ) : null}
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <ContentStatusBadge status={item.status} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <span className="block text-[13px] text-admin-ink">{item.updatedAt}</span>
                        <span className="block text-xs text-admin-muted">by {item.updatedBy}</span>
                      </td>
                      <td className="px-4 py-3.5 sm:px-5">
                        <div className="flex items-center justify-end gap-0.5">
                          <IconButton
                            label={`View ${definition.singular.toLowerCase()}: ${item.title}`}
                            onClick={() => setDialog({ type: "view", item })}
                          >
                            <Eye aria-hidden="true" className="size-4" />
                          </IconButton>
                          <IconButton
                            label={`Edit ${definition.singular.toLowerCase()}: ${item.title}`}
                            onClick={() => setDialog({ type: "edit", item })}
                          >
                            <Pencil aria-hidden="true" className="size-4" />
                          </IconButton>
                          <IconButton
                            label={`Delete ${definition.singular.toLowerCase()}: ${item.title}`}
                            tone="danger"
                            onClick={() => setDialog({ type: "delete", item })}
                          >
                            <Trash2 aria-hidden="true" className="size-4" />
                          </IconButton>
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
                <span className="font-semibold text-admin-ink">{filtered.length}</span>{" "}
                {definition.plural.toLowerCase()}
              </p>
              <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        )}
      </Card>

      {dialog?.type === "create" || dialog?.type === "edit" ? (
        <ContentEditor
          key={dialog.type === "edit" ? dialog.item.id : "new-item"}
          module={module}
          item={dialog.type === "edit" ? dialog.item : null}
          categories={categories}
          onClose={() => setDialog(null)}
          onSave={(item) => {
            saveContentItem(item);
            setDialog(null);
          }}
        />
      ) : null}

      {dialog?.type === "view" ? (
        <ContentPreviewModal
          definition={definition}
          item={dialog.item}
          onClose={() => setDialog(null)}
          onEdit={() => setDialog({ type: "edit", item: dialog.item })}
        />
      ) : null}

      {dialog?.type === "categories" ? (
        <CategoryManager
          onClose={() => setDialog(null)}
          title="Manage categories"
          description={`Create and remove the ${definition.categoryLabel.toLowerCase()} options used to organise ${definition.plural.toLowerCase()}.`}
          categories={categories}
          usage={usage}
          itemNoun={[definition.singular.toLowerCase(), definition.plural.toLowerCase()]}
          onAdd={(name) => addCategory(module, name)}
          onRemove={(name) => removeCategory(module, name)}
        />
      ) : null}

      <ConfirmDialog
        open={dialog?.type === "delete"}
        onClose={() => setDialog(null)}
        onConfirm={() => {
          if (dialog?.type === "delete") deleteContentItem(module, dialog.item.id);
          setDialog(null);
          setPage(1);
        }}
        title={`Delete ${definition.singular.toLowerCase()}?`}
        description={
          dialog?.type === "delete" ? (
            <>
              <span className="font-semibold text-admin-ink">&ldquo;{dialog.item.title}&rdquo;</span> will be removed
              from {definition.label}. This action cannot be undone once the backend is connected.
            </>
          ) : null
        }
        confirmLabel="Delete"
      />
    </div>
  );
}
