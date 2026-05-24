import { z } from "zod";

export const perspectiveSchema = z.object({
  stakeholder: z.string(),
  stance: z.string(),
  rationale: z.string()
});

export const factSchema = z.object({
  statement: z.string(),
  sourceLabel: z.string(),
  sourceUrl: z.string()
});

export const claimSchema = z.object({
  statement: z.string(),
  attributedTo: z.string(),
  verificationStatus: z.enum(["verified", "partially_verified", "contested", "unverified"])
});

export const blindSpotSchema = z.object({
  risk: z.string(),
  whyItMatters: z.string()
});

export const stakeholderImpactSchema = z.object({
  stakeholder: z.string(),
  impact: z.string(),
  timeHorizon: z.enum(["immediate", "near_term", "long_term"])
});

export const timelineEventSchema = z.object({
  date: z.string(),
  event: z.string(),
  significance: z.string()
});

export const sourceSchema = z.object({
  title: z.string(),
  publisher: z.string(),
  url: z.string(),
  publicationDate: z.string()
});

export const confidenceAssessmentSchema = z.object({
  score: z.number().min(0).max(1),
  rationale: z.string(),
  dataQuality: z.enum(["high", "medium", "low"]),
  keyUncertainties: z.array(z.string())
});

export const dossierSchema = z.object({
  id: z.string(),
  headline: z.string(),
  subtitle: z.string(),
  category: z.string(),
  date: z.string(),
  readingTime: z.string(),
  confidence: z.number().min(0).max(1),
  tldr: z.string(),
  simpleExplanation: z.string(),
  situationalAnalysis: z.string(),
  strategicAssessment: z.string(),
  perspectives: z.array(perspectiveSchema),
  facts: z.array(factSchema),
  claims: z.array(claimSchema),
  blindSpots: z.array(blindSpotSchema),
  stakeholderImpact: z.array(stakeholderImpactSchema),
  timeline: z.array(timelineEventSchema),
  historicalContext: z.string(),
  sources: z.array(sourceSchema),
  confidenceAssessment: confidenceAssessmentSchema
});

export const dossierBodySchema = dossierSchema.omit({
  id: true,
  date: true,
  readingTime: true,
  confidence: true
});

export type Perspective = z.infer<typeof perspectiveSchema>;
export type Fact = z.infer<typeof factSchema>;
export type Claim = z.infer<typeof claimSchema>;
export type BlindSpot = z.infer<typeof blindSpotSchema>;
export type StakeholderImpact = z.infer<typeof stakeholderImpactSchema>;
export type TimelineEvent = z.infer<typeof timelineEventSchema>;
export type Source = z.infer<typeof sourceSchema>;
export type ConfidenceAssessment = z.infer<typeof confidenceAssessmentSchema>;
export type Dossier = z.infer<typeof dossierSchema>;
export type DossierBody = z.infer<typeof dossierBodySchema>;
