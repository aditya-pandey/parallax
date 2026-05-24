import { ai } from "@/lib/gemini";
import { buildDailyEditionPrompt } from "@/lib/prompts/dailyEditionPrompt";
import { dailyEditionSchema } from "@/schemas/dailyEditionSchema";

function normalizeDailyEditionPayload(raw: unknown, todayIsoDate: string): unknown {
  if (!raw || typeof raw !== "object") return raw;

  const payload = raw as Record<string, unknown>;
  let topStories = payload.topStories;

  if (!Array.isArray(topStories) && Array.isArray(payload.stories)) {
    topStories = payload.stories;
  }

  if (!Array.isArray(topStories) && payload.topStories && typeof payload.topStories === "object") {
    topStories = Object.values(payload.topStories as Record<string, unknown>);
  }

  return {
    date: typeof payload.date === "string" ? payload.date : todayIsoDate,
    topStories
  };
}

export async function generateDailyEdition() {
  const todayIsoDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata"
  }).format(new Date());

  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL ?? "gemini-2.5-flash",
    contents: buildDailyEditionPrompt(todayIsoDate),
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  const rawText = response.text?.trim();
  const text = rawText
    ?.replace(/^```json/i, "")
    ?.replace(/^```/i, "")
    ?.replace(/```$/i, "")
    ?.trim();

  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  const parsed = JSON.parse(text);
  const normalized = normalizeDailyEditionPayload(parsed, todayIsoDate);
  return dailyEditionSchema.parse(normalized);
}
