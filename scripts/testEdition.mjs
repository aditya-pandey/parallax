import dotenv from "dotenv";
import { z } from "zod";
import { GoogleGenAI } from "@google/genai";

dotenv.config({ path: ".env.local" });

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL ?? "gemini-2.5-pro";

if (!apiKey) {
  console.error("Missing GEMINI_API_KEY. Add it to .env.local or your shell env.");
  process.exit(1);
}

const topStorySchema = z.object({
  id: z.string(),
  headline: z.string(),
  summary: z.string(),
  category: z.string(),
  whyItMatters: z.string(),
  confidence: z.enum(["High", "Medium", "Low"]),
  readingTime: z.number()
});

const dailyEditionSchema = z.object({
  date: z.string(),
  topStories: z.array(topStorySchema)
});

const todayIsoDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata"
}).format(new Date());

const dailyEditionPrompt = `
You are News Intelligence, an editor producing a GLOBAL INTELLIGENCE DIGEST.
Today is ${todayIsoDate} (Asia/Kolkata timezone).

Return exactly the top 10 most important real-world news developments relevant to global strategy and Indian readers for TODAY (${todayIsoDate}).

Hard requirements:
- Use only fresh developments from the last 24 hours.
- Include ongoing stories only if there is a meaningful update today.
- Exclude stale stories.
- Set date field strictly to ${todayIsoDate}.

Return ONLY valid JSON matching this exact schema:
{
  "date": "YYYY-MM-DD",
  "topStories": [
    {
      "id": "string",
      "headline": "string",
      "summary": "string",
      "category": "string",
      "whyItMatters": "string",
      "confidence": "High" | "Medium" | "Low",
      "readingTime": 0
    }
  ]
}
`;

async function main() {
  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model,
    contents: dailyEditionPrompt,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  const rawText = response.text?.trim();
  if (!rawText) throw new Error("Gemini returned an empty response.");

  const cleanText = rawText
    .replace(/^```json/i, "")
    .replace(/^```/i, "")
    .replace(/```$/i, "")
    .trim();

  const parsed = JSON.parse(cleanText);
  const edition = dailyEditionSchema.parse(parsed);

  console.log(JSON.stringify(edition, null, 2));
}

main().catch((error) => {
  console.error("Edition test failed:", error?.message ?? error);
  process.exit(1);
});
