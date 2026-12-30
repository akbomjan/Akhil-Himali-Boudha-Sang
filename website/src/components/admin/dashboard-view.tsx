"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  ExternalLink,
  FilePlus2,
  FileText,
  HandHeart,
  ImagePlus,
  Images,
  LogIn,
  Mail,
  Newspaper,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useAdminStore } from "@/components/admin/admin-store";
import { buttonStyles } from "@/components/admin/ui/button";
import { Card, CardHeader } from "@/components/admin/ui/card";
import { ContentStatusBadge, MessageStatusBadge } from "@/components/admin/ui/badges";
import { EmptyState } from "@/components/admin/ui/empty-state";
import { PageHeader } from "@/components/admin/ui/page-header";
import { cn } from "@/lib/admin/cn";
import { CONTENT_MODULES } from "@/lib/admin/content-modules";
import { DEMO_USER } from "@/lib/admin/current-user";
import { initialsFromName } from "@/lib/admin/format";
import type { ActivityType, ContentItem, ContentModuleKey } from "@/lib/admin/types";

const MONTH_INDEX: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

function dateValue(label: string): number {
  const match = /^(\d{1,2}) ([A-Za-z]{3}) (\d{4})/.exec(label);
  if (!match) return 0;
  return new Date(Number(match[3]), MONTH_INDEX[match[2]] ?? 0, Number(match[1])).getTime();
}

const MODULE_HREFS: Record<ContentModuleKey, string> = {
  work: "/admin/our-work",
  heritage: "/admin/buddhist-heritage",
  impact: "/admin/impact",
  news: "/admin/news",
};

const QUICK_ACTIONS: Array<{ label: string; href: string; icon: LucideIcon }> = [
  { label: "Write a news article", href: "/admin/news", icon: FilePlus2 },
  { label: "Add committee member", href: "/admin/committee", icon: UserPlus },
  { label: "Upload gallery images", href: "/admin/gallery", icon: ImagePlus },
  { label: "Edit About Us page", href: "/admin/about-us", icon: Building2 },
];

const ACTIVITY_STYLES: Record<ActivityType, { icon: LucideIcon; className: string }> = {
  auth: { icon: LogIn, className: "bg-admin-purple/10 text-admin-purple" },
  content: { icon: FileText, className: "bg-admin-success-bg text-admin-success" },
  deletion: { icon: Trash2, className: "bg-admin-danger-soft text-admin-danger" },
  admin: { icon: ShieldCheck, className: "bg-admin-gold/20 text-admin-gold-deep" },
};

const PUBLISHED_PAGES = 6;

function StatCard({
  label,
  value,
  meta,
  icon: Icon,
  href,
  accent = false,
}: {
  label: string;
  value: number | string;
  meta: string;
  icon: LucideIcon;
  href?: string;
  accent?: boolean;
}) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[13px] font-medium leading-5 text-admin-muted">{label}</p>
        <span
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-lg",
            accent ? "bg-admin-orange/15 text-admin-orange-deep" : "bg-admin-purple/10 text-admin-purple",
          )}
        >
          <Icon aria-hidden="true" className="size-[18px]" />
        </span>
      </div>
      <div>
        <p className="text-[30px] font-semibold leading-none tracking-tight text-admin-ink tabular-nums">{value}</p>
        <p className="mt-2 text-xs leading-5 text-admin-muted">{meta}</p>
      </div>
    </>
  );

  const className =
    "flex flex-col justify-between gap-4 rounded-xl border border-admin-line bg-admin-surface p-4 text-left shadow-[0_1px_2px_rgba(41,37,45,0.04)] sm:p-5";

  if (!href) return <div className={className}>{body}</div>;

  return (
    <Link
      href={href}
      className={cn(
        className,
        "group transition-all hover:-translate-y-0.5 hover:border-admin-purple/35 hover:shadow-[0_10px_24px_rgba(41,37,45,0.08)]",
      )}
    >
      {body}
    </Link>
  );
}

function SectionLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-[13px] font-semibold text-admin-purple transition-colors hover:text-admin-purple-strong hover:underline"
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-3.5" />
    </Link>
  );
}

export function DashboardView() {
  const { state, unreadMessages } = useAdminStore();
  const { members, collections, gallery, galleryCategories, messages, activities } = state;

  const executiveCount = members.filter((member) => member.group === "executive").length;
  const generalCount = members.filter((member) => member.group === "general").length;

  const allContent: ContentItem[] = Object.values(collections).flat();
  const publishedContent = allContent.filter((item) => item.status === "published").length;
  const draftContent = allContent.filter((item) => item.status === "draft").length;
  const scheduledContent = allContent.filter((item) => item.status === "scheduled").length;

  const work = collections.work;
  const news = collections.news;
  const workPublished = work.filter((item) => item.status === "published").length;
  const workDraft = work.length - workPublished;
  const newsPublished = news.filter((item) => item.status === "published").length;
  const newsScheduled = news.filter((item) => item.status === "scheduled").length;
  const newsDraft = news.length - newsPublished - newsScheduled;
  const newsBreakdown = [
    `${newsPublished} published`,
    ...(newsScheduled > 0 ? [`${newsScheduled} scheduled`] : []),
    ...(newsDraft > 0 ? [`${newsDraft} draft`] : []),
  ].join(" · ");

  const recentEnquiries = messages
    .filter((message) => message.status !== "archived")
    .sort((left, right) => dateValue(right.receivedAt) - dateValue(left.receivedAt))
    .slice(0, 5);

  const recentlyUpdated = allContent
    .slice()
    .sort((left, right) => dateValue(right.updatedAt) - dateValue(left.updatedAt))
    .slice(0, 6);

  const recentActivities = activities.slice(0, 6);
  const totalContent = allContent.length || 1;

  const publicationSegments = [
    { label: "Published", count: publishedContent, bar: "bg-admin-success", dot: "bg-admin-success" },
    { label: "Scheduled", count: scheduledContent, bar: "bg-admin-gold", dot: "bg-admin-gold" },
    { label: "Draft", count: draftContent, bar: "bg-[#a9a4b3]", dot: "bg-[#a9a4b3]" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Dashboard"
        title={`Welcome back, ${DEMO_USER.name.split(" ")[0]}`}
        description="An overview of the Association's website content, enquiries and recent administrative activity. All figures below are demonstration data."
        actions={
          <Link href="/" target="_blank" rel="noreferrer" className={buttonStyles({ variant: "secondary", size: "md" })}>
            View public website
            <ExternalLink aria-hidden="true" className="size-4 text-admin-muted" />
          </Link>
        }
      />

      <nav aria-label="Dashboard sections" className="flex flex-wrap gap-2">
        {[
          { label: "Overview", href: "#overview" },
          { label: "Website statistics", href: "#website-statistics" },
          { label: "Recent activities", href: "#recent-activity" },
        ].map((section) => (
          <a
            key={section.href}
            href={section.href}
            className="rounded-full border border-admin-line bg-admin-surface px-3.5 py-1.5 text-[13px] font-medium text-admin-ink transition-colors hover:border-admin-purple/40 hover:text-admin-purple"
          >
            {section.label}
          </a>
        ))}
      </nav>

      <section id="overview" aria-label="Summary" className="scroll-mt-24">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          <StatCard
            label="Total Committee Members"
            value={members.length}
            meta={`${executiveCount} executive · ${generalCount} general`}
            icon={Users}
            href="/admin/committee"
          />
          <StatCard
            label="Published Pages"
            value={PUBLISHED_PAGES}
            meta="Live on the public website"
            icon={FileText}
          />
          <StatCard
            label="Our Work / Programmes"
            value={work.length}
            meta={`${workPublished} published · ${workDraft} draft`}
            icon={HandHeart}
            href="/admin/our-work"
          />
          <StatCard
            label="News & Activities"
            value={news.length}
            meta={newsBreakdown}
            icon={Newspaper}
            href="/admin/news"
          />
          <StatCard
            label="Gallery Images"
            value={gallery.length}
            meta={`${galleryCategories.length} gallery categories`}
            icon={Images}
            href="/admin/gallery"
          />
          <StatCard
            label="New Contact Messages"
            value={unreadMessages}
            meta={`${messages.length} messages in total`}
            icon={Mail}
            href="/admin/messages"
            accent
          />
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="min-w-0 xl:col-span-2">
          <CardHeader
            title="Recent contact enquiries"
            description="The latest messages received through the public website contact form."
            action={<SectionLink href="/admin/messages">View all messages</SectionLink>}
            className="pb-4"
          />
          {recentEnquiries.length === 0 ? (
            <EmptyState icon={Mail} title="No enquiries yet" description="New messages from the website contact form will appear here." compact />
          ) : (
            <div className="admin-scrollbar overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-admin-subtle text-[11px] uppercase tracking-[0.08em] text-admin-muted">
                  <tr>
                    <th scope="col" className="px-5 py-2.5 font-semibold sm:px-6">Sender</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Subject</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Received</th>
                    <th scope="col" className="px-5 py-2.5 font-semibold sm:px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-admin-line/70">
                  {recentEnquiries.map((message) => (
                    <tr key={message.id} className="transition-colors hover:bg-admin-subtle/50">
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="grid size-8 shrink-0 place-items-center rounded-full bg-admin-plum/10 text-[11px] font-bold text-admin-plum"
                          >
                            {initialsFromName(message.name)}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-[13px] font-semibold text-admin-ink">{message.name}</span>
                            <span className="block truncate text-xs text-admin-muted">{message.email}</span>
                          </span>
                        </div>
                      </td>
                      <td className="max-w-[220px] px-4 py-3.5">
                        <span className="block truncate text-[13px] text-admin-ink">{message.subject}</span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[13px] text-admin-muted">{message.receivedAt}</td>
                      <td className="px-5 py-3.5 sm:px-6">
                        <MessageStatusBadge status={message.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <div className="flex min-w-0 flex-col gap-6">
          <Card>
            <CardHeader title="Quick actions" description="Jump straight to common tasks." />
            <div className="grid grid-cols-1 gap-2 px-5 pb-5 sm:grid-cols-2 sm:px-6">
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.href + action.label}
                    href={action.href}
                    className="flex items-center gap-2.5 rounded-lg border border-admin-line px-3 py-2.5 text-[13px] font-semibold text-admin-ink transition-colors hover:border-admin-purple/40 hover:bg-admin-subtle"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-admin-purple/10 text-admin-purple">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="min-w-0 leading-snug">{action.label}</span>
                  </Link>
                );
              })}
            </div>
          </Card>

          <Card id="website-statistics" className="scroll-mt-24">
            <CardHeader
              title="Content publication status"
              description="Across programmes, heritage, impact and news."
            />
            <div className="flex flex-col gap-4 px-5 pb-5 sm:px-6">
              <div
                role="img"
                aria-label={`${publishedContent} published, ${scheduledContent} scheduled, ${draftContent} draft items`}
                className="flex h-2.5 overflow-hidden rounded-full bg-admin-line/70"
              >
                {publicationSegments.map((segment) =>
                  segment.count > 0 ? (
                    <div
                      key={segment.label}
                      className={segment.bar}
                      style={{ width: `${(segment.count / totalContent) * 100}%` }}
                    />
                  ) : null,
                )}
              </div>
              <ul className="flex flex-col gap-2.5">
                {publicationSegments.map((segment) => (
                  <li key={segment.label} className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="flex items-center gap-2 text-admin-ink">
                      <span aria-hidden="true" className={cn("size-2 rounded-full", segment.dot)} />
                      {segment.label}
                    </span>
                    <span className="font-semibold tabular-nums text-admin-ink">{segment.count}</span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-admin-line pt-3 text-xs leading-5 text-admin-muted">
                {publishedContent} of {allContent.length} content items are live. Scheduled articles publish automatically
                once the backend is connected.
              </p>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="min-w-0 xl:col-span-2">
          <CardHeader
            title="Recently updated website content"
            description="The latest edits across every content module."
          />
          {recentlyUpdated.length === 0 ? (
            <EmptyState icon={FileText} title="Nothing published yet" description="Content you create will be listed here." compact />
          ) : (
            <ul className="divide-y divide-admin-line/70 border-t border-admin-line/70">
              {recentlyUpdated.map((item) => {
                const definition = CONTENT_MODULES[item.module];
                return (
                  <li key={item.id}>
                    <Link
                      href={MODULE_HREFS[item.module]}
                      className="flex items-start gap-3.5 px-5 py-3.5 transition-colors hover:bg-admin-subtle/50 sm:px-6"
                    >
                      <span className="size-11 shrink-0 overflow-hidden rounded-lg border border-admin-line bg-admin-subtle">
                        {item.featuredImage ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.featuredImage.src}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="grid h-full w-full place-items-center text-admin-muted">
                            <FileText aria-hidden="true" className="size-4" />
                          </span>
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="truncate text-sm font-semibold text-admin-ink">{item.title}</span>
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-admin-muted">
                          {definition.label} &middot; Updated by {item.updatedBy} &middot; {item.updatedAt}
                        </span>
                      </span>
                      <span className="hidden shrink-0 sm:block">
                        <ContentStatusBadge status={item.status} />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card id="recent-activity" className="min-w-0 scroll-mt-24">
          <CardHeader
            title="Recent administrative activities"
            description="A trail of actions taken in the portal."
            action={<SectionLink href="/admin/activity-logs">View logs</SectionLink>}
          />
          {recentActivities.length === 0 ? (
            <EmptyState icon={ShieldCheck} title="No activity yet" description="Actions taken in the portal will be recorded here." compact />
          ) : (
            <ul className="divide-y divide-admin-line/70 border-t border-admin-line/70">
              {recentActivities.map((entry) => {
                const config = ACTIVITY_STYLES[entry.type];
                const Icon = config.icon;
                return (
                  <li key={entry.id} className="flex items-start gap-3 px-5 py-3 sm:px-6">
                    <span className={cn("mt-0.5 grid size-8 shrink-0 place-items-center rounded-full", config.className)}>
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold leading-5 text-admin-ink">{entry.action}</p>
                      <p className="truncate text-[13px] leading-5 text-admin-muted">{entry.target}</p>
                      <p className="mt-0.5 text-xs leading-5 text-admin-muted">
                        {entry.userName} &middot; {entry.time}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
