import { GoogleGenAI, type ToolUnion } from "@google/genai";
import { z, type ZodSchema } from "zod";

const geminiApiKey = process.env.GEMINI_API_KEY;
const defaultModel = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

if (!geminiApiKey) {
  throw new Error("Missing GEMINI_API_KEY environment variable.");
}

export const ai = new GoogleGenAI({ apiKey: geminiApiKey });

interface StructuredGenerationOptions {
  model?: string;
  temperature?: number;
  tools?: ToolUnion[];
}

export async function generateStructuredJson<T>(
  prompt: string,
  schema: ZodSchema<T>,
  options: StructuredGenerationOptions = {}
): Promise<T> {
  const useTools = Boolean(options.tools?.length);
  const response = await ai.models.generateContent({
    model: options.model ?? defaultModel,
    contents: prompt,
    config: {
      ...(!useTools ? { responseMimeType: "application/json" } : {}),
      ...(!useTools ? { responseJsonSchema: z.toJSONSchema(schema) } : {}),
      ...(options.temperature !== undefined ? { temperature: options.temperature } : {}),
      ...(options.tools ? { tools: options.tools } : {})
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
  return schema.parse(parsed);
}
