import dotenv from "dotenv";
import { generateDailyEdition } from "../lib/generateDailyEdition";
import { generateDossier } from "../lib/generateDossier";
import { composeDossierFromGenerated, saveLatestEdition } from "../lib/liveEdition";

dotenv.config({ path: ".env.local" });

async function main() {
  console.log("Generating top stories for today...");
  const editionDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata"
  }).format(new Date());

  const edition = await generateDailyEdition();
  console.log(`Found ${edition.topStories.length} top stories.`);

  const generatedStories = [];

  for (let i = 0; i < edition.topStories.length; i++) {
    const topStory = edition.topStories[i];
    console.log(`[${i + 1}/${edition.topStories.length}] Generating dossier for: ${topStory.headline}`);
    try {
      const dossierBody = await generateDossier(topStory);
      const fullDossier = composeDossierFromGenerated(topStory, dossierBody, i, editionDate);
      generatedStories.push(fullDossier);
      console.log(`  -> Success`);
    } catch (error) {
      console.error(`  -> Failed to generate dossier:`, error);
      // Depending on the preference, we could fallback, but skipping is safer to ensure valid data
    }
  }

  if (generatedStories.length > 0) {
    console.log("Saving latest edition...");
    await saveLatestEdition({
      editionDate,
      generatedAt: new Date().toISOString(),
      stories: generatedStories
    });
    console.log("Latest edition saved successfully!");
  } else {
    console.error("No stories were successfully generated. Aborting save.");
  }
}

main().catch((error) => {
  console.error("Failed to generate live edition:", error);
  process.exit(1);
});
