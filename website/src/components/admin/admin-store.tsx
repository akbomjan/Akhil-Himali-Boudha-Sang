"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, CircleAlert, Info, X } from "lucide-react";
import { createDemoState } from "@/lib/admin/demo-data";
import { CONTENT_MODULES } from "@/lib/admin/content-modules";
import { DEMO_USER, roleLabel } from "@/lib/admin/current-user";
import { formatDateLabel, formatDateTimeLabel, formatScheduleLabel } from "@/lib/admin/format";
import type {
  AboutContent,
  AcademyContent,
  ActivityEntry,
  ActivityType,
  AdminState,
  AdminUser,
  CommitteeMember,
  ContactSettings,
  ContentItem,
  ContentModuleKey,
  GalleryImage,
  MessageStatus,
  SiteSettings,
} from "@/lib/admin/types";

export type ToastTone = "success" | "info" | "error";

interface ToastMessage {
  id: number;
  message: string;
  tone: ToastTone;
}

interface AdminStoreValue {
  state: AdminState;
  unreadMessages: number;
  toast: (message: string, tone?: ToastTone) => void;
  makeId: (prefix: string) => string;

  saveContentItem: (item: ContentItem) => void;
  deleteContentItem: (module: ContentModuleKey, id: string) => void;
  addCategory: (module: ContentModuleKey, name: string) => boolean;
  removeCategory: (module: ContentModuleKey, name: string) => void;

  saveMember: (member: CommitteeMember) => void;
  deleteMember: (id: string) => void;
  toggleMemberActive: (id: string) => void;

  addGalleryImages: (images: GalleryImage[]) => void;
  updateGalleryImage: (image: GalleryImage) => void;
  deleteGalleryImage: (id: string) => void;
  moveGalleryImage: (id: string, direction: -1 | 1) => void;
  addGalleryCategory: (name: string) => boolean;
  removeGalleryCategory: (name: string) => void;

  updateMessageStatus: (id: string, status: MessageStatus, options?: { silent?: boolean }) => void;

  saveUser: (user: AdminUser) => void;
  toggleUserActive: (id: string) => void;

  saveAbout: (about: AboutContent) => void;
  saveAcademy: (academy: AcademyContent) => void;
  saveContact: (contact: ContactSettings) => void;
  saveSettings: (settings: SiteSettings) => void;
}

const AdminStoreContext = createContext<AdminStoreValue | null>(null);

export function AdminStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AdminState>(createDemoState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const toastCounter = useRef(0);
  const idCounter = useRef(0);

  const dismissToast = useCallback((id: number) => {
    setToasts((previous) => previous.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback((message: string, tone: ToastTone = "info") => {
    toastCounter.current += 1;
    const id = toastCounter.current;
    setToasts((previous) => [...previous.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((previous) => previous.filter((item) => item.id !== id));
    }, 5000);
  }, []);

  const makeId = useCallback((prefix: string) => {
    idCounter.current += 1;
    return `${prefix}-${idCounter.current}`;
  }, []);

  const makeActivity = useCallback((type: ActivityType, action: string, target: string): ActivityEntry => {
    idCounter.current += 1;
    return {
      id: `act-new-${idCounter.current}`,
      type,
      action,
      target,
      userName: DEMO_USER.name,
      userRole: DEMO_USER.role,
      time: formatDateTimeLabel(new Date()),
    };
  }, []);

  const saveContentItem = useCallback(
    (item: ContentItem) => {
      const definition = CONTENT_MODULES[item.module];
      const exists = state.collections[item.module].some((entry) => entry.id === item.id);
      const saved: ContentItem = { ...item, updatedAt: formatDateLabel(new Date()), updatedBy: DEMO_USER.name };
      const noun = definition.singular.toLowerCase();

      let action = exists ? `Updated ${noun}` : `Created ${noun}`;
      if (saved.status === "published") action = exists ? `Updated and published ${noun}` : `Published ${noun}`;
      if (saved.status === "scheduled") action = `Scheduled ${noun}`;
      if (saved.status === "draft" && exists) action = `Saved draft of ${noun}`;

      const target =
        saved.status === "scheduled" && saved.scheduledFor
          ? `${saved.title} (${formatScheduleLabel(saved.scheduledFor)})`
          : saved.title;

      setState((previous) => {
        const list = previous.collections[item.module];
        const nextList = exists
          ? list.map((entry) => (entry.id === saved.id ? saved : entry))
          : [saved, ...list];
        return {
          ...previous,
          collections: { ...previous.collections, [item.module]: nextList },
          activities: [makeActivity("content", action, target), ...previous.activities],
        };
      });

      if (saved.status === "published") {
        toast(`"${saved.title}" is published.`, "success");
      } else if (saved.status === "scheduled" && saved.scheduledFor) {
        toast(`"${saved.title}" is scheduled for ${formatScheduleLabel(saved.scheduledFor)}.`, "success");
      } else {
        toast(`Draft "${saved.title}" saved.`, "success");
      }
    },
    [makeActivity, state.collections, toast],
  );

  const deleteContentItem = useCallback(
    (module: ContentModuleKey, id: string) => {
      const definition = CONTENT_MODULES[module];
      const target = state.collections[module].find((entry) => entry.id === id);
      setState((previous) => ({
        ...previous,
        collections: {
          ...previous.collections,
          [module]: previous.collections[module].filter((entry) => entry.id !== id),
        },
        activities: [
          makeActivity("deletion", `Deleted ${definition.singular.toLowerCase()}`, target?.title ?? "Unknown item"),
          ...previous.activities,
        ],
      }));
      toast(`${definition.singular} deleted.`, "success");
    },
    [makeActivity, state.collections, toast],
  );

  const addCategory = useCallback(
    (module: ContentModuleKey, rawName: string) => {
      const name = rawName.trim();
      if (!name) return false;
      const existing = state.categories[module];
      if (existing.some((category) => category.toLowerCase() === name.toLowerCase())) {
        toast(`Category "${name}" already exists.`, "info");
        return false;
      }
      setState((previous) => ({
        ...previous,
        categories: { ...previous.categories, [module]: [...previous.categories[module], name] },
      }));
      toast(`Category "${name}" added.`, "success");
      return true;
    },
    [state.categories, toast],
  );

  const removeCategory = useCallback(
    (module: ContentModuleKey, name: string) => {
      const definition = CONTENT_MODULES[module];
      const inUse = state.collections[module].filter((item) => item.category === name).length;
      if (inUse > 0) {
        toast(
          `"${name}" is used by ${inUse} ${inUse === 1 ? definition.singular.toLowerCase() : definition.plural.toLowerCase()}. Reassign them before removing it.`,
          "error",
        );
        return;
      }
      setState((previous) => ({
        ...previous,
        categories: {
          ...previous.categories,
          [module]: previous.categories[module].filter((category) => category !== name),
        },
      }));
      toast(`Category "${name}" removed.`, "success");
    },
    [state.collections, toast],
  );

  const saveMember = useCallback(
    (member: CommitteeMember) => {
      const exists = state.members.some((entry) => entry.id === member.id);
      setState((previous) => {
        const next = exists
          ? previous.members.map((entry) => (entry.id === member.id ? member : entry))
          : [...previous.members, member];
        next.sort((left, right) => left.sortOrder - right.sortOrder);
        return {
          ...previous,
          members: next,
          activities: [
            makeActivity(
              "content",
              exists ? "Updated committee member" : "Added committee member",
              `${member.name} — ${member.designation}`,
            ),
            ...previous.activities,
          ],
        };
      });
      toast(exists ? "Committee member updated." : "Committee member added.", "success");
    },
    [makeActivity, state.members, toast],
  );

  const deleteMember = useCallback(
    (id: string) => {
      const target = state.members.find((entry) => entry.id === id);
      setState((previous) => ({
        ...previous,
        members: previous.members.filter((entry) => entry.id !== id),
        activities: [
          makeActivity("deletion", "Removed committee member", target ? `${target.name} — ${target.designation}` : "Unknown member"),
          ...previous.activities,
        ],
      }));
      toast("Committee member removed.", "success");
    },
    [makeActivity, state.members, toast],
  );

  const toggleMemberActive = useCallback(
    (id: string) => {
      const target = state.members.find((entry) => entry.id === id);
      if (!target) return;
      const nextActive = !target.active;
      setState((previous) => ({
        ...previous,
        members: previous.members.map((entry) => (entry.id === id ? { ...entry, active: nextActive } : entry)),
        activities: [
          makeActivity("content", nextActive ? "Activated committee member" : "Deactivated committee member", target.name),
          ...previous.activities,
        ],
      }));
      toast(nextActive ? `${target.name} is now visible on the website.` : `${target.name} is hidden from the website.`, "success");
    },
    [makeActivity, state.members, toast],
  );

  const addGalleryImages = useCallback(
    (images: GalleryImage[]) => {
      if (images.length === 0) return;
      setState((previous) => {
        const start = previous.gallery.reduce((maximum, image) => Math.max(maximum, image.order), 0);
        const today = formatDateLabel(new Date());
        const prepared = images.map((image, index) => ({
          ...image,
          order: start + index + 1,
          uploadedAt: today,
        }));
        const target =
          prepared.length <= 2
            ? prepared.map((image) => image.title).join(", ")
            : `${prepared[0].title}, ${prepared[1].title} +${prepared.length - 2} more`;
        return {
          ...previous,
          gallery: [...previous.gallery, ...prepared],
          activities: [
            makeActivity(
              "content",
              prepared.length === 1 ? "Uploaded gallery image" : `Uploaded ${prepared.length} gallery images`,
              target,
            ),
            ...previous.activities,
          ],
        };
      });
      toast(images.length === 1 ? "Image added to the gallery." : `${images.length} images added to the gallery.`, "success");
    },
    [makeActivity, toast],
  );

  const updateGalleryImage = useCallback(
    (image: GalleryImage) => {
      setState((previous) => ({
        ...previous,
        gallery: previous.gallery.map((entry) => (entry.id === image.id ? image : entry)),
        activities: [makeActivity("content", "Updated gallery image", image.title), ...previous.activities],
      }));
      toast("Gallery image updated.", "success");
    },
    [makeActivity, toast],
  );

  const deleteGalleryImage = useCallback(
    (id: string) => {
      const target = state.gallery.find((entry) => entry.id === id);
      setState((previous) => {
        const remaining = previous.gallery
          .filter((entry) => entry.id !== id)
          .sort((left, right) => left.order - right.order)
          .map((entry, index) => ({ ...entry, order: index + 1 }));
        return {
          ...previous,
          gallery: remaining,
          activities: [makeActivity("deletion", "Deleted gallery image", target?.title ?? "Unknown image"), ...previous.activities],
        };
      });
      toast("Image deleted from the gallery.", "success");
    },
    [makeActivity, state.gallery, toast],
  );

  const moveGalleryImage = useCallback((id: string, direction: -1 | 1) => {
    setState((previous) => {
      const ordered = [...previous.gallery].sort((left, right) => left.order - right.order);
      const index = ordered.findIndex((entry) => entry.id === id);
      const swapWith = index + direction;
      if (index === -1 || swapWith < 0 || swapWith >= ordered.length) return previous;
      [ordered[index], ordered[swapWith]] = [ordered[swapWith], ordered[index]];
      return { ...previous, gallery: ordered.map((entry, position) => ({ ...entry, order: position + 1 })) };
    });
  }, []);

  const addGalleryCategory = useCallback(
    (rawName: string) => {
      const name = rawName.trim();
      if (!name) return false;
      if (state.galleryCategories.some((category) => category.toLowerCase() === name.toLowerCase())) {
        toast(`Category "${name}" already exists.`, "info");
        return false;
      }
      setState((previous) => ({ ...previous, galleryCategories: [...previous.galleryCategories, name] }));
      toast(`Category "${name}" added.`, "success");
      return true;
    },
    [state.galleryCategories, toast],
  );

  const removeGalleryCategory = useCallback(
    (name: string) => {
      const inUse = state.gallery.filter((image) => image.category === name).length;
      if (inUse > 0) {
        toast(`"${name}" is used by ${inUse} ${inUse === 1 ? "image" : "images"}. Reassign them before removing it.`, "error");
        return;
      }
      setState((previous) => ({
        ...previous,
        galleryCategories: previous.galleryCategories.filter((category) => category !== name),
      }));
      toast(`Category "${name}" removed.`, "success");
    },
    [state.gallery, toast],
  );

  const updateMessageStatus = useCallback(
    (id: string, status: MessageStatus, options?: { silent?: boolean }) => {
      const target = state.messages.find((entry) => entry.id === id);
      if (!target) return;
      setState((previous) => ({
        ...previous,
        messages: previous.messages.map((entry) => (entry.id === id ? { ...entry, status } : entry)),
        activities:
          status === "archived"
            ? [makeActivity("admin", "Archived contact message", target.subject), ...previous.activities]
            : previous.activities,
      }));
      if (options?.silent) return;
      const feedback: Record<MessageStatus, string> = {
        new: "Message marked as unread.",
        read: "Message marked as read.",
        replied: "Message marked as replied.",
        archived: "Message archived.",
      };
      toast(feedback[status], "success");
    },
    [makeActivity, state.messages, toast],
  );

  const saveUser = useCallback(
    (user: AdminUser) => {
      const exists = state.users.some((entry) => entry.id === user.id);
      setState((previous) => ({
        ...previous,
        users: exists
          ? previous.users.map((entry) => (entry.id === user.id ? user : entry))
          : [...previous.users, user],
        activities: [
          makeActivity(
            "admin",
            exists ? "Updated administrator" : "Added administrator",
            `${user.name} — ${roleLabel(user.role)}`,
          ),
          ...previous.activities,
        ],
      }));
      toast(exists ? "Administrator details updated." : `${user.name} was added as ${roleLabel(user.role)}.`, "success");
    },
    [makeActivity, state.users, toast],
  );

  const toggleUserActive = useCallback(
    (id: string) => {
      const target = state.users.find((entry) => entry.id === id);
      if (!target) return;
      if (target.id === DEMO_USER.id && target.active) {
        toast("You cannot deactivate your own account.", "error");
        return;
      }
      const nextActive = !target.active;
      setState((previous) => ({
        ...previous,
        users: previous.users.map((entry) => (entry.id === id ? { ...entry, active: nextActive } : entry)),
        activities: [
          makeActivity(
            "admin",
            nextActive ? "Activated administrator account" : "Deactivated administrator account",
            target.name,
          ),
          ...previous.activities,
        ],
      }));
      toast(nextActive ? `${target.name} can sign in again.` : `${target.name} can no longer sign in.`, "success");
    },
    [makeActivity, state.users, toast],
  );

  const saveAbout = useCallback(
    (about: AboutContent) => {
      setState((previous) => ({
        ...previous,
        about: { ...about, updatedAt: formatDateLabel(new Date()) },
        activities: [makeActivity("content", "Updated page", "About Us"), ...previous.activities],
      }));
      toast("About Us page saved.", "success");
    },
    [makeActivity, toast],
  );

  const saveAcademy = useCallback(
    (academy: AcademyContent) => {
      setState((previous) => ({
        ...previous,
        academy: { ...academy, updatedAt: formatDateLabel(new Date()) },
        activities: [makeActivity("content", "Updated page", "Buddha Academy"), ...previous.activities],
      }));
      toast("Buddha Academy page saved.", "success");
    },
    [makeActivity, toast],
  );

  const saveContact = useCallback(
    (contact: ContactSettings) => {
      setState((previous) => ({
        ...previous,
        contact: { ...contact, updatedAt: formatDateLabel(new Date()) },
        activities: [makeActivity("content", "Updated contact information", "Contact Information"), ...previous.activities],
      }));
      toast("Contact information saved.", "success");
    },
    [makeActivity, toast],
  );

  const saveSettings = useCallback(
    (settings: SiteSettings) => {
      setState((previous) => ({
        ...previous,
        settings: { ...settings, updatedAt: formatDateLabel(new Date()) },
        activities: [makeActivity("admin", "Updated website settings", settings.siteName), ...previous.activities],
      }));
      toast("Website settings saved.", "success");
    },
    [makeActivity, toast],
  );

  const unreadMessages = state.messages.filter((message) => message.status === "new").length;

  const value = useMemo<AdminStoreValue>(
    () => ({
      state,
      unreadMessages,
      toast,
      makeId,
      saveContentItem,
      deleteContentItem,
      addCategory,
      removeCategory,
      saveMember,
      deleteMember,
      toggleMemberActive,
      addGalleryImages,
      updateGalleryImage,
      deleteGalleryImage,
      moveGalleryImage,
      addGalleryCategory,
      removeGalleryCategory,
      updateMessageStatus,
      saveUser,
      toggleUserActive,
      saveAbout,
      saveAcademy,
      saveContact,
      saveSettings,
    }),
    [
      state,
      unreadMessages,
      toast,
      makeId,
      saveContentItem,
      deleteContentItem,
      addCategory,
      removeCategory,
      saveMember,
      deleteMember,
      toggleMemberActive,
      addGalleryImages,
      updateGalleryImage,
      deleteGalleryImage,
      moveGalleryImage,
      addGalleryCategory,
      removeGalleryCategory,
      updateMessageStatus,
      saveUser,
      toggleUserActive,
      saveAbout,
      saveAcademy,
      saveContact,
      saveSettings,
    ],
  );

  return (
    <AdminStoreContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[100] flex flex-col items-end gap-2 sm:inset-x-auto sm:right-6 sm:w-[380px]"
      >
        {toasts.map((item) => (
          <div
            key={item.id}
            role="status"
            className="admin-animate-toast pointer-events-auto flex w-full items-start gap-2.5 rounded-xl border border-admin-line bg-admin-surface px-3.5 py-3 shadow-[0_14px_36px_rgba(41,37,45,0.16)]"
          >
            {item.tone === "success" ? (
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-admin-success" />
            ) : item.tone === "error" ? (
              <CircleAlert aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-admin-danger" />
            ) : (
              <Info aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-admin-purple" />
            )}
            <p className="min-w-0 flex-1 text-sm leading-5 text-admin-ink">{item.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(item.id)}
              aria-label="Dismiss notification"
              className="-mr-1 -mt-0.5 grid size-6 shrink-0 place-items-center rounded-md text-admin-muted transition-colors hover:bg-admin-subtle hover:text-admin-ink"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </AdminStoreContext.Provider>
  );
}

export function useAdminStore(): AdminStoreValue {
  const context = useContext(AdminStoreContext);
  if (!context) {
    throw new Error("useAdminStore must be used inside AdminStoreProvider");
  }
  return context;
}
