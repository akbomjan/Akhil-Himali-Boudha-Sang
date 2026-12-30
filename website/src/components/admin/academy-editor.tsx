"use client";

import { useState } from "react";
import { GraduationCap, Link2, Save } from "lucide-react";
import { useAdminStore } from "@/components/admin/admin-store";
import { Button } from "@/components/admin/ui/button";
import { Badge } from "@/components/admin/ui/badges";
import { Card } from "@/components/admin/ui/card";
import { Field, TextArea, TextInput } from "@/components/admin/ui/form-controls";
import { ImageUploader } from "@/components/admin/ui/image-uploader";
import { PageHeader } from "@/components/admin/ui/page-header";
import { cn } from "@/lib/admin/cn";
import type { UploadedImage } from "@/lib/admin/types";

const TABS = [
  { key: "overview", label: "Overview" },
  { key: "information", label: "School Information" },
  { key: "education", label: "Education Content" },
  { key: "photos", label: "Photographs & Link" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export function AcademyEditor() {
  const { state, saveAcademy } = useAdminStore();
  const { academy } = state;

  const [tab, setTab] = useState<TabKey>("overview");
  const [title, setTitle] = useState(academy.title);
  const [subtitle, setSubtitle] = useState(academy.subtitle);
  const [introductionOne, setIntroductionOne] = useState(academy.introductionOne);
  const [introductionTwo, setIntroductionTwo] = useState(academy.introductionTwo);
  const [established, setEstablished] = useState(academy.established);
  const [location, setLocation] = useState(academy.location);
  const [students, setStudents] = useState(academy.students);
  const [grades, setGrades] = useState(academy.grades);
  const [principal, setPrincipal] = useState(academy.principal);
  const [educationContent, setEducationContent] = useState(academy.educationContent);
  const [websiteUrl, setWebsiteUrl] = useState(academy.websiteUrl);
  const [photos, setPhotos] = useState<UploadedImage[]>(academy.photos);
  const [errors, setErrors] = useState<{ title?: string; websiteUrl?: string }>({});

  function handleSave() {
    const nextErrors: typeof errors = {};
    if (!title.trim()) nextErrors.title = "A page title is required.";
    const trimmedUrl = websiteUrl.trim();
    if (trimmedUrl.length > 0 && !/^https?:\/\/\S+\.\S+/.test(trimmedUrl)) {
      nextErrors.websiteUrl = "Enter a full web address starting with https://";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.title) setTab("overview");
      if (nextErrors.websiteUrl) setTab("photos");
      return;
    }

    saveAcademy({
      title: title.trim(),
      subtitle: subtitle.trim(),
      introductionOne: introductionOne.trim(),
      introductionTwo: introductionTwo.trim(),
      established: established.trim(),
      location: location.trim(),
      students: students.trim(),
      grades: grades.trim(),
      principal: principal.trim(),
      educationContent: educationContent.trim(),
      websiteUrl: trimmedUrl,
      photos,
      updatedAt: academy.updatedAt,
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Website Content"
        title="Buddha Academy"
        description="Manage the school introduction, key school information, photographs, education content and the external school website link."
        actions={
          <>
            <Badge tone="success" dot>
              Published
            </Badge>
            <Button onClick={handleSave}>
              <Save aria-hidden="true" className="size-4" />
              Save changes
            </Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
        <Card className="p-2">
          <nav aria-label="Buddha Academy sections">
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

        <Card>
          <div className="flex flex-col gap-5 px-5 py-5 sm:px-6 sm:py-6">
            {tab === "overview" ? (
              <>
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-admin-purple/10 text-admin-purple">
                    <GraduationCap aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h2 className="text-base font-semibold tracking-tight text-admin-ink">School introduction</h2>
                    <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                      The heading, subtitle and introduction paragraphs shown in the Buddha Academy section.
                    </p>
                  </div>
                </div>
                <Field id="academy-title" label="Page title" required error={errors.title}>
                  <TextInput
                    id="academy-title"
                    value={title}
                    onChange={(event) => {
                      setTitle(event.target.value);
                      if (errors.title) setErrors((previous) => ({ ...previous, title: undefined }));
                    }}
                    placeholder="Buddha Academy"
                    maxLength={80}
                  />
                </Field>
                <Field id="academy-subtitle" label="Subtitle">
                  <TextInput
                    id="academy-subtitle"
                    value={subtitle}
                    onChange={(event) => setSubtitle(event.target.value)}
                    placeholder="Quality education rooted in Buddhist values"
                    maxLength={120}
                  />
                </Field>
                <Field id="academy-introduction-one" label="Introduction — first paragraph">
                  <TextArea
                    id="academy-introduction-one"
                    rows={4}
                    value={introductionOne}
                    onChange={(event) => setIntroductionOne(event.target.value)}
                  />
                </Field>
                <Field id="academy-introduction-two" label="Introduction — second paragraph">
                  <TextArea
                    id="academy-introduction-two"
                    rows={4}
                    value={introductionTwo}
                    onChange={(event) => setIntroductionTwo(event.target.value)}
                  />
                </Field>
              </>
            ) : null}

            {tab === "information" ? (
              <>
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-admin-ink">School information</h2>
                  <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                    Key facts about the school, shown as a summary for visitors.
                  </p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="academy-established" label="Established">
                    <TextInput
                      id="academy-established"
                      value={established}
                      onChange={(event) => setEstablished(event.target.value)}
                      placeholder="e.g. 2015 (2072 BS)"
                    />
                  </Field>
                  <Field id="academy-location" label="Location">
                    <TextInput
                      id="academy-location"
                      value={location}
                      onChange={(event) => setLocation(event.target.value)}
                      placeholder="e.g. Boudha, Kathmandu"
                    />
                  </Field>
                  <Field id="academy-students" label="Number of students">
                    <TextInput
                      id="academy-students"
                      value={students}
                      onChange={(event) => setStudents(event.target.value)}
                      placeholder="e.g. 148"
                    />
                  </Field>
                  <Field id="academy-grades" label="Grades offered">
                    <TextInput
                      id="academy-grades"
                      value={grades}
                      onChange={(event) => setGrades(event.target.value)}
                      placeholder="e.g. Nursery – Grade 8"
                    />
                  </Field>
                  <Field id="academy-principal" label="Principal / head teacher" className="sm:col-span-2">
                    <TextInput
                      id="academy-principal"
                      value={principal}
                      onChange={(event) => setPrincipal(event.target.value)}
                      placeholder="e.g. Ven. Karma Sonam Lama"
                    />
                  </Field>
                </div>
              </>
            ) : null}

            {tab === "education" ? (
              <>
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-admin-ink">Education content</h2>
                  <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                    Describe the curriculum, teaching approach and student support provided by the academy. Separate
                    paragraphs with a blank line.
                  </p>
                </div>
                <Field id="academy-education" label="Education-related content">
                  <TextArea
                    id="academy-education"
                    rows={10}
                    value={educationContent}
                    onChange={(event) => setEducationContent(event.target.value)}
                  />
                </Field>
              </>
            ) : null}

            {tab === "photos" ? (
              <>
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-admin-ink">Photographs</h2>
                  <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                    Upload or replace photographs of the school, students and classrooms.
                  </p>
                </div>
                <ImageUploader
                  images={photos}
                  onChange={setPhotos}
                  multiple
                  maxFiles={8}
                  prompt="Drag and drop school photographs here"
                />

                <div className="border-t border-admin-line pt-5">
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-admin-orange/15 text-admin-orange-deep">
                      <Link2 aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <h2 className="text-base font-semibold tracking-tight text-admin-ink">External school website</h2>
                      <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                        The school&rsquo;s own website. The public page will link to it in a new tab.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Field id="academy-website" label="School website link" optional error={errors.websiteUrl}>
                      <TextInput
                        id="academy-website"
                        type="url"
                        value={websiteUrl}
                        onChange={(event) => {
                          setWebsiteUrl(event.target.value);
                          if (errors.websiteUrl) setErrors((previous) => ({ ...previous, websiteUrl: undefined }));
                        }}
                        placeholder="https://buddhaacademy.himalayanbuddhist.org"
                      />
                    </Field>
                  </div>
                </div>
              </>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-admin-line px-5 py-4 sm:px-6">
            <p className="text-[13px] text-admin-muted">
              Last saved <span className="font-semibold text-admin-ink">{academy.updatedAt}</span>
            </p>
            <Button onClick={handleSave}>
              <Save aria-hidden="true" className="size-4" />
              Save changes
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
