import type { RoleKey } from "./types";

/**
 * Placeholder identity for the UI-only phase.
 * Real sessions and server-side authorization arrive with the backend.
 */
export const DEMO_USER = {
  id: "usr-001",
  name: "Tenzing Dorje Lama",
  role: "Super Admin",
  roleKey: "super-admin" as RoleKey,
  email: "tenzing.lama@himalayanbuddhist.org",
};

export interface RoleDefinition {
  key: RoleKey;
  label: string;
  summary: string;
  permissions: string[];
}

export const ROLES: RoleDefinition[] = [
  {
    key: "super-admin",
    label: "Super Admin",
    summary: "Full system access across every module, setting and administrator account.",
    permissions: ["All content modules", "User management", "Site settings", "Activity logs"],
  },
  {
    key: "administrator",
    label: "Administrator",
    summary: "Manages most website content, committee records and contact enquiries.",
    permissions: ["All content modules", "Contact management", "Activity logs"],
  },
  {
    key: "content-manager",
    label: "Content Manager",
    summary: "Manages and publishes website content, including scheduling and unpublishing.",
    permissions: ["Website content", "Publish & schedule", "Media library"],
  },
  {
    key: "editor",
    label: "Editor",
    summary: "Creates and edits content. Publishing is subject to permission.",
    permissions: ["Create & edit content", "Save drafts", "Upload media"],
  },
];

export function roleLabel(role: RoleKey): string {
  return ROLES.find((definition) => definition.key === role)?.label ?? role;
}
