import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config";
import { z } from "zod";

export default defineConfig({
  collections: {
    news: defineCollection({
      label: "News & Activities",
      schema: defaultSchema,
    }),
    about: defineCollection({
      label: "About Us",
      body: false,
      titleField: "title",
      schema: z.object({
        title: z.string().min(1),
        vision: fields.textarea(),
        mission: fields.textarea(),
        guidingPrinciple: fields.textarea(),
        coreObjectives: fields.markdown(),
      }),
    }),
  },
});
