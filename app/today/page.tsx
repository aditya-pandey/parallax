import { Container } from "@/components/layout/Container";
import { TodayHero } from "@/components/homepage/TodayHero";
import { EditorialStoryCard } from "@/components/homepage/EditorialStoryCard";
import { getTodayStories } from "@/lib/content";

export const dynamic = "force-dynamic";

function getTodayLabel(): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(new Date());
}

export default async function TodayPage() {
  const stories = await getTodayStories(10);

  return (
    <Container className="space-y-12 pb-editorial md:space-y-16">
      <TodayHero formattedDate={getTodayLabel()} />

      <section aria-label="Top stories" className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
        {stories.map((story, index) => {
          const rank = index + 1;
          const placementClass =
            index === 0
              ? "md:col-span-7 md:row-span-2"
              : index === 1
                ? "md:col-span-5"
                : index < 5
                  ? "md:col-span-4"
                  : "md:col-span-6 lg:col-span-4";

          const variant = index === 0 ? "lead" : index === 1 ? "secondary" : "standard";

          return (
            <div key={`${story.id}-${rank}`} className={placementClass}>
              <EditorialStoryCard story={story} rank={rank} variant={variant} />
            </div>
          );
        })}
      </section>
    </Container>
  );
}
