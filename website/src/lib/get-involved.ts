import { createCms } from "v0-cms";
import config from "../../v0-cms.config";

const cms = createCms({ config });

export async function getGetInvolvedContent() {
  "use cache";

  const entry = await cms.getEntry("getInvolved", "get-involved");
  if (!entry) {
    throw new Error("Missing the Get Involved content entry.");
  }

  return entry.data;
}
