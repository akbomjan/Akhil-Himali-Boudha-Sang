"use client";

import { useMemo, useState } from "react";
import { Check, Pencil, Power, Save, UserPlus, Users } from "lucide-react";
import { useAdminStore } from "@/components/admin/admin-store";
import { Button, IconButton } from "@/components/admin/ui/button";
import { ActiveBadge, RoleBadge } from "@/components/admin/ui/badges";
import { Card, CardHeader } from "@/components/admin/ui/card";
import { EmptyState } from "@/components/admin/ui/empty-state";
import { Field, SelectInput, TextInput, Toggle } from "@/components/admin/ui/form-controls";
import { Modal } from "@/components/admin/ui/modal";
import { PageHeader } from "@/components/admin/ui/page-header";
import { SearchInput } from "@/components/admin/ui/search-input";
import { DEMO_USER, ROLES } from "@/lib/admin/current-user";
import { initialsFromName, isValidEmail } from "@/lib/admin/format";
import type { AdminUser, RoleKey } from "@/lib/admin/types";

type DialogState = { type: "create" } | { type: "edit"; user: AdminUser } | null;

function UserEditorModal({
  user,
  existingUsers,
  onClose,
  onSave,
}: {
  user: AdminUser | null;
  existingUsers: AdminUser[];
  onClose: () => void;
  onSave: (user: AdminUser) => void;
}) {
  const { makeId } = useAdminStore();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [role, setRole] = useState<RoleKey>(user?.role ?? "editor");
  const [active, setActive] = useState(user?.active ?? true);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const roleDefinition = ROLES.find((definition) => definition.key === role);

  function handleSave() {
    const nextErrors: typeof errors = {};
    if (!name.trim()) nextErrors.name = "Enter the administrator's full name.";
    if (!isValidEmail(email)) {
      nextErrors.email = "Enter a valid email address.";
    } else {
      const duplicate = existingUsers.some(
        (existing) => existing.id !== user?.id && existing.email.toLowerCase() === email.trim().toLowerCase(),
      );
      if (duplicate) nextErrors.email = "Another administrator already uses this email address.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSave({
      id: user?.id ?? makeId("usr"),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
      active,
      lastLogin: user?.lastLogin ?? "Never",
    });
  }

  return (
    <Modal
      open
      onClose={onClose}
      size="md"
      title={user ? "Edit administrator" : "Add administrator"}
      description={
        user
          ? "Update this administrator's details, role or account status."
          : "Create an administrator account and assign its role. Sign-in credentials are issued once authentication is connected."
      }
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save aria-hidden="true" className="size-4" />
            {user ? "Save changes" : "Add administrator"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <Field id="user-name" label="Full name" required error={errors.name}>
          <TextInput
            id="user-name"
            data-autofocus
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (errors.name) setErrors((previous) => ({ ...previous, name: undefined }));
            }}
            placeholder="e.g. Pema Dolkar Lama"
            maxLength={80}
          />
        </Field>
        <Field id="user-email" label="Email address" required error={errors.email}>
          <TextInput
            id="user-email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) setErrors((previous) => ({ ...previous, email: undefined }));
            }}
            placeholder="name@himalayanbuddhist.org"
            maxLength={120}
          />
        </Field>
        <Field id="user-role" label="Role" required hint={roleDefinition?.summary}>
          <SelectInput id="user-role" value={role} onChange={(event) => setRole(event.target.value as RoleKey)}>
            {ROLES.map((definition) => (
              <option key={definition.key} value={definition.key}>
                {definition.label}
              </option>
            ))}
          </SelectInput>
        </Field>

        {roleDefinition ? (
          <div className="rounded-xl border border-admin-line bg-admin-subtle/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-admin-muted">
              {roleDefinition.label} permissions
            </p>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {roleDefinition.permissions.map((permission) => (
                <li key={permission} className="flex items-center gap-2 text-[13px] text-admin-ink">
                  <Check aria-hidden="true" className="size-3.5 shrink-0 text-admin-success" />
                  {permission}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="rounded-xl border border-admin-line bg-admin-subtle/60 px-4 py-3.5">
          <Toggle
            id="user-active"
            checked={active}
            onChange={setActive}
            label="Account active — administrator can sign in"
            description="Inactive accounts keep their details but cannot sign in once authentication is connected."
          />
        </div>
      </div>
    </Modal>
  );
}

export function UsersManager() {
  const { state, saveUser, toggleUserActive } = useAdminStore();
  const users = state.users;

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | RoleKey>("all");
  const [dialog, setDialog] = useState<DialogState>(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return users.filter((user) => {
      const matchesQuery =
        query.length === 0 || `${user.name} ${user.email}`.toLowerCase().includes(query);
      const matchesRole = roleFilter === "all" || user.role === roleFilter;
      return matchesQuery && matchesRole;
    });
  }, [users, search, roleFilter]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Administration"
        title="User Management"
        description="Manage administrator accounts, assign roles and activate or deactivate access to the portal."
        actions={
          <Button onClick={() => setDialog({ type: "create" })}>
            <UserPlus aria-hidden="true" className="size-4" />
            Add administrator
          </Button>
        }
      />

      <Card>
        <div className="flex flex-col gap-3 px-5 py-4 sm:px-6 xl:flex-row xl:items-center">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by name or email..."
            className="w-full xl:max-w-xs"
          />
          <SelectInput
            aria-label="Filter by role"
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value as typeof roleFilter)}
            wrapperClassName="w-full sm:w-52"
          >
            <option value="all">All roles</option>
            {ROLES.map((definition) => (
              <option key={definition.key} value={definition.key}>
                {definition.label}
              </option>
            ))}
          </SelectInput>
        </div>

        {filtered.length === 0 ? (
          <div className="border-t border-admin-line/70">
            <EmptyState
              icon={Users}
              title="No administrators found"
              description="No administrator accounts match your search or role filter."
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSearch("");
                    setRoleFilter("all");
                  }}
                >
                  Clear filters
                </Button>
              }
              compact
            />
          </div>
        ) : (
          <div className="admin-scrollbar overflow-x-auto border-t border-admin-line/70">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="bg-admin-subtle text-[11px] uppercase tracking-[0.08em] text-admin-muted">
                <tr>
                  <th scope="col" className="px-5 py-2.5 font-semibold sm:px-6">Administrator</th>
                  <th scope="col" className="px-4 py-2.5 font-semibold">Role</th>
                  <th scope="col" className="px-4 py-2.5 font-semibold">Status</th>
                  <th scope="col" className="px-4 py-2.5 font-semibold">Last sign-in</th>
                  <th scope="col" className="px-5 py-2.5 text-right font-semibold sm:px-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-admin-line/70">
                {filtered.map((user) => {
                  const isSelf = user.id === DEMO_USER.id;
                  return (
                    <tr key={user.id} className="align-middle transition-colors hover:bg-admin-subtle/50">
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="grid size-9 shrink-0 place-items-center rounded-full bg-admin-plum/10 text-xs font-bold text-admin-plum"
                          >
                            {initialsFromName(user.name)}
                          </span>
                          <span className="min-w-0">
                            <span className="flex items-center gap-2">
                              <span className="truncate text-[13px] font-semibold text-admin-ink">{user.name}</span>
                              {isSelf ? (
                                <span className="shrink-0 rounded-full bg-admin-subtle px-2 py-0.5 text-[11px] font-semibold text-admin-muted">
                                  You
                                </span>
                              ) : null}
                            </span>
                            <span className="block max-w-[240px] truncate text-xs text-admin-muted">{user.email}</span>
                          </span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <RoleBadge role={user.role} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <ActiveBadge active={user.active} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[13px] text-admin-muted">{user.lastLogin}</td>
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="flex items-center justify-end gap-0.5">
                          <IconButton
                            label={`Edit administrator: ${user.name}`}
                            onClick={() => setDialog({ type: "edit", user })}
                          >
                            <Pencil aria-hidden="true" className="size-4" />
                          </IconButton>
                          <IconButton
                            label={
                              isSelf && user.active
                                ? "You cannot deactivate your own account"
                                : user.active
                                  ? `Deactivate ${user.name}`
                                  : `Activate ${user.name}`
                            }
                            disabled={isSelf && user.active}
                            onClick={() => toggleUserActive(user.id)}
                          >
                            <Power aria-hidden="true" className="size-4" />
                          </IconButton>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card>
        <CardHeader
          title="Roles and permissions"
          description="Roles are prepared for role-based access control. Server-side enforcement arrives with the backend."
        />
        <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2 sm:px-6 xl:grid-cols-4">
          {ROLES.map((definition) => (
            <div key={definition.key} className="flex flex-col gap-2.5 rounded-xl border border-admin-line bg-admin-subtle/50 p-4">
              <div className="self-start">
                <RoleBadge role={definition.key} />
              </div>
              <p className="text-[13px] leading-5 text-admin-muted">{definition.summary}</p>
              <ul className="mt-auto flex flex-col gap-1.5 border-t border-admin-line/70 pt-3">
                {definition.permissions.map((permission) => (
                  <li key={permission} className="flex items-start gap-1.5 text-xs leading-5 text-admin-ink">
                    <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-admin-success" />
                    {permission}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      {dialog ? (
        <UserEditorModal
          key={dialog.type === "edit" ? dialog.user.id : "new-user"}
          user={dialog.type === "edit" ? dialog.user : null}
          existingUsers={users}
          onClose={() => setDialog(null)}
          onSave={(user) => {
            saveUser(user);
            setDialog(null);
          }}
        />
      ) : null}
    </div>
  );
}
