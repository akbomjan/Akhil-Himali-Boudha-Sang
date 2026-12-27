import { createCms } from "v0-cms";
import config from "../../v0-cms.config";

const cms = createCms({ config });

export async function getHeritageContent() {
  "use cache";

  const entry = await cms.getEntry("heritage", "buddhist-heritage");
  if (!entry) {
    throw new Error("Missing the Buddhist Heritage content entry.");
  }

  return entry.data;
}
