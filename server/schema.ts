import { z } from 'zod'
import type { Portfolio } from '../src/data/portfolio.ts'

const text = z.string().trim().min(1)
const url = z.url({ protocol: /^https$/ })
const timeline = z.array(z.object({ role: text, company: text, period: text, detail: text }))
const project = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: text,
  summary: text,
  tools: z.array(text),
})

const survey = z.object({
  sample: z.int().positive(),
  inclined: z.int().nonnegative(),
  questions: z.array(z.object({
    label: text,
    question: text,
    rows: z.array(z.tuple([text, z.int().nonnegative()])).min(1),
  })).min(1),
}).refine(({ sample, inclined, questions }) => inclined <= sample &&
  questions.every(({ rows }) => rows.reduce((sum, [, votes]) => sum + votes, 0) === sample))

// Only the fields described here are ever returned by the public endpoint.
export const portfolioSchema: z.ZodType<Portfolio> = z.object({
  profile: z.object({
    name: text, role: text, bio: text, location: text, email: z.email(),
    github: url, linkedin: url, leetcode: url, tuf: url,
    resume: z.string().regex(/^\/[\w.-]+\.pdf$/),
  }),
  projects: z.array(z.discriminatedUnion('category', [
    project.extend({
      category: z.literal('Web apps'),
      app: z.object({
        details: text,
        preview: text,
        source: url.optional(),
        live: url.optional(),
        secondaryLink: z.object({ label: text, href: url }).optional(),
      }),
    }),
    project.extend({ category: z.enum(['Desktop', 'Research']) }),
  ])).refine(items => new Set(items.map(item => item.id)).size === items.length),
  experience: timeline,
  education: timeline,
  background: z.array(z.object({ title: text, rows: z.array(z.tuple([text, text])) })),
  commands: z.array(z.object({ label: text, command: text, result: text })).min(1),
  survey,
})
