import { createCms } from "v0-cms";
import config from "../../v0-cms.config";

const cms = createCms({ config });

export async function getPublishedNews() {
  "use cache";

  const entries = await cms.getEntries("news");
  return entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => (b.data.date ?? "").localeCompare(a.data.date ?? ""));
}

export async function getPublishedNewsEntry(slug: string) {
  "use cache";

  if (!/^[a-z0-9-]+$/i.test(slug)) {
    return null;
  }

  const entry = await cms.getEntry("news", slug);
  if (!entry || entry.data.status !== "published") {
    return null;
  }

  return entry;
}
