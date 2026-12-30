import { createCms } from "v0-cms";
import config from "../../v0-cms.config";

const cms = createCms({ config });

export async function getImpactContent() {
  "use cache";

  const entry = await cms.getEntry("impact", "our-impact");
  if (!entry) {
    throw new Error("Missing the Our Impact content entry.");
  }

  return entry.data;
}
