import { generateStructuredJson } from "@/lib/gemini";
import { buildDossierPrompt } from "@/lib/prompts/dossierPrompt";
import { dossierBodySchema, type DossierBody } from "@/schemas/dossier";

export async function generateDossier(story: unknown): Promise<DossierBody> {
  const prompt = buildDossierPrompt(story);

  return generateStructuredJson(prompt, dossierBodySchema, {
    model: process.env.GEMINI_MODEL ?? "gemini-2.5-pro",
    tools: [{ googleSearch: {} }]
  });
}
