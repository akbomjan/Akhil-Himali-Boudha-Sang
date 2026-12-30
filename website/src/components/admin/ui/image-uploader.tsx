"use client";

import { useRef, useState } from "react";
import { CloudUpload, ImagePlus, Lock, RefreshCw, Trash2 } from "lucide-react";
import { cn } from "@/lib/admin/cn";
import { formatBytes } from "@/lib/admin/format";
import type { UploadedImage } from "@/lib/admin/types";
import { Button } from "./button";

export function uploadedImageFromFile(file: File, id: string): UploadedImage {
  return { id, src: URL.createObjectURL(file), name: file.name, size: formatBytes(file.size) };
}

export function releaseImage(image: UploadedImage) {
  if (image.src.startsWith("blob:")) URL.revokeObjectURL(image.src);
}

interface ImageUploaderProps {
  images: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
  multiple?: boolean;
  maxFiles?: number;
  prompt?: string;
  className?: string;
  triggerId?: string;
  previewTone?: "light" | "dark";
}

export function ImageUploader({
  images,
  onChange,
  multiple = false,
  maxFiles,
  prompt,
  className,
  triggerId,
  previewTone = "light",
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);
  const replaceIndexRef = useRef<number>(0);
  const idCounter = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  function nextImageId() {
    idCounter.current += 1;
    return `upload-${Date.now().toString(36)}-${idCounter.current}`;
  }

  function addFiles(files: FileList | File[]) {
    const incoming = Array.from(files);
    const imageFiles = incoming.filter((file) => file.type.startsWith("image/"));
    if (imageFiles.length === 0) {
      setNotice("Only image files (JPG, PNG or WebP) can be added.");
      return;
    }
    setNotice(null);

    if (!multiple) {
      images.forEach(releaseImage);
      onChange([uploadedImageFromFile(imageFiles[0], nextImageId())]);
      return;
    }

    const limit = maxFiles ?? Number.POSITIVE_INFINITY;
    const remaining = Math.max(0, limit - images.length);
    if (remaining === 0) {
      setNotice(`This gallery upload allows up to ${limit} images at a time.`);
      return;
    }
    const accepted = imageFiles.slice(0, remaining);
    if (accepted.length < imageFiles.length) {
      setNotice(`Only ${accepted.length} of ${imageFiles.length} images were added (limit ${limit} per upload).`);
    }
    onChange([...images, ...accepted.map((file) => uploadedImageFromFile(file, nextImageId()))]);
  }

  function removeAt(index: number) {
    const target = images[index];
    if (target) releaseImage(target);
    onChange(images.filter((_, position) => position !== index));
  }

  function replaceAt(index: number, file: File) {
    const target = images[index];
    if (!target) return;
    const next = [...images];
    next[index] = uploadedImageFromFile(file, nextImageId());
    releaseImage(target);
    onChange(next);
  }

  function requestReplace(index: number) {
    replaceIndexRef.current = index;
    if (replaceInputRef.current) {
      replaceInputRef.current.value = "";
      replaceInputRef.current.click();
    }
  }

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
        onChange={(event) => {
          if (event.target.files && event.target.files.length > 0) addFiles(event.target.files);
          event.target.value = "";
        }}
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/*"
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) replaceAt(replaceIndexRef.current, file);
          event.target.value = "";
        }}
      />

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          setDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          if (event.dataTransfer.files.length > 0) addFiles(event.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-6 text-center transition-colors",
          dragging ? "border-admin-purple bg-admin-purple/5" : "border-admin-line bg-admin-subtle/70",
        )}
      >
        <div className="grid size-10 place-items-center rounded-full bg-admin-surface text-admin-purple shadow-sm">
          <CloudUpload aria-hidden="true" className="size-5" />
        </div>
        <p className="mt-3 text-sm font-medium text-admin-ink">
          {prompt ?? (multiple ? "Drag and drop images here" : "Drag and drop an image here")}
        </p>
        <p className="mt-0.5 text-xs leading-5 text-admin-muted">
          JPG, PNG or WebP &middot; {multiple ? "multiple files supported" : "one image at a time"}
        </p>
        <Button id={triggerId} variant="secondary" size="sm" className="mt-3" onClick={() => inputRef.current?.click()}>
          <ImagePlus aria-hidden="true" className="size-4" />
          Browse files
        </Button>
      </div>

      {notice ? (
        <p role="status" className="text-xs font-medium leading-5 text-admin-orange-deep">
          {notice}
        </p>
      ) : null}

      {images.length > 0 && !multiple ? (
        <div className="overflow-hidden rounded-xl border border-admin-line bg-admin-surface">
          <div className={cn("aspect-[16/9] w-full", previewTone === "dark" ? "bg-admin-plum" : "bg-admin-subtle")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[0].src}
              alt={images[0].name}
              className={cn("h-full w-full", previewTone === "dark" ? "object-contain p-6" : "object-cover")}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-admin-line px-3 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-admin-ink">{images[0].name}</p>
              <p className="text-xs text-admin-muted">{images[0].size}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <Button variant="secondary" size="sm" onClick={() => requestReplace(0)}>
                <RefreshCw aria-hidden="true" className="size-3.5" />
                Replace
              </Button>
              <Button variant="danger-ghost" size="sm" onClick={() => removeAt(0)}>
                <Trash2 aria-hidden="true" className="size-3.5" />
                Remove
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {multiple && images.length > 0 ? (
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {images.map((image, index) => (
            <li
              key={image.id}
              className="flex items-center gap-3 rounded-xl border border-admin-line bg-admin-surface p-2.5"
            >
              <div className="size-14 shrink-0 overflow-hidden rounded-lg bg-admin-subtle">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image.src} alt={image.name} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-admin-ink">{image.name}</p>
                <p className="text-xs text-admin-muted">{image.size}</p>
              </div>
              <div className="flex shrink-0 items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => requestReplace(index)}
                  aria-label={`Replace ${image.name}`}
                  title="Replace image"
                  className="grid size-8 place-items-center rounded-lg text-admin-muted transition-colors hover:bg-admin-subtle hover:text-admin-ink"
                >
                  <RefreshCw aria-hidden="true" className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeAt(index)}
                  aria-label={`Delete ${image.name}`}
                  title="Delete image"
                  className="grid size-8 place-items-center rounded-lg text-admin-muted transition-colors hover:bg-admin-danger-soft hover:text-admin-danger"
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      <p className="flex items-start gap-1.5 text-xs leading-5 text-admin-muted">
        <Lock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
        Previews stay in this browser session. Secure uploads to Supabase Storage will be connected in the backend phase.
      </p>
    </div>
  );
}
