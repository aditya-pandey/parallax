import { z } from "zod"

export const topStorySchema = z.object({
  id: z.string(),
  headline: z.string(),
  summary: z.string(),
  category: z.string(),
  whyItMatters: z.string(),
  confidence: z.enum(["High", "Medium", "Low"]),
  readingTime: z.number()
})

export const dailyEditionSchema = z.object({
  date: z.string(),
  topStories: z.array(topStorySchema)
})