"use client";

import { useState } from "react";
import { useAdminStore } from "@/components/admin/admin-store";
import { Button } from "@/components/admin/ui/button";
import {
  CharacterCount,
  Field,
  SelectInput,
  TextArea,
  TextInput,
  Toggle,
  inputClassName,
} from "@/components/admin/ui/form-controls";
import { ImageUploader } from "@/components/admin/ui/image-uploader";
import { Modal } from "@/components/admin/ui/modal";
import { SerpPreview } from "@/components/admin/ui/serp-preview";
import { CONTENT_MODULES } from "@/lib/admin/content-modules";
import { formatScheduleLabel, slugify } from "@/lib/admin/format";
import type { ContentItem, ContentModuleKey, ContentStatus, UploadedImage } from "@/lib/admin/types";

const SLUG_BASE: Record<ContentModuleKey, string> = {
  work: "our-work",
  heritage: "buddhist-heritage",
  impact: "impact",
  news: "news",
};

const STATUS_HINT: Record<ContentStatus, string> = {
  draft: "Saved privately — not visible on the public website.",
  published: "Visible on the public website as soon as it is saved.",
  scheduled: "Publishes automatically at the scheduled time once the backend is connected.",
};

function defaultScheduleValue(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  date.setHours(9, 0, 0, 0);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function ContentEditor({
  module,
  item,
  categories,
  onClose,
  onSave,
}: {
  module: ContentModuleKey;
  item: ContentItem | null;
  categories: string[];
  onClose: () => void;
  onSave: (item: ContentItem) => void;
}) {
  const definition = CONTENT_MODULES[module];
  const { makeId } = useAdminStore();

  const [title, setTitle] = useState(item?.title ?? "");
  const [category, setCategory] = useState(item?.category ?? categories[0] ?? "");
  const [excerpt, setExcerpt] = useState(item?.excerpt ?? "");
  const [body, setBody] = useState(item?.body ?? "");
  const [featuredImages, setFeaturedImages] = useState<UploadedImage[]>(
    item?.featuredImage ? [item.featuredImage] : [],
  );
  const [seoTitle, setSeoTitle] = useState(item?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(item?.seoDescription ?? "");
  const [status, setStatus] = useState<ContentStatus>(item?.status ?? "draft");
  const [scheduledFor, setScheduledFor] = useState(item?.scheduledFor ?? defaultScheduleValue());
  const [meta, setMeta] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = { ...(item?.meta ?? {}) };
    for (const field of definition.extraFields) {
      if (initial[field.key] === undefined) initial[field.key] = field.type === "toggle" ? "false" : "";
    }
    return initial;
  });
  const [titleError, setTitleError] = useState<string | null>(null);
  const [scheduleError, setScheduleError] = useState<string | null>(null);

  function updateMeta(key: string, value: string) {
    setMeta((previous) => ({ ...previous, [key]: value }));
  }

  function handleSubmit(mode: "draft" | "publish") {
    const trimmedTitle = title.trim();
    const wantsSchedule = mode === "publish" && definition.supportsSchedule && status === "scheduled";
    let invalid = false;

    if (!trimmedTitle) {
      setTitleError("A title is required before saving.");
      invalid = true;
    }
    if (wantsSchedule && !scheduledFor) {
      setScheduleError("Choose the date and time for scheduled publication.");
      invalid = true;
    }
    if (invalid) return;

    const nextStatus: ContentStatus = mode === "draft" ? "draft" : wantsSchedule ? "scheduled" : "published";
    const trimmedExcerpt = excerpt.trim();
    const trimmedBody = body.trim();

    onSave({
      id: item?.id ?? makeId("content"),
      module,
      title: trimmedTitle,
      slug: item?.slug || slugify(trimmedTitle),
      excerpt: trimmedExcerpt,
      body: trimmedBody,
      category: category || categories[0] || "Uncategorised",
      status: nextStatus,
      featuredImage: featuredImages[0] ?? null,
      seoTitle: seoTitle.trim() || trimmedTitle,
      seoDescription: seoDescription.trim() || trimmedExcerpt,
      updatedAt: item?.updatedAt ?? "",
      updatedBy: item?.updatedBy ?? "",
      scheduledFor: nextStatus === "scheduled" ? scheduledFor : undefined,
      meta,
    });
  }

  const primaryLabel = definition.supportsSchedule && status === "scheduled"
    ? "Schedule publication"
    : item?.status === "published"
      ? "Update & publish"
      : "Publish";

  const slug = item?.slug || slugify(title || "your-page");
  const serpUrl = `himalayanbuddhist.org › ${SLUG_BASE[module]} › ${slug}`;

  return (
    <Modal
      open
      onClose={onClose}
      size="lg"
      title={item ? `Edit ${definition.singular.toLowerCase()}` : `Add new ${definition.singular.toLowerCase()}`}
      description={
        item
          ? `Last updated ${item.updatedAt} by ${item.updatedBy}. Changes stay in this browser session for now.`
          : `Add a new ${definition.singular.toLowerCase()} to the public website. Changes stay in this browser session for now.`
      }
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="secondary" onClick={() => handleSubmit("draft")}>
            Save Draft
          </Button>
          <Button onClick={() => handleSubmit("publish")}>
            {primaryLabel}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <Field id="content-title" label="Title" required error={titleError}>
          <TextInput
            id="content-title"
            data-autofocus
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (titleError) setTitleError(null);
            }}
            placeholder={definition.titlePlaceholder}
            maxLength={120}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="content-category" label={definition.categoryLabel} required>
            <SelectInput
              id="content-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.length === 0 ? <option value="">Uncategorised</option> : null}
              {categories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </SelectInput>
          </Field>
          <Field id="content-status" label="Status" hint={STATUS_HINT[status]}>
            <SelectInput
              id="content-status"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value as ContentStatus);
                setScheduleError(null);
              }}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              {definition.supportsSchedule ? <option value="scheduled">Scheduled</option> : null}
            </SelectInput>
          </Field>
        </div>

        {definition.supportsSchedule && status === "scheduled" ? (
          <Field
            id="content-schedule"
            label="Publication date and time"
            required
            error={scheduleError}
            hint={scheduledFor ? `Scheduled for ${formatScheduleLabel(scheduledFor)}.` : undefined}
          >
            <input
              id="content-schedule"
              type="datetime-local"
              value={scheduledFor}
              onChange={(event) => {
                setScheduledFor(event.target.value);
                if (scheduleError) setScheduleError(null);
              }}
              className={inputClassName}
            />
          </Field>
        ) : null}

        <Field
          id="content-excerpt"
          label={definition.excerptLabel}
          hint="Shown in listings, cards and search results."
          labelAside={<CharacterCount value={excerpt.length} limit={200} />}
        >
          <TextArea
            id="content-excerpt"
            rows={3}
            value={excerpt}
            onChange={(event) => setExcerpt(event.target.value)}
            maxLength={260}
            placeholder="A short summary shown on the public website..."
          />
        </Field>

        <Field id="content-body" label={definition.bodyLabel} hint={definition.bodyHelp}>
          <TextArea
            id="content-body"
            rows={9}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Start writing the full content here..."
          />
        </Field>

        <Field id="content-image" label="Featured image" optional hint="Shown at the top of the story on the public website.">
          <ImageUploader
            triggerId="content-image"
            images={featuredImages}
            onChange={setFeaturedImages}
            prompt="Drag and drop a featured image here"
          />
        </Field>

        {definition.extraFields.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {definition.extraFields.map((field) =>
              field.type === "toggle" ? (
                <div
                  key={field.key}
                  className="rounded-xl border border-admin-line bg-admin-subtle/60 px-4 py-3.5 sm:col-span-2"
                >
                  <Toggle
                    id={`content-meta-${field.key}`}
                    checked={meta[field.key] === "true"}
                    onChange={(checked) => updateMeta(field.key, checked ? "true" : "false")}
                    label={field.label}
                    description={field.helpText}
                  />
                </div>
              ) : (
                <Field key={field.key} id={`content-meta-${field.key}`} label={field.label} optional>
                  <TextInput
                    id={`content-meta-${field.key}`}
                    value={meta[field.key] ?? ""}
                    onChange={(event) => updateMeta(field.key, event.target.value)}
                    placeholder={field.placeholder}
                  />
                </Field>
              ),
            )}
          </div>
        ) : null}

        <div className="flex flex-col gap-4 border-t border-admin-line pt-5">
          <div>
            <h3 className="text-sm font-semibold text-admin-ink">Search engine optimisation</h3>
            <p className="mt-0.5 text-xs leading-5 text-admin-muted">
              Leave these empty to reuse the title and short description automatically.
            </p>
          </div>
          <Field
            id="content-seo-title"
            label="SEO title"
            optional
            labelAside={<CharacterCount value={seoTitle.length} limit={60} />}
          >
            <TextInput
              id="content-seo-title"
              value={seoTitle}
              onChange={(event) => setSeoTitle(event.target.value)}
              placeholder="Title shown in search engine results"
              maxLength={90}
            />
          </Field>
          <Field
            id="content-seo-description"
            label="SEO description"
            optional
            labelAside={<CharacterCount value={seoDescription.length} limit={160} />}
          >
            <TextArea
              id="content-seo-description"
              rows={3}
              value={seoDescription}
              onChange={(event) => setSeoDescription(event.target.value)}
              placeholder="Description shown in search engine results"
              maxLength={220}
            />
          </Field>
          <SerpPreview url={serpUrl} title={seoTitle || title} description={seoDescription || excerpt} />
        </div>
      </div>
    </Modal>
  );
}
