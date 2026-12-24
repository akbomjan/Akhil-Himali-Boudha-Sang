import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config";
import { z } from "zod";

export default defineConfig({
  collections: {
    news: defineCollection({
      label: "News & Activities",
      schema: defaultSchema,
    }),
    about: defineCollection({
      label: "About Us & Contact",
      body: false,
      titleField: "title",
      schema: z.object({
        title: z.string().min(1),
        organization: z.string().min(1),
        history: fields.markdown(),
        vision: fields.textarea(),
        mission: fields.textarea(),
        guidingPrinciple: fields.textarea(),
        coreObjectives: fields.markdown(),
        leadership: fields.markdown(),
        contactEmail: z.string().email(),
        contactPhone: z.string().min(1),
        contactAddress: z.string().min(1),
      }),
    }),
    academy: defineCollection({
      label: "Buddha Academy",
      body: false,
      titleField: "title",
      schema: z.object({
        title: z.string().min(1),
        subtitle: z.string().min(1),
        descriptionOne: fields.textarea(),
        descriptionTwo: fields.textarea(),
        descriptionThree: fields.textarea(),
        futureWebsite: fields.url(),
      }),
    }),
    boardMembers: defineCollection({
      label: "Our Committee",
      body: false,
      titleField: "name",
      sortBy: "sortOrder",
      sortOrder: "asc",
      layout: ["name", "designation", "group", "sortOrder", "active", "portrait"],
      schema: z.object({
        name: z.string().default(""),
        designation: z.string().min(1),
        group: z.enum(["executive", "general"]),
        sortOrder: z.number().int().min(1),
        active: z.boolean().default(true),
        portrait: fields.image().optional(),
      }),
    }),
  },
});
