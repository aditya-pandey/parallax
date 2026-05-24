import Link from "next/link";
import type { Dossier } from "@/schemas/dossier";
import { Zap, Clock, ChevronRight } from "lucide-react";

interface EditorialStoryCardProps {
  story: Dossier;
  rank: number;
  variant?: "lead" | "secondary" | "standard";
}

export function EditorialStoryCard({ story, rank, variant = "standard" }: EditorialStoryCardProps) {
  const variantClass =
    variant === "lead"
      ? "p-8 md:p-10 md:min-h-[28rem]"
      : variant === "secondary"
        ? "p-7 md:p-8 md:min-h-[20rem]"
        : "p-6 md:min-h-[16rem]";

  const titleClass =
    variant === "lead"
      ? "text-3xl font-bold leading-tight md:text-[2.65rem] tracking-tight"
      : variant === "secondary"
        ? "text-2xl font-bold leading-tight md:text-[2rem] tracking-tight"
        : "text-xl font-bold leading-tight md:text-[1.6rem] tracking-tight";

  return (
    <Link href={`/story/${story.id}`} className="group block h-full">
      <article className={`h-full clean-card ${variantClass} transition-all duration-300 hover:shadow-md hover:border-blue-300 flex flex-col justify-between gap-8 bg-white`}>
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-block rounded-md bg-blue-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                {story.category}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-gray-500 font-semibold">Top {rank}</span>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
              <span className="flex items-center gap-1"><Clock size={12} /> {story.readingTime}</span>
              <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                <Zap size={12} /> {Math.round(story.confidence * 100)}%
              </span>
            </div>
          </div>

          <h3 className={`text-gray-900 transition-colors duration-300 group-hover:text-blue-600 ${titleClass}`}>{story.headline}</h3>
          <p className="max-w-prose text-sm leading-relaxed text-gray-600 md:text-base line-clamp-3">{story.tldr}</p>
        </div>

        <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-blue-600 transition-colors">
            Read Report
          </span>
          <ChevronRight size={16} className="text-gray-300 group-hover:text-blue-600 transition-colors translate-x-0 group-hover:translate-x-1" />
        </div>
      </article>
    </Link>
  );
}
