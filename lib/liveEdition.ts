import { promises as fs } from "fs";
import path from "path";
import { slugify } from "@/lib/utils";
import type { Dossier, DossierBody } from "@/schemas/dossier";
import type { z } from "zod";
import { dailyEditionSchema } from "@/schemas/dailyEditionSchema";

export interface StoredEdition {
  editionDate: string;
  generatedAt: string;
  stories: Dossier[];
}

const LIVE_DATA_DIR = path.join(process.cwd(), "data", "generated");
const LIVE_EDITION_PATH = path.join(LIVE_DATA_DIR, "latest-edition.json");

type DailyEdition = z.infer<typeof dailyEditionSchema>;

function confidenceToNumber(confidence: "High" | "Medium" | "Low"): number {
  if (confidence === "High") return 0.86;
  if (confidence === "Medium") return 0.72;
  return 0.58;
}

function readingTimeToLabel(minutes: number): string {
  const safe = Number.isFinite(minutes) && minutes > 0 ? Math.round(minutes) : 8;
  return `${safe} min`;
}

export function composeDossierFromGenerated(
  topStory: DailyEdition["topStories"][number],
  body: DossierBody,
  index: number,
  editionDate: string
): Dossier {
  const storyId = topStory.id?.trim() ? slugify(topStory.id) : `${slugify(topStory.headline)}-${index + 1}`;

  return {
    ...body,
    id: storyId,
    headline: body.headline || topStory.headline,
    subtitle: body.subtitle || topStory.summary,
    category: body.category || topStory.category,
    date: editionDate,
    readingTime: readingTimeToLabel(topStory.readingTime),
    confidence: confidenceToNumber(topStory.confidence)
  };
}

export function composeFallbackDossier(
  topStory: DailyEdition["topStories"][number],
  index: number,
  editionDate: string
): Dossier {
  const storyId = topStory.id?.trim() ? slugify(topStory.id) : `${slugify(topStory.headline)}-${index + 1}`;
  const confidence = confidenceToNumber(topStory.confidence);

  return {
    id: storyId,
    headline: topStory.headline,
    subtitle: topStory.summary,
    category: topStory.category,
    date: editionDate,
    readingTime: readingTimeToLabel(topStory.readingTime),
    confidence,
    tldr: topStory.summary,
    simpleExplanation: topStory.whyItMatters,
    situationalAnalysis: `Current developments indicate elevated strategic significance in ${topStory.category.toLowerCase()} with downstream policy, market, and stakeholder implications.`,
    strategicAssessment: `If this trend persists, decision-makers will need to rebalance near-term execution with long-term resilience planning.`,
    perspectives: [
      {
        stakeholder: "Policy Analysts",
        stance: "Cautious",
        rationale: "Monitoring institutional and macro implications before assigning directional certainty."
      },
      {
        stakeholder: "Business Operators",
        stance: "Adaptive",
        rationale: "Recalibrating operational plans to account for uncertainty and second-order effects."
      }
    ],
    facts: [
      {
        statement: topStory.summary,
        sourceLabel: "Generated daily edition brief",
        sourceUrl: "https://ai.google.dev/gemini-api/docs"
      }
    ],
    claims: [
      {
        statement: topStory.whyItMatters,
        attributedTo: "Automated edition synthesis",
        verificationStatus: "unverified"
      }
    ],
    blindSpots: [
      {
        risk: "Narrative overfitting",
        whyItMatters: "Early signals can be misread when data is sparse or rapidly changing."
      }
    ],
    stakeholderImpact: [
      {
        stakeholder: "Public institutions",
        impact: "Potential pressure to adjust policy sequencing and communication.",
        timeHorizon: "near_term"
      },
      {
        stakeholder: "Private sector",
        impact: "Need to hedge planning assumptions and monitor execution risk.",
        timeHorizon: "immediate"
      }
    ],
    timeline: [
      {
        date: editionDate,
        event: "Story entered daily top 10",
        significance: "Marked as a priority signal in the current intelligence cycle."
      }
    ],
    historicalContext:
      "Comparable cycles typically move from signal emergence to institutional response, followed by market and behavioral adaptation.",
    sources: [
      {
        title: "PARALLAX Daily Edition Signal",
        publisher: "PARALLAX",
        url: "https://ai.google.dev/gemini-api/docs",
        publicationDate: editionDate
      }
    ],
    confidenceAssessment: {
      score: confidence,
      rationale: `Derived from top-story confidence label (${topStory.confidence}) with lightweight fallback synthesis due quota-aware mode.`,
      dataQuality: "low",
      keyUncertainties: [
        "Limited source granularity in fallback mode",
        "Potentially missing contradictory evidence"
      ]
    }
  };
}

export async function saveLatestEdition(edition: StoredEdition): Promise<void> {
  await fs.mkdir(LIVE_DATA_DIR, { recursive: true });
  await fs.writeFile(LIVE_EDITION_PATH, JSON.stringify(edition, null, 2), "utf8");
}

export async function readLatestEdition(): Promise<StoredEdition | null> {
  try {
    const raw = await fs.readFile(LIVE_EDITION_PATH, "utf8");
    const parsed = JSON.parse(raw) as StoredEdition;
    if (!parsed?.stories?.length) return null;
    return parsed;
  } catch {
    return null;
  }
}
