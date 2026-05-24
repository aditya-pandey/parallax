import { Calendar } from "lucide-react";

interface TodayHeroProps {
  formattedDate: string;
}

export function TodayHero({ formattedDate }: TodayHeroProps) {
  return (
    <header className="max-w-4xl space-y-6 border-b border-gray-200 pb-10 md:space-y-8 md:pb-14">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 text-blue-600">
          <Calendar size={16} />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-blue-600 font-bold">{formattedDate}</span>
      </div>
      <div className="space-y-4 md:space-y-5">
        <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 md:text-6xl">
          The stories shaping today.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-gray-600">
          Structured intelligence briefings for modern readers. Deep-dive analysis generated from global signals.
        </p>
      </div>
    </header>
  );
}
