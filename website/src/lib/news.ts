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
