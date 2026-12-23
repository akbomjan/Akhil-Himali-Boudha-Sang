import { createCms } from "v0-cms";
import config from "../../v0-cms.config";

const cms = createCms({ config });

export async function getAboutContent() {
  "use cache";

  const entry = await cms.getEntry("about", "association");
  if (!entry) {
    throw new Error("Missing the About Us content entry.");
  }

  return entry.data;
}
