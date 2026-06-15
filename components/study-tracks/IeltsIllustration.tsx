type Props = { className?: string };

const SLATE = "#7678ED";
const SLATE_SOFT = "#9698E8";
const VELVET = "#3D348B";
const AMBER = "#FFC82D";
const INK = "#0F172A";

/** IELTS: orbital wireframe + band-score ledger (abstract, no photography). */
export default function IeltsIllustration({ className }: Props) {
  return (
    <svg
      viewBox="0 0 520 480"
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="ielts-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor={SLATE_SOFT} stopOpacity="0.25" />
        </linearGradient>
        <radialGradient id="ielts-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={SLATE_SOFT} stopOpacity="0.35" />
          <stop offset="100%" stopColor={SLATE} stopOpacity="0" />
        </radialGradient>
        <filter id="ielts-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="520" height="480" fill="url(#ielts-glow)" />

      {/* Orbital rings */}
      {[140, 175, 210, 245].map((r, i) => (
        <ellipse
          key={r}
          cx="260"
          cy="228"
          rx={r}
          ry={r * 0.38}
          fill="none"
          stroke={SLATE}
          strokeWidth={1.2 + (i % 2)}
          opacity={0.22 - i * 0.03}
          transform="rotate(-12 260 228)"
        />
      ))}

      {/* Isometric wireframe prism */}
      <g transform="translate(260 235)">
        <path
          d="M-95 -55 L0 -115 L95 -55 L95 75 L0 135 L-95 75 Z"
          fill="url(#ielts-face)"
          stroke={SLATE}
          strokeWidth="2"
        />
        <path
          d="M0 -115 L0 135 M-95 -55 L0 15 L95 -55 M-95 75 L0 15 L95 75"
          fill="none"
          stroke={VELVET}
          strokeWidth="1.2"
          opacity="0.35"
        />

        {/* Rubric ledger UI */}
        <rect x="-72" y="-28" width="144" height="108" rx="12" fill="white" stroke={SLATE} strokeWidth="1.5" />
        <text
          x="-58"
          y="-8"
          fontSize="11"
          fontWeight="700"
          fill={INK}
          fontFamily="system-ui, sans-serif"
          opacity="0.55"
        >
          IELTS WRITING
        </text>
        <text x="-58" y="18" fontSize="28" fontWeight="800" fill={INK} fontFamily="system-ui, sans-serif">
          7.5
        </text>
        {[0, 1, 2, 3].map((row) => (
          <g key={row}>
            <rect x="-58" y={30 + row * 16} width="100" height="6" rx="3" fill={SLATE_SOFT} opacity="0.35" />
            <rect
              x="-58"
              y={30 + row * 16}
              width={100 * (0.62 + row * 0.08)}
              height="6"
              rx="3"
              fill={row === 1 ? "#F35B04" : AMBER}
              opacity={row === 1 ? 0.9 : 0.85}
            />
          </g>
        ))}

        {/* Band badge */}
        <circle cx="78" cy="52" r="26" fill={AMBER} filter="url(#ielts-soft)" opacity="0.35" />
        <circle cx="78" cy="52" r="22" fill="white" stroke={AMBER} strokeWidth="2" />
        <text
          x="78"
          y="58"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill={INK}
          fontFamily="system-ui, sans-serif"
        >
          Band
        </text>
      </g>

      {/* Light streaks */}
      <path d="M80 120 L180 90" stroke={SLATE_SOFT} strokeWidth="1.5" opacity="0.4" />
      <path d="M400 340 L300 310" stroke={AMBER} strokeWidth="1.5" opacity="0.45" />
    </svg>
  );
}
