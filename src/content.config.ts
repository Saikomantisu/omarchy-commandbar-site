import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const features = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/features" }),
  schema: z.object({
    label: z.string().min(1),
    description: z.string().min(1),
    category: z.enum(["find-launch", "calculate-convert", "tools-shortcuts"]),
    order: z.number().int().nonnegative().default(100),
    query: z.string().min(1),
    rows: z
      .array(
        z.object({
          title: z.string().min(1),
          subtitle: z.string().default(""),
          icon: z.string().default("⌕"),
          swatch: z.string().optional(),
          logo: z.enum(["claude", "codex"]).optional(),
          status: z
            .object({
              label: z.string().min(1),
              tone: z.enum(["input", "working", "failed", "completed"]),
            })
            .optional(),
          group: z.string().default("Commands"),
          hero: z.boolean().default(false),
          action: z.string().default("Copy"),
        }),
      )
      .min(1),
    preview: z
      .object({
        mode: z.string().min(1),
        modeIcon: z.string().min(1),
        filters: z.array(z.string()).min(1),
        text: z.string().min(1),
        details: z.array(z.object({ label: z.string(), value: z.string() })),
        keys: z.array(z.object({ label: z.string(), key: z.string() })),
      })
      .optional(),
  }),
});

export const collections = { features };
