import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config({ path: ".env.local" });

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL ?? "gemini-2.5-pro";

if (!apiKey) {
  console.error("Missing GEMINI_API_KEY. Add it to .env.local or your shell env.");
  process.exit(1);
}

async function main() {
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model,
    contents: "Say hello in one sentence."
  });

  console.log(response.text ?? "");
}

main().catch((error) => {
  console.error("Gemini test failed:", error?.message ?? error);
  process.exit(1);
});
