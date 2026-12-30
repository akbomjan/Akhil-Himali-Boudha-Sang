"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ExternalLink,
  Info,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { useAdminStore } from "@/components/admin/admin-store";
import { cn } from "@/lib/admin/cn";
import { DEMO_USER } from "@/lib/admin/current-user";
import { initialsFromName } from "@/lib/admin/format";
import { ADMIN_NAV, findNavItem } from "@/lib/admin/navigation";

function SidebarContent({
  collapsed,
  onNavigate,
  onToggleCollapse,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
  onToggleCollapse?: () => void;
}) {
  const pathname = usePathname();
  const { unreadMessages } = useAdminStore();
  const activeItem = findNavItem(pathname);
  const initials = initialsFromName(DEMO_USER.name);

  return (
    <div className="admin-sidebar admin-on-dark admin-scrollbar flex h-full w-full flex-col overflow-y-auto bg-admin-plum text-admin-surface/70">
      <div className={cn("flex items-center gap-3 px-5 pb-4 pt-5", collapsed && "justify-center px-0")}>
        <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-admin-plum-soft p-1.5 ring-1 ring-admin-surface/15">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/dharma-wheel-logo.png" alt="" className="h-full w-full object-contain" />
        </span>
        {!collapsed ? (
          <span className="min-w-0 leading-none">
            <span className="block text-[15px] font-bold tracking-[0.1em] text-admin-surface">ANHBA</span>
            <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-admin-gold">
              Administration Portal
            </span>
          </span>
        ) : null}
      </div>

      <nav aria-label="Administration" className="flex flex-1 flex-col gap-4 px-3 pb-2">
        {ADMIN_NAV.map((group) => (
          <div key={group.label} className="flex flex-col gap-1">
            {collapsed ? (
              <span aria-hidden="true" className="mx-auto mb-1.5 h-px w-8 bg-admin-surface/15" />
            ) : (
              <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-admin-surface/45">
                {group.label}
              </p>
            )}
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const active = activeItem?.href === item.href;
                const Icon = item.icon;
                const showBadge = item.badge === "unread-messages" && unreadMessages > 0;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "group relative flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                        active
                          ? "bg-admin-plum-soft text-admin-surface"
                          : "text-admin-surface/70 hover:bg-admin-surface/10 hover:text-admin-surface",
                        collapsed && "justify-center px-0",
                      )}
                    >
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-admin-gold"
                        />
                      ) : null}
                      <Icon
                        aria-hidden="true"
                        className={cn(
                          "size-[18px] shrink-0 transition-colors",
                          active ? "text-admin-gold" : "text-admin-surface/55 group-hover:text-admin-surface",
                        )}
                      />
                      {!collapsed ? <span className="truncate">{item.label}</span> : null}
                      {!collapsed && showBadge ? (
                        <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-admin-gold px-1.5 text-[11px] font-bold tabular-nums text-admin-plum">
                          {unreadMessages}
                        </span>
                      ) : null}
                      {collapsed && showBadge ? (
                        <span aria-hidden="true" className="absolute right-2.5 top-2.5 size-2 rounded-full bg-admin-gold" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="sticky bottom-0 z-10 mt-auto flex flex-col gap-1.5 border-t border-admin-surface/10 bg-admin-plum px-3 py-3">
        {!collapsed ? (
          <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-admin-gold text-xs font-bold text-admin-plum"
            >
              {initials}
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[13px] font-semibold text-admin-surface">{DEMO_USER.name}</span>
              <span className="mt-1 block truncate text-xs text-admin-surface/55">{DEMO_USER.role} &middot; Demo</span>
            </span>
            <Link
              href="/admin/login"
              aria-label="Sign out"
              title="Sign out"
              className="grid size-8 shrink-0 place-items-center rounded-lg text-admin-surface/60 transition-colors hover:bg-admin-surface/10 hover:text-admin-surface"
            >
              <LogOut aria-hidden="true" className="size-4" />
            </Link>
          </div>
        ) : (
          <Link
            href="/admin/login"
            aria-label="Sign out"
            title="Sign out"
            className="mx-auto grid size-9 place-items-center rounded-full bg-admin-gold text-xs font-bold text-admin-plum"
          >
            {initials}
          </Link>
        )}
        {onToggleCollapse ? (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={cn(
              "flex h-9 items-center gap-2.5 rounded-lg px-3 text-[13px] font-medium text-admin-surface/65 transition-colors hover:bg-admin-surface/10 hover:text-admin-surface",
              collapsed && "justify-center px-0",
            )}
          >
            {collapsed ? (
              <PanelLeftOpen aria-hidden="true" className="size-4" />
            ) : (
              <>
                <PanelLeftClose aria-hidden="true" className="size-4" />
                <span>Collapse sidebar</span>
              </>
            )}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const current = findNavItem(pathname);
  const initials = initialsFromName(DEMO_USER.name);

  useEffect(() => {
    if (!mobileOpen) return;
    const drawer = drawerRef.current;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    drawer?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawer) return;
      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const focusOutside = !drawer.contains(active);
      if (event.shiftKey && (active === first || focusOutside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || focusOutside)) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  return (
    <div className="flex min-h-screen w-full flex-1 bg-admin-bg">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-admin-purple focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-admin-surface"
      >
        Skip to main content
      </a>

      <aside
        className={cn(
          "hidden shrink-0 transition-[width] duration-200 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col",
          collapsed ? "w-[84px]" : "w-[272px]",
        )}
      >
        <SidebarContent collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} />
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="admin-animate-fade absolute inset-0 bg-[#1c1128]/60 backdrop-blur-[2px]"
          />
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Administration navigation"
            className="admin-animate-drawer absolute inset-y-0 left-0 flex w-[286px] max-w-[85vw] flex-col bg-admin-plum shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation"
              className="absolute right-3 top-5 z-10 grid size-9 place-items-center rounded-lg text-admin-surface/70 transition-colors hover:bg-admin-surface/10 hover:text-admin-surface"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
            <SidebarContent collapsed={false} onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-admin-line bg-admin-surface/95 backdrop-blur">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
                className="grid size-10 shrink-0 place-items-center rounded-lg border border-admin-line text-admin-ink transition-colors hover:bg-admin-subtle lg:hidden"
              >
                <Menu aria-hidden="true" className="size-5" />
              </button>
              <div className="min-w-0">
                <p className="hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-admin-muted sm:block">
                  Administration
                </p>
                <p className="truncate text-[15px] font-semibold text-admin-ink sm:mt-0.5">{current?.label ?? "Dashboard"}</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <span className="hidden items-center gap-1.5 rounded-full bg-admin-gold/20 px-2.5 py-1 text-xs font-semibold text-admin-gold-deep md:inline-flex">
                <Info aria-hidden="true" className="size-3.5" />
                Demo data
              </span>
              <Link
                href="/"
                target="_blank"
                rel="noreferrer"
                className="hidden h-9 items-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold text-admin-ink transition-colors hover:bg-admin-subtle sm:inline-flex"
              >
                Public website
                <ExternalLink aria-hidden="true" className="size-3.5 text-admin-muted" />
              </Link>
              <Link
                href="/"
                target="_blank"
                rel="noreferrer"
                aria-label="Open the public website in a new tab"
                className="grid size-9 place-items-center rounded-lg text-admin-ink transition-colors hover:bg-admin-subtle sm:hidden"
              >
                <ExternalLink aria-hidden="true" className="size-4" />
              </Link>
              <span aria-hidden="true" className="mx-0.5 hidden h-6 w-px bg-admin-line sm:block" />
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-admin-purple text-xs font-bold text-admin-surface"
              >
                {initials}
              </span>
              <span className="hidden leading-tight xl:block">
                <span className="block text-[13px] font-semibold text-admin-ink">{DEMO_USER.name}</span>
                <span className="block text-xs text-admin-muted">{DEMO_USER.role}</span>
              </span>
              <Link
                href="/admin/login"
                aria-label="Sign out"
                title="Sign out"
                className="grid size-9 place-items-center rounded-lg text-admin-muted transition-colors hover:bg-admin-subtle hover:text-admin-ink"
              >
                <LogOut aria-hidden="true" className="size-[18px]" />
              </Link>
            </div>
          </div>
        </header>

        <div className="border-b border-admin-gold/25 bg-admin-gold/10">
          <div className="flex items-start gap-2.5 px-4 py-2.5 text-[13px] leading-5 text-admin-ink sm:items-center sm:px-6 lg:px-8">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-admin-gold-deep sm:mt-0" />
            <p>
              <span className="font-semibold">Demonstration data.</span> This administration portal is a UI preview only
              &mdash; the sample content shown is not stored in a database and sign-in is not connected yet.
            </p>
          </div>
        </div>

        <main id="admin-main" className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>

        <footer className="border-t border-admin-line px-4 py-4 text-xs text-admin-muted sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
            <p>&copy; 2026 All Nepal Himalayan Buddhist Association &middot; Administration Portal</p>
            <p>Step 1 &middot; Interface preview &middot; admin.himalayanbuddhist.org</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
