"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, ExternalLink, Plus, Save, Trash2 } from "lucide-react";
import { useAdminStore } from "@/components/admin/admin-store";
import { Button, IconButton, buttonStyles } from "@/components/admin/ui/button";
import { Badge } from "@/components/admin/ui/badges";
import { Card } from "@/components/admin/ui/card";
import { Field, TextArea, TextInput } from "@/components/admin/ui/form-controls";
import { PageHeader } from "@/components/admin/ui/page-header";
import { cn } from "@/lib/admin/cn";

const TABS = [
  { key: "introduction", label: "Introduction" },
  { key: "history", label: "History" },
  { key: "values", label: "Vision & Mission" },
  { key: "principles", label: "Guiding Principles" },
  { key: "objectives", label: "Core Objectives" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

interface ObjectiveDraft {
  id: string;
  text: string;
}

export function AboutEditor() {
  const { state, saveAbout } = useAdminStore();
  const { about } = state;

  const [tab, setTab] = useState<TabKey>("introduction");
  const [title, setTitle] = useState(about.title);
  const [introduction, setIntroduction] = useState(about.introduction);
  const [history, setHistory] = useState(about.history);
  const [vision, setVision] = useState(about.vision);
  const [mission, setMission] = useState(about.mission);
  const [guidingPrinciples, setGuidingPrinciples] = useState(about.guidingPrinciples);
  const [objectives, setObjectives] = useState<ObjectiveDraft[]>(() =>
    about.objectives.map((text, index) => ({ id: `objective-${index}`, text })),
  );
  const objectiveCounter = useRef(about.objectives.length);
  const [titleError, setTitleError] = useState<string | null>(null);

  function addObjective() {
    objectiveCounter.current += 1;
    setObjectives((previous) => [...previous, { id: `objective-${objectiveCounter.current}`, text: "" }]);
  }

  function updateObjective(id: string, text: string) {
    setObjectives((previous) => previous.map((objective) => (objective.id === id ? { ...objective, text } : objective)));
  }

  function removeObjective(id: string) {
    setObjectives((previous) => previous.filter((objective) => objective.id !== id));
  }

  function moveObjective(index: number, direction: -1 | 1) {
    setObjectives((previous) => {
      const next = [...previous];
      const target = index + direction;
      if (target < 0 || target >= next.length) return previous;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function handleSave() {
    if (!title.trim()) {
      setTitleError("A page title is required.");
      setTab("introduction");
      return;
    }
    setTitleError(null);
    saveAbout({
      title: title.trim(),
      introduction: introduction.trim(),
      history: history.trim(),
      vision: vision.trim(),
      mission: mission.trim(),
      guidingPrinciples: guidingPrinciples.trim(),
      objectives: objectives.map((objective) => objective.text.trim()).filter(Boolean),
      updatedAt: about.updatedAt,
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Website Content"
        title="About Us"
        description="Edit the introduction, history, vision, mission, guiding principles and core objectives shown on the public About Us page."
        actions={
          <>
            <Badge tone="success" dot>
              Published
            </Badge>
            <Link href="/about" target="_blank" rel="noreferrer" className={buttonStyles({ variant: "secondary" })}>
              View on website
              <ExternalLink aria-hidden="true" className="size-4 text-admin-muted" />
            </Link>
            <Button onClick={handleSave}>
              <Save aria-hidden="true" className="size-4" />
              Save changes
            </Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
        <Card className="p-2">
          <nav aria-label="About Us sections">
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
            {tab === "introduction" ? (
              <>
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-admin-ink">Introduction</h2>
                  <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                    The page heading and opening statement shown at the top of the public About Us page.
                  </p>
                </div>
                <Field id="about-title" label="Page title" required error={titleError}>
                  <TextInput
                    id="about-title"
                    value={title}
                    onChange={(event) => {
                      setTitle(event.target.value);
                      if (titleError) setTitleError(null);
                    }}
                    placeholder="About Us"
                    maxLength={80}
                  />
                </Field>
                <Field
                  id="about-introduction"
                  label="Introduction"
                  hint="Two to three sentences work best. This text appears immediately below the page heading."
                >
                  <TextArea
                    id="about-introduction"
                    rows={5}
                    value={introduction}
                    onChange={(event) => setIntroduction(event.target.value)}
                  />
                </Field>
              </>
            ) : null}

            {tab === "history" ? (
              <>
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-admin-ink">History</h2>
                  <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                    Share how the Association began and the milestones that shaped it. Verified records only.
                  </p>
                </div>
                <Field id="about-history" label="History of the Association">
                  <TextArea
                    id="about-history"
                    rows={8}
                    value={history}
                    onChange={(event) => setHistory(event.target.value)}
                  />
                </Field>
              </>
            ) : null}

            {tab === "values" ? (
              <>
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-admin-ink">Vision &amp; Mission</h2>
                  <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                    The Association&rsquo;s long-term vision and the mission that guides its day-to-day work.
                  </p>
                </div>
                <Field id="about-vision" label="Vision">
                  <TextArea
                    id="about-vision"
                    rows={4}
                    value={vision}
                    onChange={(event) => setVision(event.target.value)}
                  />
                </Field>
                <Field id="about-mission" label="Mission">
                  <TextArea
                    id="about-mission"
                    rows={4}
                    value={mission}
                    onChange={(event) => setMission(event.target.value)}
                  />
                </Field>
              </>
            ) : null}

            {tab === "principles" ? (
              <>
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-admin-ink">Guiding Principles</h2>
                  <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                    The values and principles that guide the Association&rsquo;s humanitarian and cultural work.
                  </p>
                </div>
                <Field id="about-principles" label="Guiding principles">
                  <TextArea
                    id="about-principles"
                    rows={6}
                    value={guidingPrinciples}
                    onChange={(event) => setGuidingPrinciples(event.target.value)}
                  />
                </Field>
              </>
            ) : null}

            {tab === "objectives" ? (
              <>
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-admin-ink">Core Objectives</h2>
                  <p className="mt-1 text-[13px] leading-5 text-admin-muted">
                    Objectives are shown as a numbered list on the public page. Drag order is set with the arrows.
                  </p>
                </div>
                {objectives.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-admin-line px-4 py-6 text-center text-[13px] text-admin-muted">
                    No core objectives yet. Add the first objective below.
                  </p>
                ) : (
                  <ol className="flex flex-col gap-2.5">
                    {objectives.map((objective, index) => (
                      <li key={objective.id} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="grid size-8 shrink-0 place-items-center rounded-lg bg-admin-purple/10 text-[13px] font-bold tabular-nums text-admin-purple-strong"
                        >
                          {index + 1}
                        </span>
                        <TextInput
                          aria-label={`Core objective ${index + 1}`}
                          value={objective.text}
                          onChange={(event) => updateObjective(objective.id, event.target.value)}
                          placeholder="Describe the objective..."
                          maxLength={200}
                        />
                        <div className="flex shrink-0 items-center gap-0.5">
                          <IconButton
                            label={`Move objective ${index + 1} up`}
                            disabled={index === 0}
                            onClick={() => moveObjective(index, -1)}
                          >
                            <ChevronUp aria-hidden="true" className="size-4" />
                          </IconButton>
                          <IconButton
                            label={`Move objective ${index + 1} down`}
                            disabled={index === objectives.length - 1}
                            onClick={() => moveObjective(index, 1)}
                          >
                            <ChevronDown aria-hidden="true" className="size-4" />
                          </IconButton>
                          <IconButton
                            label={`Remove objective ${index + 1}`}
                            tone="danger"
                            onClick={() => removeObjective(objective.id)}
                          >
                            <Trash2 aria-hidden="true" className="size-4" />
                          </IconButton>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
                <Button variant="secondary" size="sm" className="self-start" onClick={addObjective}>
                  <Plus aria-hidden="true" className="size-4" />
                  Add objective
                </Button>
              </>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-admin-line px-5 py-4 sm:px-6">
            <p className="text-[13px] text-admin-muted">
              Last saved <span className="font-semibold text-admin-ink">{about.updatedAt}</span>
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
