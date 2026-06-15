type Props = { className?: string };

const SLATE = "#7678ED";
const SLATE_SOFT = "#9698E8";
const ORANGE = "#FFC82D";
const RED = "#F35B04";
const INK = "#0F172A";

/** Duolingo: adaptive module stack in isometric perspective. */
export default function DuolingoIllustration({ className }: Props) {
  const modules = [
    { x: -118, y: -72, w: 96, h: 72, level: "A1", rot: -6 },
    { x: -8, y: -98, w: 112, h: 88, level: "B2", rot: 4 },
    { x: 108, y: -58, w: 88, h: 68, level: "C1", rot: -5 },
    { x: -88, y: 42, w: 104, h: 76, level: "ADAPT", rot: 5 },
    { x: 28, y: 68, w: 128, h: 80, level: "CERT", rot: -4 },
  ];
  return (
    <svg
      viewBox="0 0 520 480"
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="det-glow" cx="55%" cy="50%" r="55%">
          <stop offset="0%" stopColor={ORANGE} stopOpacity="0.22" />
          <stop offset="100%" stopColor={ORANGE} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="det-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={SLATE_SOFT} stopOpacity="0.15" />
        </linearGradient>
      </defs>

      <rect width="520" height="480" fill="url(#det-glow)" />

      {/* Grid floor */}
      <g transform="translate(260 320)" opacity="0.25">
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <line
            key={`h${i}`}
            x1={i * 40 - 120}
            y1={-80}
            x2={i * 40 + 80}
            y2={40}
            stroke={SLATE}
            strokeWidth="1"
          />
        ))}
        {[-2, -1, 0, 1, 2].map((j) => (
          <line
            key={`v${j}`}
            x1={-120}
            y1={j * 28}
            x2={120}
            y2={j * 28 - 60}
            stroke={SLATE}
            strokeWidth="1"
          />
        ))}
      </g>

      <g transform="translate(260 240)">
        {modules.map((m, i) => {
          const cx = m.x + m.w / 2;
          const cy = m.y + m.h / 2;
          const stroke = i % 2 === 0 ? ORANGE : SLATE;
          return (
            <g key={i} transform={`rotate(${m.rot} ${cx} ${cy})`}>
              <rect
                x={m.x}
                y={m.y}
                width={m.w}
                height={m.h}
                rx="14"
                fill="url(#det-card)"
                stroke={stroke}
                strokeWidth="2"
              />
              <rect
                x={m.x + 12}
                y={m.y + 14}
                width={m.w - 24}
                height="7"
                rx="3.5"
                fill={ORANGE}
                opacity="0.35"
              />
              <rect
                x={m.x + 12}
                y={m.y + 28}
                width={m.w - 36}
                height="7"
                rx="3.5"
                fill={SLATE}
                opacity="0.3"
              />
              <rect
                x={m.x + 12}
                y={m.y + 42}
                width={m.w - 48}
                height="7"
                rx="3.5"
                fill={SLATE_SOFT}
                opacity="0.35"
              />
              <text
                x={m.x + 16}
                y={m.y + m.h - 12}
                fontSize="9"
                fontWeight="800"
                fill={INK}
                fontFamily="ui-monospace, monospace"
                opacity="0.55"
              >
                {m.level}
              </text>
            </g>
          );
        })}

        {/* Adaptive arrow core */}
        <circle cx="0" cy="0" r="30" fill={ORANGE} opacity="0.2" />
        <circle cx="0" cy="0" r="22" fill="white" stroke={RED} strokeWidth="2" />
        <path d="M-8 -6 L10 0 L-8 6 Z" fill={RED} />
        <path
          d="M-28 -28 L28 28 M28 -28 L-28 28"
          stroke={SLATE_SOFT}
          strokeWidth="1"
          opacity="0.35"
        />
      </g>
    </svg>
  );
}
