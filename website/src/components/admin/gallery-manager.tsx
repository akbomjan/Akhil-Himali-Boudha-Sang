"use client";

import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, ImagePlus, Images, Pencil, Plus, Save, Search, Tag, Trash2 } from "lucide-react";
import { useAdminStore } from "@/components/admin/admin-store";
import { Button, IconButton } from "@/components/admin/ui/button";
import { Card, CardHeader } from "@/components/admin/ui/card";
import { CategoryManager } from "@/components/admin/ui/category-manager";
import { EmptyState } from "@/components/admin/ui/empty-state";
import { Field, SelectInput, TextArea, TextInput } from "@/components/admin/ui/form-controls";
import { ImageUploader, releaseImage } from "@/components/admin/ui/image-uploader";
import { ConfirmDialog, Modal } from "@/components/admin/ui/modal";
import { PageHeader } from "@/components/admin/ui/page-header";
import { Pagination } from "@/components/admin/ui/pagination";
import { SearchInput } from "@/components/admin/ui/search-input";
import { titleFromFileName } from "@/lib/admin/format";
import type { GalleryImage, UploadedImage } from "@/lib/admin/types";

const PAGE_SIZE = 12;

type DialogState =
  | { type: "edit"; image: GalleryImage }
  | { type: "delete"; image: GalleryImage }
  | { type: "categories" }
  | null;

function GalleryImageEditor({
  image,
  categories,
  onClose,
  onSave,
}: {
  image: GalleryImage;
  categories: string[];
  onClose: () => void;
  onSave: (image: GalleryImage) => void;
}) {
  const [title, setTitle] = useState(image.title);
  const [description, setDescription] = useState(image.description);
  const [category, setCategory] = useState(image.category);
  const [images, setImages] = useState<UploadedImage[]>([
    { id: image.id, src: image.src, name: image.name, size: image.size },
  ]);
  const [titleError, setTitleError] = useState<string | null>(null);

  function handleSave() {
    if (!title.trim()) {
      setTitleError("Enter a title for this image.");
      return;
    }
    const replacement = images[0];
    if (replacement && replacement.src !== image.src) {
      releaseImage({ id: image.id, src: image.src, name: image.name, size: image.size });
    }
    onSave({
      ...image,
      title: title.trim(),
      description: description.trim(),
      category: category || categories[0] || image.category,
      src: replacement?.src ?? image.src,
      name: replacement?.name ?? image.name,
      size: replacement?.size ?? image.size,
    });
  }

  return (
    <Modal
      open
      onClose={onClose}
      size="md"
      title="Edit gallery image"
      description="Update the title, description, category or replace the image file."
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save aria-hidden="true" className="size-4" />
            Save changes
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <Field id="gallery-title" label="Image title" required error={titleError}>
          <TextInput
            id="gallery-title"
            data-autofocus
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (titleError) setTitleError(null);
            }}
            placeholder="e.g. Boudha Stupa at Dawn"
            maxLength={100}
          />
        </Field>
        <Field id="gallery-description" label="Description" optional hint="A short caption shown with the image.">
          <TextArea
            id="gallery-description"
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe what is happening in the photograph..."
            maxLength={240}
          />
        </Field>
        <Field id="gallery-category" label="Category" required>
          <SelectInput id="gallery-category" value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.length === 0 ? <option value={category}>{category}</option> : null}
            {categories.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </SelectInput>
        </Field>
        <Field id="gallery-image-replace" label="Image file" optional hint="Replace the photograph without losing its details or position.">
          <ImageUploader
            triggerId="gallery-image-replace"
            images={images}
            onChange={setImages}
            prompt="Drag and drop a replacement image here"
          />
        </Field>
      </div>
    </Modal>
  );
}

export function GalleryManager() {
  const {
    state,
    makeId,
    addGalleryImages,
    updateGalleryImage,
    deleteGalleryImage,
    moveGalleryImage,
    addGalleryCategory,
    removeGalleryCategory,
  } = useAdminStore();
  const { gallery, galleryCategories } = state;

  const [pending, setPending] = useState<UploadedImage[]>([]);
  const [uploadCategory, setUploadCategory] = useState(galleryCategories[0] ?? "");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<DialogState>(null);

  const ordered = useMemo(() => [...gallery].sort((left, right) => left.order - right.order), [gallery]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return ordered.filter((image) => {
      const matchesQuery =
        query.length === 0 ||
        [image.title, image.description, image.name, image.category].some((value) =>
          value.toLowerCase().includes(query),
        );
      const matchesCategory = categoryFilter === "all" || image.category === categoryFilter;
      return matchesQuery && matchesCategory;
    });
  }, [ordered, search, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const from = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const to = Math.min(safePage * PAGE_SIZE, filtered.length);

  const selectedUploadCategory = galleryCategories.includes(uploadCategory)
    ? uploadCategory
    : (galleryCategories[0] ?? "");

  const categoryUsage = useMemo(
    () =>
      Object.fromEntries(
        galleryCategories.map((category) => [
          category,
          gallery.filter((image) => image.category === category).length,
        ]),
      ),
    [gallery, galleryCategories],
  );

  function handleAddPending() {
    if (pending.length === 0) return;
    const images: GalleryImage[] = pending.map((image) => ({
      id: makeId("gal"),
      src: image.src,
      name: image.name,
      size: image.size,
      title: titleFromFileName(image.name),
      description: "",
      category: selectedUploadCategory || "Uncategorised",
      order: 0,
      uploadedAt: "",
    }));
    addGalleryImages(images);
    setPending([]);
    setSearch("");
    setCategoryFilter("all");
    setPage(Math.max(1, Math.ceil((gallery.length + images.length) / PAGE_SIZE)));
  }

  function resetFilters() {
    setSearch("");
    setCategoryFilter("all");
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Website Content"
        title="Gallery"
        description="Upload photographs, organise them into categories, edit titles and descriptions, and control the order they appear on the public website."
        actions={
          <>
            <Button variant="secondary" onClick={() => setDialog({ type: "categories" })}>
              <Tag aria-hidden="true" className="size-4 text-admin-muted" />
              Manage categories
            </Button>
            <Button
              onClick={() =>
                document.getElementById("gallery-upload")?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              <ImagePlus aria-hidden="true" className="size-4" />
              Upload images
            </Button>
          </>
        }
      />

      <Card id="gallery-upload" className="scroll-mt-24">
        <CardHeader
          title="Upload images"
          description="Drag and drop one or more images, choose a category, then add them to the gallery."
        />
        <div className="grid gap-5 px-5 pb-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_270px] lg:items-start">
          <ImageUploader
            images={pending}
            onChange={setPending}
            multiple
            maxFiles={10}
            prompt="Drag and drop images here to upload"
          />
          <div className="flex flex-col gap-4 rounded-xl border border-admin-line bg-admin-subtle/60 p-4">
            <Field id="upload-category" label="Gallery category" hint="Applied to every image in this upload.">
              <SelectInput
                id="upload-category"
                value={selectedUploadCategory}
                onChange={(event) => setUploadCategory(event.target.value)}
              >
                {galleryCategories.length === 0 ? <option value="">Uncategorised</option> : null}
                {galleryCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </SelectInput>
            </Field>
            <p className="text-xs leading-5 text-admin-muted">
              {pending.length === 0
                ? "No images selected yet."
                : `${pending.length} ${pending.length === 1 ? "image" : "images"} ready to add to the gallery.`}
            </p>
            <Button className="w-full" disabled={pending.length === 0} onClick={handleAddPending}>
              <Plus aria-hidden="true" className="size-4" />
              Add to gallery
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader
          title={`Gallery images (${gallery.length})`}
          description={`${gallery.length} images across ${galleryCategories.length} categories. Use the arrows on each image to change display order.`}
        />
        <div className="flex flex-col gap-3 border-t border-admin-line/70 px-5 py-4 sm:px-6 lg:flex-row lg:items-center">
          <SearchInput
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            placeholder="Search titles, descriptions or file names..."
            className="w-full lg:max-w-xs"
          />
          <SelectInput
            aria-label="Filter by gallery category"
            value={categoryFilter}
            onChange={(event) => {
              setCategoryFilter(event.target.value);
              setPage(1);
            }}
            wrapperClassName="w-full sm:w-52 lg:w-48"
          >
            <option value="all">All categories</option>
            {galleryCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </SelectInput>
        </div>

        {gallery.length === 0 ? (
          <div className="border-t border-admin-line/70">
            <EmptyState
              icon={Images}
              title="No gallery images yet"
              description="Use the upload panel above to drag and drop your first photographs into the gallery."
            />
          </div>
        ) : filtered.length === 0 ? (
          <div className="border-t border-admin-line/70">
            <EmptyState
              icon={Search}
              title="No images match your filters"
              description="Try a different search term or category."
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
            <div className="grid grid-cols-1 gap-4 border-t border-admin-line/70 px-5 py-5 sm:grid-cols-2 sm:px-6 xl:grid-cols-3">
              {visible.map((image) => (
                <article
                  key={image.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-admin-line bg-admin-surface shadow-[0_1px_2px_rgba(41,37,45,0.04)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-admin-subtle">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image.src} alt={image.title} className="h-full w-full object-cover" />
                    <span className="absolute left-2.5 top-2.5 rounded-md bg-admin-plum/85 px-2 py-1 text-[11px] font-bold tabular-nums text-admin-surface">
                      #{image.order}
                    </span>
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-admin-surface/95 px-2.5 py-1 text-[11px] font-semibold text-admin-plum shadow-sm">
                      {image.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 p-3.5">
                    <h3 className="truncate text-sm font-semibold text-admin-ink">{image.title}</h3>
                    <p className="line-clamp-2 min-h-9 text-xs leading-[1.125rem] text-admin-muted">
                      {image.description || "No description added yet."}
                    </p>
                    <p className="text-xs leading-5 text-admin-muted">
                      {image.uploadedAt || "Just now"} &middot; {image.size}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-admin-line/70 px-2 py-1.5">
                    <div className="flex items-center gap-0.5">
                      <IconButton
                        label={`Move image ${image.title} earlier`}
                        disabled={image.order === ordered[0]?.order}
                        onClick={() => moveGalleryImage(image.id, -1)}
                      >
                        <ChevronUp aria-hidden="true" className="size-4" />
                      </IconButton>
                      <IconButton
                        label={`Move image ${image.title} later`}
                        disabled={image.order === ordered[ordered.length - 1]?.order}
                        onClick={() => moveGalleryImage(image.id, 1)}
                      >
                        <ChevronDown aria-hidden="true" className="size-4" />
                      </IconButton>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <IconButton label={`Edit image: ${image.title}`} onClick={() => setDialog({ type: "edit", image })}>
                        <Pencil aria-hidden="true" className="size-4" />
                      </IconButton>
                      <IconButton
                        label={`Delete image: ${image.title}`}
                        tone="danger"
                        onClick={() => setDialog({ type: "delete", image })}
                      >
                        <Trash2 aria-hidden="true" className="size-4" />
                      </IconButton>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-admin-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-[13px] text-admin-muted">
                Showing <span className="font-semibold text-admin-ink">{from}&ndash;{to}</span> of{" "}
                <span className="font-semibold text-admin-ink">{filtered.length}</span> images
              </p>
              <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        )}
      </Card>

      {dialog?.type === "edit" ? (
        <GalleryImageEditor
          key={dialog.image.id}
          image={dialog.image}
          categories={galleryCategories}
          onClose={() => setDialog(null)}
          onSave={(image) => {
            updateGalleryImage(image);
            setDialog(null);
          }}
        />
      ) : null}

      {dialog?.type === "categories" ? (
        <CategoryManager
          onClose={() => setDialog(null)}
          title="Manage gallery categories"
          description="Create and remove the categories used to organise gallery images."
          categories={galleryCategories}
          usage={categoryUsage}
          itemNoun={["image", "images"]}
          onAdd={(name) => addGalleryCategory(name)}
          onRemove={(name) => removeGalleryCategory(name)}
        />
      ) : null}

      <ConfirmDialog
        open={dialog?.type === "delete"}
        onClose={() => setDialog(null)}
        onConfirm={() => {
          if (dialog?.type === "delete") deleteGalleryImage(dialog.image.id);
          setDialog(null);
        }}
        title="Delete gallery image?"
        description={
          dialog?.type === "delete" ? (
            <>
              <span className="font-semibold text-admin-ink">&ldquo;{dialog.image.title}&rdquo;</span> will be removed
              from the gallery. Remaining images keep their display order. This cannot be undone once the backend is
              connected.
            </>
          ) : null
        }
        confirmLabel="Delete image"
      />
    </div>
  );
}
