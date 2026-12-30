import { createCms } from "v0-cms";
import config from "../../v0-cms.config";

const cms = createCms({ config });

export async function getWorkContent() {
  "use cache";

  const entry = await cms.getEntry("work", "our-work");
  if (!entry) {
    throw new Error("Missing the Our Work content entry.");
  }

  return entry.data;
}
