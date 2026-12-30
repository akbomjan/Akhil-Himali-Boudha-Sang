"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Pencil, Plus, Power, Save, Search, Trash2, Users } from "lucide-react";
import { useAdminStore } from "@/components/admin/admin-store";
import { Button, IconButton, buttonStyles } from "@/components/admin/ui/button";
import { ActiveBadge, Badge } from "@/components/admin/ui/badges";
import { Card } from "@/components/admin/ui/card";
import { EmptyState } from "@/components/admin/ui/empty-state";
import { Field, SelectInput, TextInput, Toggle } from "@/components/admin/ui/form-controls";
import { ImageUploader } from "@/components/admin/ui/image-uploader";
import { ConfirmDialog, Modal } from "@/components/admin/ui/modal";
import { PageHeader } from "@/components/admin/ui/page-header";
import { Pagination } from "@/components/admin/ui/pagination";
import { SearchInput } from "@/components/admin/ui/search-input";
import { initialsFromName } from "@/lib/admin/format";
import type { CommitteeGroup, CommitteeMember, UploadedImage } from "@/lib/admin/types";

const PAGE_SIZE = 8;

type DialogState =
  | { type: "create" }
  | { type: "edit"; member: CommitteeMember }
  | { type: "delete"; member: CommitteeMember }
  | null;

function MemberEditorModal({
  member,
  nextOrder,
  onClose,
  onSave,
}: {
  member: CommitteeMember | null;
  nextOrder: number;
  onClose: () => void;
  onSave: (member: CommitteeMember) => void;
}) {
  const { makeId } = useAdminStore();
  const [name, setName] = useState(member?.name ?? "");
  const [designation, setDesignation] = useState(member?.designation ?? "");
  const [group, setGroup] = useState<CommitteeGroup>(member?.group ?? "general");
  const [sortOrder, setSortOrder] = useState(String(member?.sortOrder ?? nextOrder));
  const [active, setActive] = useState(member?.active ?? true);
  const [photos, setPhotos] = useState<UploadedImage[]>(member?.photo ? [member.photo] : []);
  const [errors, setErrors] = useState<{ name?: string; designation?: string; sortOrder?: string }>({});

  function handleSave() {
    const nextErrors: typeof errors = {};
    if (!name.trim()) nextErrors.name = "Enter the member's full name.";
    if (!designation.trim()) nextErrors.designation = "Enter a designation, such as President or Member.";
    const orderNumber = Number(sortOrder);
    if (!Number.isFinite(orderNumber) || orderNumber < 1) {
      nextErrors.sortOrder = "Display order must be a number from 1 upwards.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSave({
      id: member?.id ?? makeId("member"),
      name: name.trim(),
      designation: designation.trim(),
      group,
      sortOrder: Math.round(orderNumber),
      active,
      photo: photos[0] ?? null,
    });
  }

  return (
    <Modal
      open
      onClose={onClose}
      size="md"
      title={member ? "Edit committee member" : "Add committee member"}
      description={
        member
          ? "Update this member's details, photograph, display order or website visibility."
          : "Add a new member to the executive committee or general members shown on the public website."
      }
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save aria-hidden="true" className="size-4" />
            {member ? "Save changes" : "Add member"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <Field id="member-name" label="Full name" required error={errors.name}>
          <TextInput
            id="member-name"
            data-autofocus
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (errors.name) setErrors((previous) => ({ ...previous, name: undefined }));
            }}
            placeholder="e.g. Ang Dorje Sherpa"
            maxLength={80}
          />
        </Field>

        <Field id="member-designation" label="Designation" required error={errors.designation}>
          <TextInput
            id="member-designation"
            value={designation}
            onChange={(event) => {
              setDesignation(event.target.value);
              if (errors.designation) setErrors((previous) => ({ ...previous, designation: undefined }));
            }}
            placeholder="e.g. President, General Secretary, Member"
            maxLength={60}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="member-group" label="Committee group" required>
            <SelectInput
              id="member-group"
              value={group}
              onChange={(event) => setGroup(event.target.value as CommitteeGroup)}
            >
              <option value="executive">Executive committee</option>
              <option value="general">General members</option>
            </SelectInput>
          </Field>
          <Field
            id="member-order"
            label="Display order"
            required
            error={errors.sortOrder}
            hint="Lower numbers appear first on the public page."
          >
            <TextInput
              id="member-order"
              type="number"
              min={1}
              step={1}
              inputMode="numeric"
              value={sortOrder}
              onChange={(event) => {
                setSortOrder(event.target.value);
                if (errors.sortOrder) setErrors((previous) => ({ ...previous, sortOrder: undefined }));
              }}
            />
          </Field>
        </div>

        <Field
          id="member-photo"
          label="Member photograph"
          optional
          hint="Square portrait images work best. Leave empty to show initials instead."
        >
          <ImageUploader
            triggerId="member-photo"
            images={photos}
            onChange={setPhotos}
            prompt="Drag and drop a portrait photograph here"
          />
        </Field>

        <div className="rounded-xl border border-admin-line bg-admin-subtle/60 px-4 py-3.5">
          <Toggle
            id="member-active"
            checked={active}
            onChange={setActive}
            label="Active — show on the public website"
            description="Inactive members are kept in the portal but hidden from the public Our Committee page."
          />
        </div>
      </div>
    </Modal>
  );
}

export function CommitteeManager() {
  const { state, saveMember, deleteMember, toggleMemberActive } = useAdminStore();
  const members = state.members;

  const [search, setSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState<"all" | CommitteeGroup>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<DialogState>(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return members
      .filter((member) => {
        const matchesQuery =
          query.length === 0 || `${member.name} ${member.designation}`.toLowerCase().includes(query);
        const matchesGroup = groupFilter === "all" || member.group === groupFilter;
        const matchesStatus =
          statusFilter === "all" || (statusFilter === "active" ? member.active : !member.active);
        return matchesQuery && matchesGroup && matchesStatus;
      })
      .sort((left, right) => left.sortOrder - right.sortOrder);
  }, [members, search, groupFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const from = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const to = Math.min(safePage * PAGE_SIZE, filtered.length);

  const hasFilters = search.trim().length > 0 || groupFilter !== "all" || statusFilter !== "all";
  const executiveCount = members.filter((member) => member.group === "executive").length;
  const activeCount = members.filter((member) => member.active).length;
  const nextOrder = members.reduce((maximum, member) => Math.max(maximum, member.sortOrder), 0) + 1;

  function resetFilters() {
    setSearch("");
    setGroupFilter("all");
    setStatusFilter("all");
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Website Content"
        title="Our Committee"
        description="Manage executive committee members and general members, including photographs, designations, display order and website visibility."
        actions={
          <>
            <Link href="/board-members" target="_blank" rel="noreferrer" className={buttonStyles({ variant: "secondary" })}>
              View on website
              <ExternalLink aria-hidden="true" className="size-4 text-admin-muted" />
            </Link>
            <Button onClick={() => setDialog({ type: "create" })}>
              <Plus aria-hidden="true" className="size-4" />
              Add committee member
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: "Total members", value: members.length },
          { label: "Executive committee", value: executiveCount },
          { label: "Visible on website", value: activeCount },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-baseline justify-between gap-3 rounded-xl border border-admin-line bg-admin-surface px-4 py-3 sm:flex-col sm:items-start sm:gap-1 sm:px-5 sm:py-4"
          >
            <span className="text-xs font-medium uppercase tracking-[0.08em] text-admin-muted">{stat.label}</span>
            <span className="text-xl font-semibold tabular-nums text-admin-ink">{stat.value}</span>
          </div>
        ))}
      </div>

      <Card>
        <div className="flex flex-col gap-3 px-5 py-4 sm:px-6 xl:flex-row xl:items-center">
          <SearchInput
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            placeholder="Search by name or designation..."
            className="w-full xl:max-w-xs"
          />
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <SelectInput
              aria-label="Filter by committee group"
              value={groupFilter}
              onChange={(event) => {
                setGroupFilter(event.target.value as typeof groupFilter);
                setPage(1);
              }}
              wrapperClassName="w-full sm:w-48"
            >
              <option value="all">All groups</option>
              <option value="executive">Executive committee</option>
              <option value="general">General members</option>
            </SelectInput>
            <SelectInput
              aria-label="Filter by visibility"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value as typeof statusFilter);
                setPage(1);
              }}
              wrapperClassName="w-full sm:w-40"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </SelectInput>
          </div>
        </div>

        {members.length === 0 ? (
          <div className="border-t border-admin-line/70">
            <EmptyState
              icon={Users}
              title="No committee members yet"
              description="Add the first committee member to have them appear on the public Our Committee page."
              action={
                <Button onClick={() => setDialog({ type: "create" })}>
                  <Plus aria-hidden="true" className="size-4" />
                  Add committee member
                </Button>
              }
            />
          </div>
        ) : filtered.length === 0 ? (
          <div className="border-t border-admin-line/70">
            <EmptyState
              icon={Search}
              title="No members found"
              description="No committee members match your search or filters."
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
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead className="bg-admin-subtle text-[11px] uppercase tracking-[0.08em] text-admin-muted">
                  <tr>
                    <th scope="col" className="px-5 py-2.5 font-semibold sm:px-6">Member</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Group</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Order</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Status</th>
                    <th scope="col" className="px-5 py-2.5 text-right font-semibold sm:px-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-admin-line/70">
                  {visible.map((member) => (
                    <tr key={member.id} className="align-middle transition-colors hover:bg-admin-subtle/50">
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="flex items-center gap-3">
                          <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-admin-line bg-admin-plum/10 text-xs font-bold text-admin-plum">
                            {member.photo ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={member.photo.src}
                                alt={`Portrait of ${member.name}`}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              initialsFromName(member.name)
                            )}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-admin-ink">
                              {member.name || "Unnamed member"}
                            </span>
                            <span className="block truncate text-xs text-admin-muted">{member.designation}</span>
                          </span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <Badge tone={member.group === "executive" ? "purple" : "neutral"}>
                          {member.group === "executive" ? "Executive" : "General"}
                        </Badge>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[13px] tabular-nums text-admin-muted">
                        #{member.sortOrder}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <ActiveBadge active={member.active} />
                      </td>
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="flex items-center justify-end gap-0.5">
                          <IconButton
                            label={`Edit committee member: ${member.name}`}
                            onClick={() => setDialog({ type: "edit", member })}
                          >
                            <Pencil aria-hidden="true" className="size-4" />
                          </IconButton>
                          <IconButton
                            label={
                              member.active
                                ? `Hide ${member.name} from the website`
                                : `Show ${member.name} on the website`
                            }
                            onClick={() => toggleMemberActive(member.id)}
                          >
                            <Power aria-hidden="true" className="size-4" />
                          </IconButton>
                          <IconButton
                            label={`Remove committee member: ${member.name}`}
                            tone="danger"
                            onClick={() => setDialog({ type: "delete", member })}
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
                <span className="font-semibold text-admin-ink">{filtered.length}</span> members
                {hasFilters ? " matching your filters" : ""}
              </p>
              <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        )}
      </Card>

      {dialog?.type === "create" || dialog?.type === "edit" ? (
        <MemberEditorModal
          key={dialog.type === "edit" ? dialog.member.id : "new-member"}
          member={dialog.type === "edit" ? dialog.member : null}
          nextOrder={nextOrder}
          onClose={() => setDialog(null)}
          onSave={(member) => {
            saveMember(member);
            setDialog(null);
          }}
        />
      ) : null}

      <ConfirmDialog
        open={dialog?.type === "delete"}
        onClose={() => setDialog(null)}
        onConfirm={() => {
          if (dialog?.type === "delete") deleteMember(dialog.member.id);
          setDialog(null);
          setPage(1);
        }}
        title="Remove committee member?"
        description={
          dialog?.type === "delete" ? (
            <>
              <span className="font-semibold text-admin-ink">
                {dialog.member.name} &mdash; {dialog.member.designation}
              </span>{" "}
              will be removed from the committee list on the public website. This cannot be undone once the backend is
              connected.
            </>
          ) : null
        }
        confirmLabel="Remove member"
      />
    </div>
  );
}
