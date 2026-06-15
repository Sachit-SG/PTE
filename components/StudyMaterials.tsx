"use client";

import { motion } from "framer-motion";
import IeltsIllustration from "@/components/study-tracks/IeltsIllustration";
import PteIllustration from "@/components/study-tracks/PteIllustration";
import DuolingoIllustration from "@/components/study-tracks/DuolingoIllustration";

type Track = {
  index: string;
  title: string;
  copy: string;
  tags: string[];
  surface: string;
  Visual: (props: { className?: string }) => JSX.Element;
};

const TRACKS: Track[] = [
  {
    index: "01",
    title: "IELTS Academic",
    copy: "Mirror the live sitting across Writing, Speaking, Reading, and Listening inside one automated grading core that scores essays against examiner-weighted rubrics, returns sentence-level rewrite suggestions in under three seconds, and assembles full mock tests straight from the prediction pool so every practice hour maps to a measurable band trajectory rather than vague guesswork.",
    tags: ["DECIMAL SCORING", "4 CRITERIA", "HYBRID PIPELINE"],
    surface: "bg-indigo-50",
    Visual: IeltsIllustration,
  },
  {
    index: "02",
    title: "PTE Academic",
    copy: "Train the integrated speaking and writing tasks the PTE engine rewards through the same hybrid pipeline, where spoken responses are transcribed, segmented, and scored for content and oral fluency while written items receive rubric-aligned structure feedback, giving you a calibrated retry target on every attempt instead of a generic score without direction.",
    tags: ["INTEGRATED TASKS", "FLUENCY METRICS", "REAL-TIME SCORING"],
    surface: "bg-[#FFF8E6]",
    Visual: PteIllustration,
  },
  {
    index: "03",
    title: "Duolingo English Test",
    copy: "Practice the adaptive, computer-delivered Duolingo English Test with module-based drills that adjust difficulty as you perform, timed sets that build the reflexes the format quietly rewards, and instant automated feedback on literacy and comprehension items so mobile-first learners can certify progress from any district without waiting days for human review.",
    tags: ["ADAPTIVE MODULES", "CERTIFIED RESULTS", "MOBILE-READY"],
    surface: "bg-[#FFE8D6]",
    Visual: DuolingoIllustration,
  },
];

function FeatureTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-900 sm:text-xs">
      {tags.map((tag, i) => (
        <span key={tag} className="flex items-center gap-2">
          {i > 0 ? (
            <span className="text-slate-400" aria-hidden>&#9632;</span>
          ) : null}
          <span>{tag}</span>
        </span>
      ))}
    </div>
  );
}

export default function StudyMaterials() {
  return (
    <section
      id="study-tracks"
      className="scroll-mt-28 border-y border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-16">
        <h2 className="reveal-on-scroll font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
          Three tracks, one
          <span className="ml-2 bg-flame-amber px-3 pb-1 pt-2.5 leading-[1.2] text-neutral-slate sm:ml-3">
            calm engine.
          </span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-900 sm:text-lg">
          Pick the exam that opens your door. Each track shares the same
          automated grading core, so the feedback always feels familiar.
        </p>

        <div className="relative mt-10 lg:mt-12">
          {TRACKS.map((track, i) => (
            <div
              key={track.title}
              className="sticky top-28 pb-8 lg:top-32 lg:pb-10"
              style={{ zIndex: i + 1 }}
            >
              <motion.article
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  type: "spring",
                  stiffness: 130,
                  damping: 24,
                  delay: i * 0.05,
                }}
                className={
                  "grid min-h-[380px] overflow-hidden rounded-3xl shadow-xl shadow-slate-200/50 sm:min-h-[420px] lg:grid-cols-2 lg:min-h-[480px] " +
                  track.surface
                }
              >
                <div className="flex items-center justify-center px-6 py-8 sm:px-10 lg:px-12 lg:py-10">
                  <track.Visual className="h-auto w-full max-h-[240px] max-w-[400px] sm:max-h-[280px] lg:max-h-[340px] lg:max-w-[460px]" />
                </div>

                <div className="flex min-h-[240px] flex-col border-t border-slate-900/10 px-6 py-8 sm:px-10 lg:min-h-0 lg:border-l lg:border-t-0 lg:px-12 lg:py-10">
                  <p className="font-mono text-xs font-semibold tracking-wide text-slateblue sm:text-sm">
                    {track.index} / 03
                  </p>

                  <h3 className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:mt-8">
                    {track.title}
                  </h3>

                  <p className="mt-5 max-w-xl text-sm leading-[1.75] text-slate-900 sm:text-base lg:mt-6">
                    {track.copy}
                  </p>

                  <div className="mt-auto pt-8 lg:pt-10">
                    <FeatureTags tags={track.tags} />
                  </div>
                </div>
              </motion.article>
            </div>
          ))}
          {/* Scroll runway: lets card 03 finish stacking before the next section enters */}
          <div
            className="h-[min(22rem,38vh)] shrink-0"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
