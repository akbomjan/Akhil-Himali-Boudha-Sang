"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, KeyRound, Laptop, Save, ShieldCheck, Smartphone } from "lucide-react";
import { useAdminStore } from "@/components/admin/admin-store";
import { Button } from "@/components/admin/ui/button";
import { Badge } from "@/components/admin/ui/badges";
import { Card } from "@/components/admin/ui/card";
import {
  CharacterCount,
  Field,
  SelectInput,
  TextArea,
  TextInput,
  Toggle,
} from "@/components/admin/ui/form-controls";
import { ImageUploader } from "@/components/admin/ui/image-uploader";
import { PageHeader } from "@/components/admin/ui/page-header";
import { SerpPreview } from "@/components/admin/ui/serp-preview";
import { cn } from "@/lib/admin/cn";
import { isValidEmail } from "@/lib/admin/format";
import type { UploadedImage } from "@/lib/admin/types";

const TABS = [
  { key: "general", label: "General" },
  { key: "branding", label: "Branding & Contact" },
  { key: "seo", label: "SEO" },
  { key: "security", label: "Security" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

const TIMEZONES = ["Asia/Kathmandu (UTC+05:45)", "Asia/Kolkata (UTC+05:30)", "UTC"];
const LANGUAGES = ["English", "Nepali (नेपाली)"];

const PLANNED_SESSIONS = [
  {
    icon: Laptop,
    device: "Chrome on Linux",
    location: "Kathmandu, Nepal",
    lastActive: "Active now",
    current: true,
  },
  {
    icon: Smartphone,
    device: "Safari on iPhone",
    location: "Kathmandu, Nepal",
    lastActive: "28 Dec 2026, 18:10",
    current: false,
  },
];

export function SettingsForm() {
  const { state, saveSettings, toast } = useAdminStore();
  const { settings } = state;

  const [tab, setTab] = useState<TabKey>("general");
  const [siteName, setSiteName] = useState(settings.siteName);
  const [tagline, setTagline] = useState(settings.tagline);
  const [websiteUrl, setWebsiteUrl] = useState(settings.websiteUrl);
  const [timezone, setTimezone] = useState(settings.timezone);
  const [language, setLanguage] = useState(settings.language);
  const [maintenanceMode, setMaintenanceMode] = useState(settings.maintenanceMode);
  const [logo, setLogo] = useState<UploadedImage[]>(settings.logo ? [settings.logo] : []);
  const [contactEmail, setContactEmail] = useState(settings.contactEmail);
  const [contactPhone, setContactPhone] = useState(settings.contactPhone);
  const [seoTitle, setSeoTitle] = useState(settings.seoTitle);
  const [seoDescription, setSeoDescription] = useState(settings.seoDescription);
  const [errors, setErrors] = useState<{
    siteName?: string;
    websiteUrl?: string;
    contactEmail?: string;
    contactPhone?: string;
  }>({});

  function handleSave() {
    const nextErrors: typeof errors = {};
    if (!siteName.trim()) nextErrors.siteName = "Enter the website name.";
    if (websiteUrl.trim().length > 0 && !/^https?:\/\/\S+\.\S+/.test(websiteUrl.trim())) {
      nextErrors.websiteUrl = "Enter a full web address starting with https://";
    }
    if (!isValidEmail(contactEmail)) nextErrors.contactEmail = "Enter a valid contact email address.";
    if (!contactPhone.trim()) nextErrors.contactPhone = "Enter a contact phone number.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setTab(nextErrors.contactEmail || nextErrors.contactPhone ? "branding" : "general");
      return;
    }

    saveSettings({
      siteName: siteName.trim(),
      tagline: tagline.trim(),
      websiteUrl: websiteUrl.trim(),
      logo: logo[0] ?? null,
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim(),
      seoTitle: seoTitle.trim(),
      seoDescription: seoDescription.trim(),
      timezone,
      language,
      maintenanceMode,
      updatedAt: settings.updatedAt,
    });
  }

  function announceBackendPhase(message: string) {
    toast(message, "info");
  }

  const previewUrl =
    websiteUrl.trim().replace(/^https?:\/\//, "").replace(/\/$/, "") || "himalayanbuddhist.org";

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Administration"
        title="Settings"
        description="Basic website settings, branding, search engine defaults and security preparations for the administration portal."
        actions={
          <Button onClick={handleSave}>
            <Save aria-hidden="true" className="size-4" />
            Save changes
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:items-start">
        <Card className="p-2">
          <nav aria-label="Settings sections">
            <div className="admin-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
              {TABS.map((item) => {
                const active = item.key === tab;
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-current={active ? "true" : undefined}
                    onClick={() => setTab(item.key)}
                    className={cn(
                      "whitespace-nowrap rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors lg:w-full",
                      active
                        ? "bg-admin-purple/10 font-semibold text-admin-purple-strong"
                        : "text-admin-ink hover:bg-admin-subtle",
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        </Card>

        <div className="flex flex-col gap-6">
          {tab === "general" ? (
            <Card>
              <div className="flex flex-col gap-5 px-5 py-5 sm:px-6 sm:py-6">
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-admin-ink">Basic website settings</h2>
                  <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                    Name, default address and general preferences for the public website.
                  </p>
                </div>
                <Field id="settings-site-name" label="Website name" required error={errors.siteName}>
                  <TextInput
                    id="settings-site-name"
                    value={siteName}
                    onChange={(event) => {
                      setSiteName(event.target.value);
                      if (errors.siteName) setErrors((previous) => ({ ...previous, siteName: undefined }));
                    }}
                    maxLength={120}
                  />
                </Field>
                <Field id="settings-tagline" label="Tagline" hint="Shown alongside the website name in search results and sharing cards.">
                  <TextInput
                    id="settings-tagline"
                    value={tagline}
                    onChange={(event) => setTagline(event.target.value)}
                    placeholder="e.g. Compassion Beyond Boundaries"
                    maxLength={100}
                  />
                </Field>
                <Field
                  id="settings-website-url"
                  label="Public website URL"
                  error={errors.websiteUrl}
                  hint="Used to build canonical links and search previews."
                >
                  <TextInput
                    id="settings-website-url"
                    type="url"
                    value={websiteUrl}
                    onChange={(event) => {
                      setWebsiteUrl(event.target.value);
                      if (errors.websiteUrl) setErrors((previous) => ({ ...previous, websiteUrl: undefined }));
                    }}
                    placeholder="https://himalayanbuddhist.org"
                  />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="settings-timezone" label="Default timezone">
                    <SelectInput
                      id="settings-timezone"
                      value={timezone}
                      onChange={(event) => setTimezone(event.target.value)}
                    >
                      {TIMEZONES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </SelectInput>
                  </Field>
                  <Field id="settings-language" label="Default language">
                    <SelectInput
                      id="settings-language"
                      value={language}
                      onChange={(event) => setLanguage(event.target.value)}
                    >
                      {LANGUAGES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </SelectInput>
                  </Field>
                </div>
                <div className="rounded-xl border border-admin-line bg-admin-subtle/60 px-4 py-3.5">
                  <Toggle
                    id="settings-maintenance"
                    checked={maintenanceMode}
                    onChange={setMaintenanceMode}
                    label="Maintenance mode"
                    description="Temporarily show a maintenance notice to public visitors while the website is being updated."
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-admin-line px-5 py-4 sm:px-6">
                <p className="text-[13px] text-admin-muted">
                  Last saved <span className="font-semibold text-admin-ink">{settings.updatedAt}</span>
                </p>
                <Button onClick={handleSave}>
                  <Save aria-hidden="true" className="size-4" />
                  Save changes
                </Button>
              </div>
            </Card>
          ) : null}

          {tab === "branding" ? (
            <Card>
              <div className="flex flex-col gap-5 px-5 py-5 sm:px-6 sm:py-6">
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-admin-ink">Association logo</h2>
                  <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                    Displayed in the public website header, footer and sharing previews. A square PNG with a transparent
                    background works best.
                  </p>
                </div>
                <ImageUploader
                  triggerId="settings-logo"
                  images={logo}
                  onChange={setLogo}
                  previewTone="dark"
                  prompt="Drag and drop the Association logo here"
                />

                <div className="flex flex-col gap-5 border-t border-admin-line pt-5">
                  <div>
                    <h2 className="text-base font-semibold tracking-tight text-admin-ink">Website contact details</h2>
                    <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                      General contact details for visitors and enquiry notifications. The full address and social links
                      live in Contact Information.
                    </p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="settings-contact-email" label="Contact email" required error={errors.contactEmail}>
                      <TextInput
                        id="settings-contact-email"
                        type="email"
                        value={contactEmail}
                        onChange={(event) => {
                          setContactEmail(event.target.value);
                          if (errors.contactEmail) setErrors((previous) => ({ ...previous, contactEmail: undefined }));
                        }}
                        maxLength={120}
                      />
                    </Field>
                    <Field id="settings-contact-phone" label="Contact phone" required error={errors.contactPhone}>
                      <TextInput
                        id="settings-contact-phone"
                        type="tel"
                        value={contactPhone}
                        onChange={(event) => {
                          setContactPhone(event.target.value);
                          if (errors.contactPhone) setErrors((previous) => ({ ...previous, contactPhone: undefined }));
                        }}
                        maxLength={40}
                      />
                    </Field>
                  </div>
                </div>
              </div>
              <div className="flex justify-end border-t border-admin-line px-5 py-4 sm:px-6">
                <Button onClick={handleSave}>
                  <Save aria-hidden="true" className="size-4" />
                  Save changes
                </Button>
              </div>
            </Card>
          ) : null}

          {tab === "seo" ? (
            <Card>
              <div className="flex flex-col gap-5 px-5 py-5 sm:px-6 sm:py-6">
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-admin-ink">Search engine defaults</h2>
                  <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                    The default title and description used by search engines and social sharing cards.
                  </p>
                </div>
                <Field
                  id="settings-seo-title"
                  label="SEO title"
                  labelAside={<CharacterCount value={seoTitle.length} limit={60} />}
                >
                  <TextInput
                    id="settings-seo-title"
                    value={seoTitle}
                    onChange={(event) => setSeoTitle(event.target.value)}
                    placeholder="Title shown in search results"
                    maxLength={90}
                  />
                </Field>
                <Field
                  id="settings-seo-description"
                  label="SEO description"
                  labelAside={<CharacterCount value={seoDescription.length} limit={160} />}
                  hint="Aim for 150–160 characters so the description is not cut off in search results."
                >
                  <TextArea
                    id="settings-seo-description"
                    rows={4}
                    value={seoDescription}
                    onChange={(event) => setSeoDescription(event.target.value)}
                    placeholder="Describe the Association in one or two sentences"
                    maxLength={220}
                  />
                </Field>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-admin-muted">Search preview</p>
                  <div className="mt-2.5">
                    <SerpPreview
                      url={previewUrl}
                      title={seoTitle || siteName}
                      description={seoDescription}
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end border-t border-admin-line px-5 py-4 sm:px-6">
                <Button onClick={handleSave}>
                  <Save aria-hidden="true" className="size-4" />
                  Save changes
                </Button>
              </div>
            </Card>
          ) : null}

          {tab === "security" ? (
            <>
              <Card>
                <div className="flex flex-col gap-5 px-5 py-5 sm:px-6 sm:py-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-semibold tracking-tight text-admin-ink">Sign-in security</h2>
                      <p className="mt-1 max-w-xl text-[13px] leading-5 text-admin-muted">
                        Prepared for the authentication phase. These controls are not active until secure sign-in and
                        server-side authorization are connected.
                      </p>
                    </div>
                    <Badge tone="warning">Backend phase</Badge>
                  </div>

                  <ul className="flex flex-col divide-y divide-admin-line/70 rounded-xl border border-admin-line">
                    <li className="flex flex-wrap items-start justify-between gap-4 px-4 py-4">
                      <div className="flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-admin-purple/10 text-admin-purple">
                          <KeyRound aria-hidden="true" className="size-[18px]" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-admin-ink">Password policy</p>
                          <p className="mt-0.5 max-w-md text-[13px] leading-5 text-admin-muted">
                            Minimum 12 characters with checks against known breached passwords, hashed securely on the
                            server.
                          </p>
                        </div>
                      </div>
                      <Badge tone="neutral">Ready to configure</Badge>
                    </li>
                    <li className="flex flex-wrap items-start justify-between gap-4 px-4 py-4">
                      <div className="flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-admin-purple/10 text-admin-purple">
                          <ShieldCheck aria-hidden="true" className="size-[18px]" />
                        </span>
                        <div>
                          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-admin-ink">
                            Multi-factor authentication
                            <Badge tone="neutral" dot>
                              Not enrolled
                            </Badge>
                          </p>
                          <p className="mt-0.5 max-w-md text-[13px] leading-5 text-admin-muted">
                            Require a time-based one-time code from an authenticator app for every administrator
                            sign-in.
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          announceBackendPhase("Multi-factor authentication will be available once authentication is connected.")
                        }
                      >
                        Set up authenticator
                      </Button>
                    </li>
                    <li className="flex flex-wrap items-start justify-between gap-4 px-4 py-4">
                      <div className="flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-admin-purple/10 text-admin-purple">
                          <ShieldCheck aria-hidden="true" className="size-[18px]" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-admin-ink">Role-based access control</p>
                          <p className="mt-0.5 max-w-md text-[13px] leading-5 text-admin-muted">
                            Four roles are prepared: Super Admin, Administrator, Content Manager and Editor. Permissions
                            will be enforced on the server.
                          </p>
                        </div>
                      </div>
                      <Link
                        href="/admin/users"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-admin-line bg-admin-surface px-3 text-[13px] font-semibold text-admin-ink transition-colors hover:border-admin-purple/40 hover:bg-admin-subtle"
                      >
                        Manage roles
                        <ArrowRight aria-hidden="true" className="size-3.5 text-admin-muted" />
                      </Link>
                    </li>
                    <li className="flex flex-wrap items-start justify-between gap-4 px-4 py-4">
                      <div className="flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-admin-purple/10 text-admin-purple">
                          <KeyRound aria-hidden="true" className="size-[18px]" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-admin-ink">Password reset</p>
                          <p className="mt-0.5 max-w-md text-[13px] leading-5 text-admin-muted">
                            Self-service reset by email with single-use, time-limited tokens.
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          announceBackendPhase("Password reset emails will be sent once authentication and email delivery are connected.")
                        }
                      >
                        Test reset email
                      </Button>
                    </li>
                  </ul>
                </div>
              </Card>

              <Card>
                <div className="flex flex-col gap-4 px-5 py-5 sm:px-6 sm:py-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-semibold tracking-tight text-admin-ink">Session management</h2>
                      <p className="mt-1 max-w-xl text-[13px] leading-5 text-admin-muted">
                        Devices signed in to the portal. Session data below is sample content for the interface.
                      </p>
                    </div>
                    <Badge tone="neutral">Sample sessions</Badge>
                  </div>
                  <ul className="flex flex-col divide-y divide-admin-line/70 rounded-xl border border-admin-line">
                    {PLANNED_SESSIONS.map((session) => {
                      const Icon = session.icon;
                      return (
                        <li key={session.device} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-admin-subtle text-admin-ink">
                              <Icon aria-hidden="true" className="size-[18px]" />
                            </span>
                            <div>
                              <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-admin-ink">
                                {session.device}
                                {session.current ? (
                                  <Badge tone="success" dot>
                                    Current session
                                  </Badge>
                                ) : null}
                              </p>
                              <p className="mt-0.5 text-xs leading-5 text-admin-muted">
                                {session.location} &middot; {session.lastActive}
                              </p>
                            </div>
                          </div>
                          {session.current ? null : (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() =>
                                announceBackendPhase("Session controls will be enabled once authentication is connected.")
                              }
                            >
                              Sign out
                            </Button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  <p className="text-xs leading-5 text-admin-muted">
                    Signing out ends the session on that device immediately. Activity is recorded in the Activity Logs.
                  </p>
                </div>
              </Card>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
