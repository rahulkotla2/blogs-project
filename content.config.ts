import { defineContentConfig, defineCollection } from "@nuxt/content";
import { asSitemapCollection } from '@nuxtjs/sitemap/content'
import { z } from "zod";

const headSchema = z.object({
  meta: z
    .array(
      z.object({
        name: z.string(),
        content: z.string(),
      })
    )
});

export default defineContentConfig({
  collections: {
    blogs: defineCollection({
      type: "page",
      source: "blog/**/*.md",
      schema: z.object({
        head: headSchema.optional(),
        publishedAt: z.date().optional(),
        toc: z.boolean().optional(),
      }),
      ...asSitemapCollection({
        type: 'page',
        source: "blog/**/*.md",
      }),
    }),

    pages: defineCollection({
      type: "page",
      source: "*.md",
      schema: z.object({
        head: headSchema.optional(),
      }),
      ...asSitemapCollection({
        type: 'page',
        source: "*.md",
      }),
    }),
    
  },
});
