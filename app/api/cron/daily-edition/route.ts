import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { generateDailyEdition } from "@/lib/generateDailyEdition";
import { generateDossier } from "@/lib/generateDossier";
import { composeDossierFromGenerated, composeFallbackDossier, saveLatestEdition } from "@/lib/liveEdition";

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getRetryDelayMs(error: unknown, fallbackMs: number): number {
  const message = error instanceof Error ? error.message : String(error);
  const match = message.match(/retryDelay\":\"(\d+)s\"/i) ?? message.match(/retry in (\d+(\.\d+)?)s/i);
  if (!match) return fallbackMs;

  const seconds = Number.parseFloat(match[1]);
  if (!Number.isFinite(seconds)) return fallbackMs;
  return Math.max(Math.ceil(seconds * 1000), fallbackMs);
}

function isQuotaOrRateLimit(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return message.includes("429") || message.includes("RESOURCE_EXHAUSTED") || message.includes("quota");
}

async function withRetries<T>(action: () => Promise<T>, maxAttempts: number, baseDelayMs: number): Promise<T> {
  let attempt = 0;
  let lastError: unknown;

  while (attempt < maxAttempts) {
    try {
      return await action();
    } catch (error) {
      lastError = error;
      attempt += 1;
      if (attempt >= maxAttempts) break;
      const waitMs = getRetryDelayMs(error, baseDelayMs * attempt);
      await sleep(waitMs);
    }
  }

  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

export async function GET(request: Request) {
  const providedSecret = request.headers.get("x-cron-secret");
  const expectedSecret = process.env.CRON_SECRET;

  if (!expectedSecret || providedSecret !== expectedSecret) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const modelCallSpacingMs = Number.parseInt(process.env.GEMINI_CALL_SPACING_MS ?? "15000", 10);
    const maxRetries = Number.parseInt(process.env.GEMINI_MAX_RETRIES ?? "3", 10);
    const storyLimit = Number.parseInt(process.env.DAILY_STORY_COUNT ?? "10", 10);
    const fallbackAfterQuota = (process.env.GEMINI_FALLBACK_ON_QUOTA ?? "true").toLowerCase() === "true";

    const edition = await withRetries(() => generateDailyEdition(), maxRetries, modelCallSpacingMs);
    const editionDate = edition.date;
    const topStories = edition.topStories.slice(0, storyLimit);
    const stories = [];
    const warnings: string[] = [];

    for (let index = 0; index < topStories.length; index += 1) {
      const story = topStories[index];
      try {
        const dossierBody = await withRetries(() => generateDossier(story), maxRetries, modelCallSpacingMs);
        stories.push(composeDossierFromGenerated(story, dossierBody, index, editionDate));
      } catch (error) {
        if (fallbackAfterQuota && isQuotaOrRateLimit(error)) {
          stories.push(composeFallbackDossier(story, index, editionDate));
          warnings.push(`Fallback dossier used for story index ${index + 1} (${story.headline}).`);
        } else {
          throw error;
        }
      }

      if (index < topStories.length - 1) {
        await sleep(modelCallSpacingMs);
      }
    }

    await saveLatestEdition({
      editionDate,
      generatedAt: new Date().toISOString(),
      stories
    });

    revalidatePath("/today");
    for (const story of stories) {
      revalidatePath(`/story/${story.id}`);
    }

    return NextResponse.json({
      ok: true,
      editionDate,
      storyCount: stories.length,
      warnings
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}
