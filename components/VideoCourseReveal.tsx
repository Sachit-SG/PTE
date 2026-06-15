"use client";

import { PlayIcon } from "./Icons";

const LESSONS = [
  { title: "Speaking: Fluency", len: "14:20" },
  { title: "Writing Task 2", len: "22:05" },
  { title: "Reading: Skim & Scan", len: "11:48" },
  { title: "Listening: Maps", len: "09:32" },
];

type Lesson = { title: string; len: string };

function AbstractThumb() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(45deg, rgba(15,23,42,0.03) 1px, transparent 1px)",
          backgroundSize: "28px 28px, 20px 20px",
        }}
      />
      <div className="absolute -right-6 top-1/4 h-24 w-24 rounded-full bg-velvet/8 blur-2xl" />
      <div className="absolute -left-4 bottom-1/4 h-20 w-20 rounded-full bg-slateblue/10 blur-2xl" />
    </div>
  );
}

function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <article
      className="shrink-0 w-[260px] overflow-hidden rounded-3xl border border-slate-200/60 bg-white shadow-xl shadow-slate-200/50 sm:w-[280px] lg:w-[300px]"
    >
      <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-t-3xl bg-slate-100">
        <AbstractThumb />
        <span className="absolute right-2.5 top-2.5 z-10 rounded-lg bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white">
          {lesson.len}
        </span>
        <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-velvet shadow-md shadow-slate-200/80">
          <PlayIcon className="h-5 w-5 translate-x-0.5" />
        </span>
      </div>
      <p className="bg-white px-4 py-3 text-sm font-bold text-slate-900">
        {lesson.title}
      </p>
    </article>
  );
}

function LessonMarquee() {
  const track = [...LESSONS, ...LESSONS];

  return (
    <div className="w-full overflow-hidden">
      <div className="lesson-marquee-track gap-6">
        {track.map((lesson, i) => (
          <LessonCard key={`${lesson.title}-${i}`} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}

export default function VideoCourseReveal() {
  return (
    <section id="video-reveal" className="relative z-10 -mt-20">
      <div className="video-cinema-cut relative overflow-hidden bg-flame-amber pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28">
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-16">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              A full video curriculum, taught by examiners.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Structured HD lessons from certified examiners, sequenced from
              diagnostics through mastery so every module unlocks the practice
              pool that mirrors the real sitting.
            </p>
          </div>
        </div>

        {/* Full-bleed marquee: cards extend past viewport edges */}
        <div className="relative z-10 mt-8 w-full overflow-hidden lg:mt-10">
          <LessonMarquee />
        </div>
      </div>
    </section>
  );
}
