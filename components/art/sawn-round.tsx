import { useId } from 'react';

export interface SawnRoundProps {
  /** Number of visible concentric rings (defaults to 7). */
  ringCount?: number;
  /** Zero-based index of the highlighted ring (innermost = 0). */
  highlightedRing?: number | null;
  /** Optional year label printed in a callout badge on the highlighted ring. */
  highlightedYear?: number | null;
  /** Optional click handler when a visitor clicks a ring directly on the cross-section. */
  onSelectRing?: (index: number) => void;
  /** Accessible label when informative; omit to mark decorative. */
  label?: string;
  /** Additional class names for sizing and depth glow. */
  className?: string;
  /** Show radial drying checks, medullary rays and chainsaw kerf detail. */
  detailed?: boolean;
}

/**
 * Generates an organically wavy, slightly eccentric Douglas fir growth ring path
 * around (110, 110) with deterministic wave harmonics per ring index.
 */
function buildOrganicRingPath(radius: number, seed: number): string {
  const cx = 110;
  const cy = 110;
  const steps = 28;
  const points: [number, number][] = [];

  for (let i = 0; i < steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const wave1 = Math.sin(angle * 3 + seed * 1.4) * (radius * 0.032);
    const wave2 = Math.cos(angle * 5 - seed * 0.9) * (radius * 0.018);
    const eccentricity = 1 + Math.cos(angle - 0.7) * 0.035;
    const r = radius * eccentricity + wave1 + wave2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r * 0.96;
    points.push([Number(x.toFixed(1)), Number(y.toFixed(1))]);
  }

  const parts: string[] = [];
  for (let i = 0; i < points.length; i++) {
    const curr = points[i];
    const next = points[(i + 1) % points.length];
    const midX = ((curr[0] + next[0]) / 2).toFixed(1);
    const midY = ((curr[1] + next[1]) / 2).toFixed(1);
    if (i === 0) {
      const prev = points[points.length - 1];
      const startX = ((prev[0] + curr[0]) / 2).toFixed(1);
      const startY = ((prev[1] + curr[1]) / 2).toFixed(1);
      parts.push(`M ${startX} ${startY}`);
    }
    parts.push(`Q ${curr[0]} ${curr[1]} ${midX} ${midY}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

/**
 * Signature visual motif: a sawn Pacific Northwest Douglas fir cross-section with
 * deeply fissured bark rim, woodcut hatching, sapwood-to-heartwood warmth, organic
 * growth rings, medullary rays, drying checks and a chainsaw kerf notch.
 */
export function SawnRound({
  ringCount = 7,
  highlightedRing = null,
  highlightedYear = null,
  onSelectRing,
  label,
  className = 'w-full h-auto',
  detailed = true,
}: SawnRoundProps) {
  const uid = useId().replace(/:/g, '');
  const hatchId = `bark-hatch-${uid}`;
  const woodGradId = `wood-grad-${uid}`;
  const barkGradId = `bark-grad-${uid}`;

  const count = Math.max(3, Math.min(ringCount, 9));
  const minR = 16;
  const maxR = 76;

  const rings = Array.from({ length: count }, (_, idx) => {
    const t = count === 1 ? 1 : idx / (count - 1);
    const radius = minR + t * (maxR - minR);
    return {
      idx,
      radius,
      d: buildOrganicRingPath(radius, idx + 1),
    };
  });

  const activeRing = highlightedRing !== null ? rings[highlightedRing] : null;
  const beadAngle = -Math.PI * 0.24;
  const beadX = activeRing ? 110 + Math.cos(beadAngle) * activeRing.radius : 110;
  const beadY = activeRing ? 110 + Math.sin(beadAngle) * activeRing.radius * 0.96 : 110;

  return (
    <svg
      viewBox="0 0 220 220"
      className={`sawn-round-glow text-art-stroke ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {label ? <title>{label}</title> : null}
      <defs>
        <pattern
          id={hatchId}
          width="7"
          height="7"
          patternTransform="rotate(32)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--bark-deep)" strokeWidth="1.4" strokeOpacity="0.45" />
        </pattern>
        <radialGradient id={woodGradId} cx="46%" cy="44%" r="58%">
          <stop offset="0%" stopColor="var(--ring)" />
          <stop offset="48%" stopColor="var(--ring-light)" />
          <stop offset="86%" stopColor="var(--ring)" />
          <stop offset="100%" stopColor="var(--bark)" stopOpacity="0.88" />
        </radialGradient>
        <linearGradient id={barkGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--bark)" />
          <stop offset="100%" stopColor="var(--bark-deep)" />
        </linearGradient>
      </defs>

      {/* Subtle warm rim halo behind bark for crisp dark-mode separation */}
      <path
        d="M112 10 C147 8, 180 23, 198 51 C212 74, 214 107, 206 135 L171 128 L197 155 C182 186, 150 208, 112 210 C72 212, 37 192, 19 159 C5 132, 7 95, 18 67 C32 32, 69 12, 112 10 Z"
        fill="none"
        stroke="var(--art-rim)"
        strokeWidth="3"
      />

      {/* Outer irregular Douglas fir bark rim with chainsaw kerf notch at bottom-right */}
      <path
        d="M112 12 C132 10, 150 15, 166 23 L172 20 C183 29, 192 40, 198 53 C206 67, 210 86, 209 105 L212 114 C210 122, 208 129, 205 135 L170 128 L196 154 C189 169, 178 182, 164 192 L159 190 C145 201, 129 207, 112 208 C92 209, 72 204, 55 194 L52 197 C38 187, 27 174, 20 158 C13 144, 10 128, 11 112 L8 105 C10 91, 14 78, 20 66 C28 48, 42 33, 60 24 L65 26 C79 17, 95 13, 112 12 Z"
        fill={`url(#${barkGradId})`}
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M112 12 C132 10, 150 15, 166 23 L172 20 C183 29, 192 40, 198 53 C206 67, 210 86, 209 105 L212 114 C210 122, 208 129, 205 135 L170 128 L196 154 C189 169, 178 182, 164 192 L159 190 C145 201, 129 207, 112 208 C92 209, 72 204, 55 194 L52 197 C38 187, 27 174, 20 158 C13 144, 10 128, 11 112 L8 105 C10 91, 14 78, 20 66 C28 48, 42 33, 60 24 L65 26 C79 17, 95 13, 112 12 Z"
        fill={`url(#${hatchId})`}
      />

      {/* Inner sapwood / heartwood sawn face */}
      <path
        d="M111 24 C142 23, 169 36, 184 61 C195 80, 197 105, 191 129 L163 124 L184 147 C170 174, 143 193, 111 195 C77 197, 46 179, 32 151 C21 128, 22 97, 32 73 C44 43, 74 26, 111 24 Z"
        fill={`url(#${woodGradId})`}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle inner heartwood blush */}
      <circle cx="110" cy="110" r="46" fill="var(--bark)" fillOpacity="0.09" />

      {/* Organic concentric growth rings */}
      {rings.map(({ idx, d }) => {
        const isHighlighted = highlightedRing === idx;
        return (
          <g key={idx}>
            <path
              d={d}
              fill="none"
              stroke={isHighlighted ? 'var(--primary)' : 'var(--bark-deep)'}
              strokeWidth={isHighlighted ? 4.4 : idx % 3 === 0 ? 2 : 1.35}
              strokeDasharray={isHighlighted ? undefined : idx % 2 === 0 ? '48 4 22 3' : '32 3 56 4'}
              strokeLinecap="round"
              opacity={highlightedRing !== null && !isHighlighted ? 0.48 : 0.9}
            />
            {onSelectRing ? (
              <path
                d={d}
                fill="none"
                stroke="transparent"
                strokeWidth="12"
                className="cursor-pointer"
                onClick={() => onSelectRing(idx)}
              />
            ) : null}
          </g>
        );
      })}

      {/* Fine woodcut radial drying checks & bark fissures */}
      {detailed ? (
        <g stroke="var(--bark-deep)" strokeLinecap="round">
          <path d="M110 110 L76 68" strokeWidth="1.9" opacity="0.82" />
          <path d="M110 110 L96 174" strokeWidth="1.7" opacity="0.78" />
          <path d="M110 110 L149 87" strokeWidth="1.5" opacity="0.72" />
          {/* Subtle outer bark cracks */}
          <path d="M35 94 L49 99 M143 32 L139 46 M60 179 L69 166 M174 72 L162 79" strokeWidth="1.4" opacity="0.62" />
          {/* Medullary rays */}
          <path d="M110 110 L110 42 M110 110 L46 118 M110 110 L152 156" strokeWidth="0.9" strokeDasharray="3 5" opacity="0.32" />
        </g>
      ) : null}

      {/* Pith centre */}
      <circle cx="110" cy="110" r="4" fill="var(--bark-deep)" />
      <circle cx="109.2" cy="109.2" r="1.4" fill="var(--ring-light)" />

      {/* Highlight indicator pin & year callout when a ring is active */}
      {activeRing ? (
        <g>
          <circle
            cx={beadX}
            cy={beadY}
            r="6.2"
            fill="var(--moss)"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <circle cx={beadX} cy={beadY} r="2.2" fill="var(--on-primary)" />
          {highlightedYear ? (
            <g transform={`translate(${Math.min(156, Math.max(24, beadX - 30))} ${Math.max(16, beadY - 26)})`}>
              <rect
                x="0"
                y="0"
                width="48"
                height="20"
                rx="4"
                fill="var(--primary)"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <text
                x="24"
                y="13.5"
                textAnchor="middle"
                fill="var(--on-primary)"
                fontFamily="var(--font-mono)"
                fontSize="11"
                fontWeight="700"
              >
                {highlightedYear}
              </text>
            </g>
          ) : null}
        </g>
      ) : null}
    </svg>
  );
}
