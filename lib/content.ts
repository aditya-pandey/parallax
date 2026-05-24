import type { Dossier } from "@/schemas/dossier";
import { mockStories } from "@/data/mockStories";
import { readLatestEdition } from "@/lib/liveEdition";

function buildMockTopStories(limit: number): Dossier[] {
  return Array.from({ length: limit }, (_, index) => ({
    ...mockStories[index % mockStories.length],
    id: `${mockStories[index % mockStories.length].id}-${index + 1}`
  }));
}

export async function getTodayStories(limit = 10): Promise<Dossier[]> {
  const edition = await readLatestEdition();
  if (edition?.stories?.length) {
    return edition.stories.slice(0, limit);
  }

  return buildMockTopStories(limit);
}

export async function getStoryByIdFromContent(id: string): Promise<Dossier | undefined> {
  const edition = await readLatestEdition();
  const fromLive = edition?.stories.find((story) => story.id === id);
  if (fromLive) return fromLive;

  const mockTopStories = buildMockTopStories(10);
  return mockTopStories.find((story) => story.id === id) ?? mockStories.find((story) => story.id === id);
}
