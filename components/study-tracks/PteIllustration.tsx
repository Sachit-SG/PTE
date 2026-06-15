type Props = { className?: string };

const SLATE = "#7678ED";
const SLATE_SOFT = "#9698E8";
const AMBER = "#FFC82D";
const INK = "#0F172A";

/** PTE: speaking fluency orb + integrated waveform panel. */
export default function PteIllustration({ className }: Props) {
  const bars = [36, 58, 82, 48, 96, 62, 108, 54, 42, 74, 88, 50];
  return (
    <svg
      viewBox="0 0 520 480"
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="pte-glow" cx="42%" cy="48%" r="50%">
          <stop offset="0%" stopColor={AMBER} stopOpacity="0.28" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pte-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={SLATE_SOFT} stopOpacity="0.12" />
        </linearGradient>
      </defs>

      <rect width="520" height="480" fill="url(#pte-glow)" />

      {/* Wireframe arcs */}
      <ellipse
        cx="260"
        cy="250"
        rx="200"
        ry="78"
        fill="none"
        stroke={SLATE}
        strokeWidth="1.5"
        opacity="0.2"
        transform="rotate(-8 260 250)"
      />
      <ellipse
        cx="260"
        cy="250"
        rx="160"
        ry="62"
        fill="none"
        stroke={SLATE_SOFT}
        strokeWidth="1"
        opacity="0.28"
        transform="rotate(-8 260 250)"
      />

      <g transform="translate(260 248)">
        {/* Floating waveform panel */}
        <rect
          x="-130"
          y="-95"
          width="260"
          height="150"
          rx="22"
          fill="url(#pte-panel)"
          stroke={AMBER}
          strokeWidth="2"
        />
        <g transform="translate(-108 -62)">
          {bars.map((h, i) => (
            <rect
              key={i}
              x={i * 18}
              y={100 - h}
              width="11"
              height={h}
              rx="5.5"
              fill={i % 4 === 0 ? AMBER : SLATE}
              opacity={i % 4 === 0 ? 0.92 : 0.45}
            />
          ))}
        </g>

        {/* Mic orb */}
        <circle cx="-88" cy="18" r="34" fill={AMBER} opacity="0.18" />
        <circle cx="-88" cy="18" r="26" fill="white" stroke={AMBER} strokeWidth="2" />
        <rect x="-98" y="2" width="20" height="28" rx="10" fill={SLATE} opacity="0.85" />
        <path d="M-88 34 L-88 48 M-98 48 L-78 48" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />

        {/* Fluency curve */}
        <path
          d="M-108 18 Q-88 -8 -68 18 T-28 18"
          fill="none"
          stroke={AMBER}
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Isometric base ring */}
        <ellipse cx="0" cy="108" rx="120" ry="36" fill="none" stroke={SLATE} strokeWidth="1.5" opacity="0.35" />
        <path
          d="M-70 88 L0 58 L70 88 L70 128 L0 158 L-70 128 Z"
          fill="none"
          stroke={SLATE_SOFT}
          strokeWidth="1.5"
          opacity="0.4"
        />

        {/* Live tag */}
        <rect x="52" y="-118" width="52" height="22" rx="11" fill={AMBER} />
        <text
          x="74"
          y="-103"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fill={INK}
          fontFamily="system-ui, sans-serif"
        >
          LIVE
        </text>
      </g>
    </svg>
  );
}
