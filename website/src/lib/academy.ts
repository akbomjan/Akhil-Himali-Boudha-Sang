import { createCms } from "v0-cms";
import config from "../../v0-cms.config";

const cms = createCms({ config });

export async function getAcademyContent() {
  "use cache";

  const entry = await cms.getEntry("academy", "buddha-academy");
  if (!entry) {
    throw new Error("Missing the Buddha Academy content entry.");
  }

  return entry.data;
}
