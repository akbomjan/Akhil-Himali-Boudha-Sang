import { defaultSchema, defineCollection, defineConfig } from "v0-cms/config";

export default defineConfig({
  collections: {
    news: defineCollection({
      label: "News & Activities",
      schema: defaultSchema,
    }),
  },
});
