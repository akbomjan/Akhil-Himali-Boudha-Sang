import { createCms } from "v0-cms";
import config from "../../v0-cms.config";

const cms = createCms({ config });

export async function getActiveBoardMembers() {
  "use cache";

  const entries = await cms.getEntries("boardMembers");
  return entries
    .filter((entry) => entry.data.active)
    .sort((left, right) => left.data.sortOrder - right.data.sortOrder);
}
