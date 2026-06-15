"use client";

import { motion } from "framer-motion";
import { CheckIcon, MicIcon, FlameIcon } from "./Icons";

const HIGHLIGHTS = [
  "Writing scored against the full rubric in 2.4s",
  "Speech reported as content & fluency indicators",
  "Every attempt feeds a living progress ledger",
];

const CRITERIA = [
  { code: "TA", label: "Task Achievement", value: "7.5", pct: 75, flagged: false },
  { code: "CC", label: "Coherence & Cohesion", value: "7.0", pct: 70, flagged: true },
  { code: "LR", label: "Lexical Resource", value: "8.0", pct: 80, flagged: false },
  { code: "GRA", label: "Grammar Range", value: "7.0", pct: 70, flagged: false },
];

const WAVE = [22, 40, 64, 34, 80, 52, 96, 60, 44, 74, 30, 58, 88, 42, 26];

const LEDGER = [
  { task: "Read Aloud", done: 18, total: 1552, pct: 34 },
  { task: "Repeat Sentence", done: 64, total: 880, pct: 62 },
];

const floatHover = {
  whileHover: { y: -8 },
  transition: { type: "spring" as const, stiffness: 260, damping: 18 },
};

export default function BrandIntro() {
  return (
    <section id="about" className="relative z-10 bg-neutral-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-16">
        {/* Left column: text */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 150, damping: 22 }}
          className="flex flex-col items-start text-left"
        >
          <h2 className="flex flex-col items-start font-display text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="bg-flame-amber px-3 pb-1 pt-2.5 leading-[1.2] text-neutral-slate">
              A patient examiner,
            </span>
            <span className="bg-flame-amber px-3 pb-2.5 pt-1 leading-[1.2] text-neutral-slate">
              in your pocket.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-slate">
            At the heart of EduYatra is an automated grading engine that reads a
            writing submission or a spoken response and returns structured,
            rubric-aligned feedback in seconds, scoring against the same criteria
            a human examiner would use. Practice stops feeling like guesswork and
            starts feeling like a calm, steady climb.
          </p>

          <div className="mt-9 flex w-full flex-col gap-4">
            {HIGHLIGHTS.map((h) => (
              <div
                key={h}
                className="flex items-center gap-3.5 rounded-2xl bg-white px-5 py-4 shadow-xl shadow-slate-200/50"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-slate text-neutral-white">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-neutral-slate sm:text-base">
                  {h}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right column: asymmetrical bento grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 140, damping: 22, delay: 0.1 }}
          className="grid grid-cols-2 grid-rows-2 gap-4 sm:gap-5 lg:h-[34rem]"
        >
          {/* Tall card: IELTS 4-criterion grading breakdown */}
          <motion.div
            {...floatHover}
            className="row-span-2 flex flex-col rounded-3xl border border-slate-200/60 bg-white p-6 shadow-xl shadow-slate-200/50"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-neutral-slate/60">
                IELTS Writing
              </span>
              <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-neutral-slate">
                Band 7.5
              </span>
            </div>

            <div className="mt-2 flex items-end gap-1">
              <span className="font-display text-5xl font-bold tracking-tight text-neutral-slate">
                7.5
              </span>
              <span className="mb-1.5 text-xs font-semibold text-neutral-slate/60">
                overall
              </span>
            </div>

            <div className="mt-6 flex flex-1 flex-col justify-center gap-5">
              {CRITERIA.map((c, i) => (
                <div key={c.code}>
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={
                        c.flagged
                          ? "font-bold text-flame-red"
                          : "font-bold text-neutral-slate"
                      }
                    >
                      {c.code}
                      <span
                        className={
                          c.flagged
                            ? "ml-2 font-medium text-flame-red"
                            : "ml-2 font-medium text-neutral-slate/60"
                        }
                      >
                        {c.label}
                      </span>
                    </span>
                    <span
                      className={
                        c.flagged
                          ? "font-bold text-flame-red"
                          : "font-bold text-neutral-slate"
                      }
                    >
                      {c.value}
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: `${c.pct}%` }}
                      viewport={{ once: true }}
                      transition={{
                        type: "spring",
                        stiffness: 120,
                        damping: 20,
                        delay: 0.2 + i * 0.1,
                      }}
                      className={
                        "block h-full rounded-full " +
                        (c.flagged ? "bg-flame-red" : "bg-flame-amber")
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top stacked card: audio waveform */}
          <motion.div
            {...floatHover}
            className="flex flex-col rounded-3xl border border-slate-200/60 bg-white p-5 shadow-xl shadow-slate-200/50"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <MicIcon className="h-4 w-4" />
              </span>
              <span className="text-xs font-bold leading-tight text-neutral-slate">
                Content &amp; Fluency
              </span>
            </div>

            <div className="flex flex-1 items-center justify-between gap-[3px] pt-4">
              {WAVE.map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0.2 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 16,
                    delay: 0.1 + i * 0.03,
                  }}
                  style={{ height: `${h}%` }}
                  className="w-full origin-center rounded-full bg-slateblue"
                />
              ))}
            </div>
          </motion.div>

          {/* Bottom stacked card: progress ledger + streak */}
          <motion.div
            {...floatHover}
            className="flex flex-col rounded-3xl border border-slate-200/60 bg-white p-5 shadow-xl shadow-slate-200/50"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-neutral-slate/60">
                Progress ledger
              </span>
              <span className="flex items-center gap-1 rounded-lg bg-flame-amber px-2.5 py-1 text-xs font-black text-neutral-slate">
                <FlameIcon className="h-3.5 w-3.5" />
                12
              </span>
            </div>

            <div className="mt-auto space-y-3 pt-4">
              {LEDGER.map((row, i) => (
                <div key={row.task}>
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-neutral-slate">{row.task}</span>
                    <span className="font-mono text-neutral-slate/60">
                      {row.done}/{row.total}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: `${row.pct}%` }}
                      viewport={{ once: true }}
                      transition={{
                        type: "spring",
                        stiffness: 120,
                        damping: 20,
                        delay: 0.2 + i * 0.12,
                      }}
                      className="block h-full rounded-full bg-flame-amber"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
