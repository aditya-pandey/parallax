import Link from "next/link";
import type { Dossier } from "@/schemas/dossier";
import { formatDate } from "@/lib/utils";
import { Label } from "@/components/ui/Typography";

interface StoryCardProps {
  story: Dossier;
}

export function StoryCard({ story }: StoryCardProps) {
  return (
    <article className="rounded-editorial border border-[var(--line)] bg-[color:var(--surface)] p-6 transition-shadow hover:shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <Label>{story.category}</Label>
        <span className="text-xs text-[color:var(--muted)]">{formatDate(story.date)}</span>
      </div>
      <h3 className="mb-2 font-serif text-2xl leading-snug text-graphite-900">{story.headline}</h3>
      <p className="mb-4 text-sm leading-7 text-graphite-800">{story.subtitle}</p>
      <div className="flex items-center justify-between text-sm text-[color:var(--muted)]">
        <span>{story.readingTime}</span>
        <Link href={`/story/${story.id}`} className="font-medium text-navy-600 hover:text-navy-700">
          Open dossier
        </Link>
      </div>
    </article>
  );
}
