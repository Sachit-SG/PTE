type FloatItem = {
  title: string;
  tag: string;
  Thumb: (props: { className?: string }) => JSX.Element;
  pos: string;
  rotate: number;
  delay: number;
};

const CARDS: FloatItem[] = [
  {
    title: "Speaking AI",
    tag: "Live",
    Thumb: SpeakingThumb,
    pos: "left-[5%] top-28 sm:left-[8%] lg:left-[11%]",
    rotate: -6,
    delay: 0.2,
  },
  {
    title: "Band Predictor",
    tag: "7.5",
    Thumb: BandThumb,
    pos: "right-[5%] top-32 sm:right-[8%] lg:right-[12%]",
    rotate: 6,
    delay: 0.28,
  },
  {
    title: "Mock Tests",
    tag: "New",
    Thumb: MockThumb,
    pos: "left-[2%] top-1/2 hidden lg:block",
    rotate: -8,
    delay: 0.36,
  },
  {
    title: "Writing Feedback",
    tag: "2.4s",
    Thumb: WritingThumb,
    pos: "right-[2%] top-[54%] hidden lg:block",
    rotate: 7,
    delay: 0.44,
  },
  {
    title: "Streak Tracker",
    tag: "12d",
    Thumb: StreakThumb,
    pos: "bottom-20 left-[14%] hidden md:block",
    rotate: 5,
    delay: 0.5,
  },
  {
    title: "Vocab Drills",
    tag: "Daily",
    Thumb: VocabThumb,
    pos: "bottom-24 right-[15%] hidden md:block",
    rotate: -5,
    delay: 0.56,
  },
];

function FloatCard({ item }: { item: FloatItem }) {
  return (
    <div
      className={"pointer-events-none absolute z-20 w-40 sm:w-44 " + item.pos}
    >
      <div
        className="animate-float rounded-3xl border border-slate-200/60 bg-white p-3 shadow-xl shadow-slate-200/50"
        style={{
          transform: `rotate(${item.rotate}deg)`,
          animationDelay: `${item.delay}s`,
          animationDuration: `${5 + item.delay * 5}s`,
        }}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-xl">
          <item.Thumb className="absolute inset-0 h-full w-full" />
          <span className="absolute left-2 top-2 z-10 rounded-lg bg-flame-amber px-2 py-0.5 text-[10px] font-black text-neutral-slate shadow-sm">
            {item.tag}
          </span>
        </div>
        <p className="mt-2.5 px-1 pb-0.5 text-sm font-bold text-neutral-slate">
          {item.title}
        </p>
      </div>
    </div>
  );
}

function ArrowGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      className="relative isolate z-0 flex min-h-screen items-center justify-center overflow-x-clip px-4 pb-28 pt-32 sm:pb-32"
    >
      <div className="hero-angled-cut pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#3D348B]" aria-hidden />

        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-[#4a40a3]/40 to-slateblue/80"
          aria-hidden
        />

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <defs>
            <radialGradient id="heroGlow" cx="50%" cy="8%" r="62%">
              <stop offset="0%" stopColor="#8B82DA" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#3D348B" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heroVignette" cx="50%" cy="28%" r="85%">
              <stop offset="55%" stopColor="#2A2363" stopOpacity="0" />
              <stop offset="100%" stopColor="#241E57" stopOpacity="0.45" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill="url(#heroGlow)" />
          <g fill="none" stroke="#FFFFFF">
            {[110, 210, 310, 410, 510, 620, 740, 870, 1010, 1160].map((r, i) => (
              <circle
                key={r}
                cx="600"
                cy="-160"
                r={r}
                strokeWidth={i % 2 === 0 ? 1.4 : 1}
                strokeOpacity={0.1 - i * 0.006}
              />
            ))}
          </g>
          <rect width="1200" height="800" fill="url(#heroVignette)" />
        </svg>

        <div className="absolute left-1/4 top-24 h-56 w-96 -translate-x-1/2 rounded-full bg-slateblue/30 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-48 w-80 translate-x-1/2 rounded-full bg-[#FFC82D]/10 blur-3xl" />

        <div className="absolute left-[16%] top-[40%] h-px w-44 -rotate-45 bg-gradient-to-r from-transparent via-white/45 to-transparent blur-[1px]" />
        <div className="absolute right-[18%] top-[22%] h-px w-36 rotate-45 bg-gradient-to-r from-transparent via-amber-200/45 to-transparent blur-[1px]" />
        <div className="absolute left-[44%] top-[14%] h-px w-28 rotate-12 bg-gradient-to-r from-transparent via-white/40 to-transparent blur-[1px]" />

        <div
          className="absolute inset-0 z-[25] bg-[radial-gradient(ellipse_110%_70%_at_50%_32%,transparent_0%,transparent_48%,rgba(15,23,42,0.22)_82%,rgba(15,23,42,0.38)_100%)]"
          aria-hidden
        />
      </div>

      {CARDS.map((item) => (
        <FloatCard key={item.title} item={item} />
      ))}

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <h1
          className="font-display text-5xl font-bold leading-[1.0] tracking-tight text-white sm:text-7xl lg:text-[5.5rem]"
        >
          Your score is your{" "}
          <span className="relative whitespace-nowrap">
            <span className="relative z-10">boarding pass</span>
            <span className="absolute -inset-x-1 bottom-1.5 -z-0 h-3 rounded-full bg-flame-amber sm:h-4" />
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/85">
          Examiner-grade feedback in seconds for IELTS, PTE, and the Digital SAT,
          plotted on a calm dashboard built from a prediction pool that mirrors
          the real sitting.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#study-tracks"
            aria-label="Start Practicing"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#FFC82D] px-7 py-3.5 text-base font-semibold text-[#0F172A] shadow-brand-yellow outline-none transition-all hover:brightness-105 focus-visible:ring-4 focus-visible:ring-yellow-400/30"
          >
            Start Practicing
            <ArrowGlyph className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#pricing"
            className="rounded-lg px-5 py-3 text-sm font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            See plans
          </a>
        </div>
      </div>
    </section>
  );
}

/* --- Stylized mini-UI thumbnails (geometric, brand-anonymous) --- */

type ThumbProps = { className?: string };

const VELVET = "#3D348B";
const SLATE = "#7678ED";
const SLATE_SOFT = "#9698E8";
const AMBER = "#FFC82D";
const LIGHT = "#ECEBFB";

function SpeakingThumb({ className }: ThumbProps) {
  const bars = [16, 30, 46, 62, 40, 74, 50, 66, 34, 24, 14];
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="spk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SLATE} />
          <stop offset="1" stopColor={VELVET} />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill="url(#spk)" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={18 + i * 12.4}
          y={45 - h / 2}
          width="6"
          height={h}
          rx="3"
          fill={i === 5 ? AMBER : "rgba(255,255,255,0.92)"}
        />
      ))}
    </svg>
  );
}

function BandThumb({ className }: ThumbProps) {
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="bandfill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SLATE} stopOpacity="0.4" />
          <stop offset="1" stopColor={SLATE} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill={LIGHT} />
      {[26, 48, 70].map((y) => (
        <line key={y} x1="14" y1={y} x2="146" y2={y} stroke="#D9D7F4" strokeWidth="1" />
      ))}
      <path d="M16 64 L48 54 L80 58 L112 38 L144 24 L144 78 L16 78 Z" fill="url(#bandfill)" />
      <polyline
        points="16,64 48,54 80,58 112,38 144,24"
        fill="none"
        stroke={VELVET}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="144" cy="24" r="5" fill={AMBER} stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

function MockThumb({ className }: ThumbProps) {
  const rows = [24, 45, 66];
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <rect width="160" height="90" fill={LIGHT} />
      {rows.map((y, i) => (
        <g key={y}>
          <rect
            x="20"
            y={y - 9}
            width="18"
            height="18"
            rx="5"
            fill={i < 2 ? AMBER : "none"}
            stroke={i < 2 ? AMBER : SLATE_SOFT}
            strokeWidth="2"
          />
          {i < 2 && (
            <path
              d={`M24 ${y} l3.5 3.5 L34 ${y - 4}`}
              fill="none"
              stroke="#fff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <rect x="48" y={y - 5} width={i === 1 ? 70 : 92} height="9" rx="4.5" fill={SLATE} opacity="0.55" />
        </g>
      ))}
    </svg>
  );
}

function WritingThumb({ className }: ThumbProps) {
  const lines = [
    { y: 20, w: 118 },
    { y: 36, w: 130 },
    { y: 52, w: 96 },
    { y: 68, w: 74 },
  ];
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <rect width="160" height="90" fill={LIGHT} />
      <rect x="14" y="46" width="104" height="12" rx="6" fill={AMBER} opacity="0.35" />
      {lines.map((l) => (
        <rect key={l.y} x="16" y={l.y} width={l.w} height="6" rx="3" fill={SLATE} opacity="0.6" />
      ))}
      <circle cx="138" cy="68" r="12" fill={AMBER} />
      <path
        d="M132 68 l4 4 7 -8"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StreakThumb({ className }: ThumbProps) {
  const bars = [18, 24, 30, 38, 46, 56, 66];
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="strk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SLATE} />
          <stop offset="1" stopColor={VELVET} />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill="url(#strk)" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={16 + i * 18}
          y={78 - h}
          width="11"
          height={h}
          rx="4"
          fill={i >= 4 ? AMBER : "rgba(255,255,255,0.85)"}
        />
      ))}
      <path
        d="M139 16c1.6 4 4.6 5.6 4.6 9.4a5.2 5.2 0 1 1-9.4 3c.6 1 1.4 1.5 2.3 1.6-1-2.2.5-4.6 2.6-5.8-.3 1.1 0 2.1.8 2.8.6-2 .2-4-.9-5.6Z"
        fill={AMBER}
      />
    </svg>
  );
}

function VocabThumb({ className }: ThumbProps) {
  const tiles = [
    { x: 16, y: 16, c: SLATE },
    { x: 61, y: 16, c: AMBER },
    { x: 106, y: 16, c: SLATE_SOFT },
    { x: 16, y: 50, c: SLATE_SOFT },
    { x: 61, y: 50, c: SLATE },
    { x: 106, y: 50, c: SLATE },
  ];
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <rect width="160" height="90" fill={LIGHT} />
      {tiles.map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={t.y} width="38" height="24" rx="6" fill={t.c} />
          <rect x={t.x + 7} y={t.y + 14} width="24" height="4" rx="2" fill="#fff" opacity="0.8" />
        </g>
      ))}
    </svg>
  );
}
