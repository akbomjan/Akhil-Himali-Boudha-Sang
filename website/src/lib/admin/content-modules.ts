import type { ContentItem, ContentModuleKey } from "./types";
import { formatScheduleLabel } from "./format";

export interface ModuleExtraField {
  key: string;
  label: string;
  type: "text" | "toggle";
  placeholder?: string;
  helpText?: string;
}

export interface ContentModuleDefinition {
  key: ContentModuleKey;
  label: string;
  singular: string;
  plural: string;
  description: string;
  categoryLabel: string;
  titlePlaceholder: string;
  excerptLabel: string;
  bodyLabel: string;
  bodyHelp: string;
  statuses: ContentItem["status"][];
  supportsSchedule: boolean;
  demoCategories: string[];
  extraFields: ModuleExtraField[];
  listColumn?: {
    label: string;
    className?: string;
    value: (item: ContentItem) => string;
  };
  publicPath?: string;
}

export const CONTENT_MODULES: Record<ContentModuleKey, ContentModuleDefinition> = {
  work: {
    key: "work",
    label: "Our Work",
    singular: "Programme",
    plural: "Programmes",
    description: "Manage the programmes and projects that are showcased on the public website.",
    categoryLabel: "Programme category",
    titlePlaceholder: "e.g. Mobile Health Camps in Remote Himalaya",
    excerptLabel: "Short description",
    bodyLabel: "Programme details",
    bodyHelp: "Describe the programme, its objectives and the communities it serves.",
    statuses: ["published", "draft"],
    supportsSchedule: false,
    demoCategories: ["Education", "Healthcare", "Heritage & Culture", "Child Welfare", "Humanitarian Relief"],
    extraFields: [
      { key: "location", label: "Location", type: "text", placeholder: "e.g. Humla District" },
      { key: "beneficiaries", label: "People reached", type: "text", placeholder: "e.g. 1,200 people" },
    ],
    listColumn: {
      label: "Location",
      value: (item) => item.meta.location || "—",
    },
  },
  heritage: {
    key: "heritage",
    label: "Buddhist Heritage",
    singular: "Heritage article",
    plural: "Heritage articles",
    description: "Curate the articles and stories that document Himalayan Buddhist heritage.",
    categoryLabel: "Heritage category",
    titlePlaceholder: "e.g. The Living Heritage of Himalayan Monasteries",
    excerptLabel: "Short description",
    bodyLabel: "Article content",
    bodyHelp: "Write the full article. Headings and paragraphs can be structured with Markdown.",
    statuses: ["published", "draft"],
    supportsSchedule: false,
    demoCategories: ["Monasteries", "Living Traditions", "Art & Culture", "Wisdom & Philosophy"],
    extraFields: [
      { key: "period", label: "Historical period", type: "text", placeholder: "e.g. 11th century" },
      { key: "region", label: "Region", type: "text", placeholder: "e.g. Solukhumbu" },
    ],
    listColumn: {
      label: "Region",
      value: (item) => item.meta.region || "—",
    },
    publicPath: "/buddhist-heritage",
  },
  impact: {
    key: "impact",
    label: "Our Impact",
    singular: "Impact story",
    plural: "Impact stories",
    description: "Maintain verified achievements and impact stories for the Our Impact section.",
    categoryLabel: "Impact area",
    titlePlaceholder: "e.g. 450 Children Receiving Quality Education",
    excerptLabel: "Short description",
    bodyLabel: "Story details",
    bodyHelp: "Explain how this achievement was delivered and why it matters.",
    statuses: ["published", "draft"],
    supportsSchedule: false,
    demoCategories: ["Education", "Healthcare", "Community", "Heritage"],
    extraFields: [
      { key: "metric", label: "Achievement figure", type: "text", placeholder: "e.g. 450" },
      { key: "metricLabel", label: "Figure description", type: "text", placeholder: "e.g. children in school" },
      {
        key: "verified",
        label: "Verified achievement",
        type: "toggle",
        helpText: "Only verified achievements are labelled as verified on the public website.",
      },
    ],
    listColumn: {
      label: "Achievement",
      value: (item) =>
        item.meta.metric ? `${item.meta.metric}${item.meta.metricLabel ? ` ${item.meta.metricLabel}` : ""}` : "—",
    },
  },
  news: {
    key: "news",
    label: "News & Activities",
    singular: "Article",
    plural: "Articles",
    description: "Create and publish news, events and activity updates for the public website.",
    categoryLabel: "Article type",
    titlePlaceholder: "e.g. Annual General Assembly Held at Boudha",
    excerptLabel: "Short description",
    bodyLabel: "Full article",
    bodyHelp: "Write the article body. Headings and paragraphs can be structured with Markdown.",
    statuses: ["published", "draft", "scheduled"],
    supportsSchedule: true,
    demoCategories: [
      "Association News",
      "Education",
      "Buddhist Heritage",
      "Healthcare",
      "Humanitarian Activities",
      "Events & Celebrations",
      "Announcements",
    ],
    extraFields: [
      { key: "publishDate", label: "Publication date", type: "text", placeholder: "e.g. 30 Dec 2026" },
      { key: "location", label: "Location", type: "text", placeholder: "e.g. Boudha, Kathmandu" },
    ],
    listColumn: {
      label: "Date",
      value: (item) =>
        item.status === "scheduled" && item.scheduledFor
          ? formatScheduleLabel(item.scheduledFor)
          : item.meta.publishDate || "—",
    },
    publicPath: "/news",
  },
};

export const CONTENT_MODULE_KEYS: ContentModuleKey[] = ["work", "heritage", "impact", "news"];
