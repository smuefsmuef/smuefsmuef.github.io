import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    experience: defineCollection({
      type: 'data',
      source: 'experience/*.md',
      schema: z.object({
        role: z.string(),
        organization: z.string(),
        categories: z.array(z.enum(['pm', 'dev', 'design'])).min(1),
        dateStart: z.string(),
        dateEnd: z.string().optional(),
        current: z.boolean().optional(),
        secondary: z.boolean().optional(), // side role: listed on /experience, not on the home page
        tag: z.string().optional(), // label for a secondary entry, default "Alongside"
        location: z.string().optional(),
        summary: z.string(),
        highlights: z.array(z.string()).optional(),
        link: z.string().url().optional(),
        relatedLink: z.object({
          label: z.string(),
          url: z.string().url(),
        }).optional(),
      }),
    }),
    certifications: defineCollection({
      type: 'data',
      source: 'certifications/*.md',
      schema: z.object({
        title: z.string(),
        issuer: z.string(),
        date: z.string(),
        link: z.string().url().optional(),
      }),
    }),
    publications: defineCollection({
      type: 'data',
      source: 'publications/*.md',
      schema: z.object({
        title: z.string(),
        venue: z.string(),
        type: z.enum(['publication', 'blogpost']).default('publication'),
        date: z.string().optional(),
        org: z.string().optional(), // where the work was done, shown as a tag (e.g. Liip)
        titleLang: z.string().optional(), // language of the title if not English, e.g. "de" (for screen readers)
        description: z.string().optional(),
        image: z.string().optional(),
        extraCategories: z.array(z.enum(['pm', 'dev', 'design'])).optional(),
        link: z.string().url().optional(),
      }),
    }),
    projects: defineCollection({
      type: 'data',
      source: 'projects/*.md',
      schema: z.object({
        title: z.string(),
        image: z.string(),
        description: z.string(),
        tools: z.string(),
        category: z.enum(['dev', 'design', 'pm']),
        extraCategories: z.array(z.enum(['pm', 'dev', 'design'])).optional(), // also shown under these filters
        date: z.string().optional(),
        org: z.string().optional(), // where the work was done, shown as a tag (e.g. Liip)
        hidden: z.boolean().optional(), // true = kept in the repo but not shown on the site
        link: z.string().url().optional(),
      }),
    }),
    about: defineCollection({
      type: 'data',
      source: 'about/*.md',
      schema: z.object({
        icon: z.string(),
        title: z.string(),
        text: z.string(),
      }),
    }),
  },
})
