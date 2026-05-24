import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { getStoryByIdFromContent } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { 
  Target, Zap, Map, BrainCircuit, Users, Scale, 
  ShieldAlert, Clock, BookOpen, CheckCircle2, 
  AlertCircle, Calendar, Tag, Shield, FileText,
  Activity, Search
} from "lucide-react";

export const dynamic = "force-dynamic";

interface StoryPageProps {
  params: Promise<{ id: string }>;
}

function verificationLabel(status: "verified" | "partially_verified" | "contested" | "unverified"): string {
  if (status === "verified") return "Verified";
  if (status === "partially_verified") return "Partially Verified";
  if (status === "contested") return "Contested";
  return "Unverified";
}

function SectionHeader({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white shadow-sm">
        {index}
      </div>
      <h2 className="text-xl font-bold text-gray-900 md:text-2xl">{title}</h2>
    </div>
  );
}

function IconWrapper({ icon, colorClass = "bg-blue-50 text-blue-600" }: { icon: React.ReactNode; colorClass?: string }) {
  return (
    <div className={`inline-flex items-center justify-center rounded-lg p-2.5 mb-4 ${colorClass}`}>
      {icon}
    </div>
  );
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { id } = await params;
  const story = await getStoryByIdFromContent(id);

  if (!story) notFound();

  const what = story.tldr;
  const why = story.strategicAssessment;
  const who = story.stakeholderImpact.map((item) => `${item.stakeholder}: ${item.impact}`).join(" ");
  const when = story.timeline.map((item) => `${formatDate(item.date)} - ${item.event}`).join(". ");
  const where = story.historicalContext;
  const how = story.situationalAnalysis;

  const westernNarrative = story.claims[0]?.statement ?? story.strategicAssessment;
  const indianNarrative = story.stakeholderImpact[0]?.impact ?? story.tldr;
  const leftNarrative = story.blindSpots[0]?.whyItMatters ?? story.simpleExplanation;
  const centerNarrative = story.situationalAnalysis;
  const rightNarrative = story.strategicAssessment;

  return (
    <div className="w-full bg-white pb-24 text-gray-800">
      <Container className="max-w-[1200px] pt-12 space-y-16">
        
        {/* Header Section */}
        <header className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-8 space-y-6">
            <div className="inline-block rounded-full bg-blue-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
              Research Summary
            </div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 md:text-5xl">
              {story.headline}
            </h1>
            <p className="text-base leading-relaxed text-gray-600 md:text-lg">
              {story.subtitle}
            </p>

            <div className="clean-callout-blue mt-8 p-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 text-blue-600">
                  <Zap size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2 text-sm">Executive Summary</h3>
                  <p className="text-sm leading-relaxed text-blue-800/90">
                    {story.tldr}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="md:col-span-4">
            <div className="clean-card p-6 h-full bg-gray-50/50">
              <h3 className="font-bold text-gray-900 mb-6 text-sm">At a Glance</h3>
              
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="text-blue-500 bg-blue-50 p-2 rounded-md"><Calendar size={16} /></div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Date</p>
                    <p className="text-xs text-gray-600 mt-0.5">{formatDate(story.date)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-blue-500 bg-blue-50 p-2 rounded-md"><Tag size={16} /></div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Domain</p>
                    <p className="text-xs text-gray-600 mt-0.5">{story.category}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-red-500 bg-red-50 p-2 rounded-md"><Activity size={16} /></div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Risk / Confidence</p>
                    <div className="mt-1 inline-block rounded bg-red-100 px-2 py-0.5 text-[10px] font-bold uppercase text-red-700">
                      {Math.round(story.confidence * 100)}% High
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-blue-500 bg-blue-50 p-2 rounded-md"><FileText size={16} /></div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Key Takeaway</p>
                    <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{story.simpleExplanation.substring(0, 80)}...</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </header>

        {/* What Is It? (Situational Analysis - What/Why) */}
        <section>
          <SectionHeader index="1" title="Situational Analysis: What & Why" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <article className="clean-card p-6">
              <IconWrapper icon={<Activity size={20} />} />
              <h3 className="font-bold text-gray-900 text-sm mb-2">Structural Pressure</h3>
              <p className="text-xs leading-relaxed text-gray-600">{what}</p>
            </article>
            <article className="clean-card p-6 md:col-span-2">
              <IconWrapper icon={<Target size={20} />} colorClass="bg-indigo-50 text-indigo-600" />
              <h3 className="font-bold text-gray-900 text-sm mb-2">Strategic Shift</h3>
              <p className="text-xs leading-relaxed text-gray-600">{why}</p>
            </article>
          </div>
        </section>

        {/* 5W1H Details */}
        <section>
          <SectionHeader index="2" title="Core Intelligence Dimensions" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
            <article className="clean-card p-6 flex flex-col items-center text-center">
              <IconWrapper icon={<Search size={20} />} colorClass="bg-rose-50 text-rose-600" />
              <h3 className="font-bold text-gray-900 text-sm mb-2">How</h3>
              <p className="text-xs leading-relaxed text-gray-600">{how}</p>
            </article>
            <article className="clean-card p-6 flex flex-col items-center text-center">
              <IconWrapper icon={<Users size={20} />} colorClass="bg-amber-50 text-amber-600" />
              <h3 className="font-bold text-gray-900 text-sm mb-2">Who</h3>
              <p className="text-xs leading-relaxed text-gray-600">{who}</p>
            </article>
            <article className="clean-card p-6 flex flex-col items-center text-center">
              <IconWrapper icon={<Clock size={20} />} colorClass="bg-emerald-50 text-emerald-600" />
              <h3 className="font-bold text-gray-900 text-sm mb-2">When</h3>
              <p className="text-xs leading-relaxed text-gray-600">{when}</p>
            </article>
            <article className="clean-card p-6 flex flex-col items-center text-center">
              <IconWrapper icon={<Map size={20} />} colorClass="bg-blue-50 text-blue-600" />
              <h3 className="font-bold text-gray-900 text-sm mb-2">Where</h3>
              <p className="text-xs leading-relaxed text-gray-600">{where}</p>
            </article>
          </div>
          
          <div className="clean-callout-red mt-5 p-4 flex items-center gap-3">
            <AlertCircle size={16} className="text-red-600 flex-shrink-0" />
            <p className="text-xs text-red-900 font-medium">
              <span className="font-bold">Bottom Line:</span> The combination of these factors represents a significant structural shift.
            </p>
          </div>
        </section>

        {/* Strategic Assessment */}
        <section>
          <SectionHeader index="3" title="Strategic Assessment & Implications" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <article className="clean-card p-6">
              <h3 className="font-bold text-gray-900 text-sm mb-4 flex items-center gap-2">
                <BrainCircuit size={16} className="text-blue-600" /> Assessment
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">{story.strategicAssessment}</p>
            </article>
            <article className="clean-card p-6">
              <h3 className="font-bold text-gray-900 text-sm mb-4 flex items-center gap-2">
                <BookOpen size={16} className="text-blue-600" /> Historical Context
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">{story.historicalContext}</p>
            </article>
          </div>
          <div className="clean-callout-blue mt-5 p-4 flex items-center gap-3">
             <Shield size={16} className="text-blue-600 flex-shrink-0" />
             <p className="text-xs text-blue-900 font-medium">
              These strategic shifts heavily influence the following narrative perspectives.
             </p>
          </div>
        </section>

        {/* Perspective Matrix */}
        <section>
          <SectionHeader index="4" title="Narrative & Perspective Matrix" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { label: "Western Media", body: westernNarrative, icon: <Map size={16} /> },
              { label: "Indian Media", body: indianNarrative, icon: <Map size={16} /> },
              { label: "Left-Leaning", body: leftNarrative, icon: <Users size={16} /> },
              { label: "Center", body: centerNarrative, icon: <Target size={16} /> },
              { label: "Right-Leaning", body: rightNarrative, icon: <Users size={16} /> }
            ].map((item, idx) => (
              <article key={item.label} className="clean-card p-6">
                <div className="flex flex-col items-center text-center mb-4">
                   <div className="text-blue-500 mb-2">{item.icon}</div>
                   <h3 className="font-bold text-gray-900 text-sm">{item.label}</h3>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-xs text-gray-600">
                     <CheckCircle2 size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
                     <span>{item.body.substring(0, 120)}...</span>
                  </li>
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Blind Spots (Critical Questions) */}
        <section>
          <SectionHeader index="5" title="Critical Risks & Blind Spots" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {story.blindSpots.map((spot) => (
              <article key={spot.risk} className="clean-card p-5 flex items-start gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-50 text-blue-600 font-bold text-sm flex-shrink-0">
                  ?
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">{spot.risk}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{spot.whyItMatters}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Facts vs Claims (Recommendations/Evaluation style) */}
        <section>
          <SectionHeader index="6" title="Verification: Facts vs. Claims" />
          <div className="clean-card p-0 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 border-b md:border-b-0 md:border-r border-gray-100">
                <h3 className="font-bold text-gray-900 text-sm mb-6 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" /> Verified Facts
                </h3>
                <ul className="space-y-4">
                  {story.facts.map((fact) => (
                    <li key={fact.statement} className="flex gap-3 items-start">
                      <div className="mt-0.5 w-4 h-4 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                         <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      </div>
                      <p className="text-xs leading-relaxed text-gray-700">{fact.statement}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8">
                <h3 className="font-bold text-gray-900 text-sm mb-6 flex items-center gap-2">
                  <AlertCircle size={16} className="text-amber-500" /> Claims & Assertions
                </h3>
                <ul className="space-y-4">
                  {story.claims.map((claim) => (
                    <li key={claim.statement} className="flex gap-3 items-start">
                      <div className="mt-0.5 w-4 h-4 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0">
                         <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                      </div>
                      <div>
                        <p className="text-xs leading-relaxed text-gray-700">{claim.statement}</p>
                        <p className="text-[10px] uppercase tracking-wider text-amber-600 font-bold mt-1">
                          {verificationLabel(claim.verificationStatus)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Confidence Assessment (Conclusion) */}
        <section>
          <SectionHeader index="7" title="Conclusion & Assessment" />
          <div className="clean-card p-8 flex flex-col md:flex-row gap-8 items-center bg-gray-50/30">
            <div className="flex-1 space-y-4">
              <p className="text-sm text-gray-700 leading-relaxed">
                {story.confidenceAssessment.rationale}
              </p>
              <div className="clean-callout-amber p-4">
                 <p className="text-xs text-amber-900 font-medium">
                   <strong className="font-bold">Key Uncertainty:</strong> {story.confidenceAssessment.keyUncertainties[0] || "Further developments required for absolute certainty."}
                 </p>
              </div>
            </div>
            
            <div className="w-full md:w-64 flex-shrink-0 clean-card p-6 flex flex-col items-center text-center bg-white">
              <p className="text-xs font-bold text-blue-600 mb-2">Confidence Level</p>
              <p className="text-5xl font-bold text-gray-900 tracking-tight">
                {Math.round(story.confidenceAssessment.score * 100)}%
              </p>
              <p className="text-[10px] text-gray-500 mt-2 uppercase tracking-wide">
                Data: {story.confidenceAssessment.dataQuality}
              </p>
            </div>
          </div>
        </section>

      </Container>
    </div>
  );
}
