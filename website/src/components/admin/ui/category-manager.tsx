"use client";

import { useId, useState, type FormEvent } from "react";
import { Plus, Tag, Trash2 } from "lucide-react";
import { Button, IconButton } from "@/components/admin/ui/button";
import { Field, TextInput } from "@/components/admin/ui/form-controls";
import { Modal } from "@/components/admin/ui/modal";

export function CategoryManager({
  onClose,
  title,
  description,
  categories,
  usage,
  itemNoun,
  onAdd,
  onRemove,
}: {
  onClose: () => void;
  title: string;
  description: string;
  categories: string[];
  usage: Record<string, number>;
  itemNoun: [string, string];
  onAdd: (name: string) => boolean;
  onRemove: (name: string) => void;
}) {
  const [name, setName] = useState("");
  const inputId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (onAdd(name)) setName("");
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={title}
      description={description}
      size="sm"
      footer={
        <Button variant="secondary" onClick={onClose}>
          Done
        </Button>
      }
    >
      <div className="flex flex-col gap-5">
        {categories.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-admin-line px-4 py-7 text-center">
            <Tag aria-hidden="true" className="size-5 text-admin-muted" />
            <p className="text-[13px] text-admin-muted">No categories yet. Add the first one below.</p>
          </div>
        ) : (
          <ul className="flex flex-col divide-y divide-admin-line/70 rounded-xl border border-admin-line">
            {categories.map((category) => {
              const count = usage[category] ?? 0;
              return (
                <li key={category} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-admin-ink">{category}</p>
                    <p className="text-xs text-admin-muted">
                      {count} {count === 1 ? itemNoun[0] : itemNoun[1]}
                    </p>
                  </div>
                  <IconButton label={`Remove ${category}`} tone="danger" onClick={() => onRemove(category)}>
                    <Trash2 aria-hidden="true" className="size-4" />
                  </IconButton>
                </li>
              );
            })}
          </ul>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
          <Field id={inputId} label="New category" hint="Categories that are still in use cannot be removed.">
            <TextInput
              id={inputId}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Community Outreach"
              maxLength={40}
            />
          </Field>
          <Button type="submit" variant="secondary" className="self-start">
            <Plus aria-hidden="true" className="size-4" />
            Add category
          </Button>
        </form>
      </div>
    </Modal>
  );
}
