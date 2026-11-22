import { useId } from 'react';
import type { BranchGroupId } from '../../content/pruning-cuts';

/**
 * Bigleaf maple beside a Portland bungalow roofline, with four named branch groups
 * (`inner`, `lower`, `upper-ends`, `dead`) that highlight cleanly when selected in the Pruning Cut Planner.
 */
export function PruningTreeArt({
  activeGroups,
  showAllLabels = false,
  describedById,
}: {
  activeGroups: readonly BranchGroupId[];
  showAllLabels?: boolean;
  describedById?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const hatchId = `prune-hatch-${uid}`;
  const isActive = (group: BranchGroupId) => activeGroups.includes(group);

  return (
    <svg
      viewBox="0 0 480 420"
      className="h-auto w-full text-art-stroke"
      role="img"
      aria-label="Diagram of a deciduous bigleaf maple next to a house roofline showing inner, lower, upper outer tips and deadwood pruning zones."
      aria-describedby={describedById}
    >
      <title>Pruning cut zones on a mature deciduous tree next to a house</title>
      <defs>
        <pattern
          id={hatchId}
          width="7"
          height="7"
          patternTransform="rotate(30)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--bark)" strokeWidth="1" strokeOpacity="0.22" />
        </pattern>
      </defs>

      {/* Technical paper grid backdrop */}
      <rect x="0" y="0" width="480" height="420" rx="4" fill="var(--bg)" />

      {/* Ground line */}
      <path d="M12 386 H468 V410 H12 Z" fill="var(--surface)" />
      <path d="M12 386 H468" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />

      {/* Portland craftsman bungalow roofline on right side (clearance reference) */}
      <g stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
        <polygon points="322,238 408,184 468,226 468,238" fill="var(--bark)" />
        <rect x="334" y="238" width="130" height="148" fill="var(--surface)" />
        {/* Lap siding lines */}
        <path d="M334 260 H464 M334 282 H464 M334 304 H464 M334 326 H464 M334 348 H464" stroke="var(--line)" strokeWidth="1" />
        {/* Multi-pane bungalow window */}
        <rect x="358" y="266" width="42" height="46" rx="2" fill="var(--bg)" />
        <path d="M379 266 V312 M358 289 H400" strokeWidth="1.6" />
        {/* Timber door */}
        <rect x="416" y="308" width="34" height="78" fill="var(--ring)" />
        <circle cx="424" cy="348" r="2.2" fill="currentColor" />
        {/* Vertical roof-drip clearance guide */}
        <line x1="320" y1="238" x2="320" y2="386" stroke="var(--muted)" strokeWidth="1.4" strokeDasharray="4 4" />
      </g>

      {/* Base foliage canopy silhouette */}
      <path
        d="M84 246 C36 226, 30 164, 62 124 C74 72, 134 38, 198 44 C264 38, 326 76, 344 134 C374 166, 368 228, 322 252 C284 268, 250 264, 218 258 C176 266, 126 266, 84 246 Z"
        fill="var(--surface)"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M84 246 C36 226, 30 164, 62 124 C74 72, 134 38, 198 44 C264 38, 326 76, 344 134 C374 166, 368 228, 322 252 C284 268, 250 264, 218 258 C176 266, 126 266, 84 246 Z"
        fill={`url(#${hatchId})`}
      />

      {/* Main trunk & primary scaffold limbs */}
      <path
        d="M170 386 C180 332, 184 286, 184 230 C162 204, 132 184, 108 168 L116 158 C144 176, 168 194, 188 214 L196 140 L210 140 L216 210 C244 190, 272 174, 298 162 L304 174 C276 188, 248 206, 222 232 C222 286, 226 334, 238 386 Z"
        fill="var(--bark)"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M196 254 V366 M210 268 V360" stroke="currentColor" strokeWidth="1.4" opacity="0.55" strokeLinecap="round" />

      {/* BRANCH GROUP: upper-ends (Crown reduction) */}
      <g
        id="branch-upper-ends"
        data-active={isActive('upper-ends') ? 'true' : 'false'}
        stroke={isActive('upper-ends') ? 'currentColor' : 'var(--bark)'}
        strokeWidth={isActive('upper-ends') ? 2.4 : 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M112 72 C136 38, 180 30, 216 40 C252 34, 300 50, 324 88 C302 98, 276 92, 252 84 C216 74, 168 74, 112 72 Z"
          fill={isActive('upper-ends') ? 'var(--moss)' : 'var(--primary)'}
          fillOpacity={isActive('upper-ends') ? 0.92 : 0.2}
        />
        <path
          d="M54 140 C58 106, 84 82, 112 78 C114 106, 102 134, 82 152 Z"
          fill={isActive('upper-ends') ? 'var(--moss)' : 'var(--primary)'}
          fillOpacity={isActive('upper-ends') ? 0.92 : 0.2}
        />
        <path
          d="M326 94 C354 114, 368 148, 358 182 C336 172, 322 146, 316 116 Z"
          fill={isActive('upper-ends') ? 'var(--moss)' : 'var(--primary)'}
          fillOpacity={isActive('upper-ends') ? 0.92 : 0.2}
        />
        {isActive('upper-ends') ? (
          <path d="M98 88 Q204 66 326 98" fill="none" stroke="var(--ink)" strokeWidth="2.4" strokeDasharray="7 5" />
        ) : null}
      </g>

      {/* BRANCH GROUP: inner (Crown thinning) */}
      <g
        id="branch-inner"
        data-active={isActive('inner') ? 'true' : 'false'}
        stroke={isActive('inner') ? 'currentColor' : 'var(--bark)'}
        strokeWidth={isActive('inner') ? 2.4 : 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse
          cx="152"
          cy="142"
          rx="34"
          ry="24"
          fill={isActive('inner') ? 'var(--moss)' : 'var(--primary)'}
          fillOpacity={isActive('inner') ? 0.92 : 0.2}
        />
        <ellipse
          cx="222"
          cy="126"
          rx="38"
          ry="26"
          fill={isActive('inner') ? 'var(--moss)' : 'var(--primary)'}
          fillOpacity={isActive('inner') ? 0.92 : 0.2}
        />
        <ellipse
          cx="274"
          cy="160"
          rx="30"
          ry="22"
          fill={isActive('inner') ? 'var(--moss)' : 'var(--primary)'}
          fillOpacity={isActive('inner') ? 0.92 : 0.2}
        />
        <path d="M140 144 L172 136 M206 124 L244 134 M262 158 L292 152" />
      </g>

      {/* BRANCH GROUP: lower (Crown lift & clearance) */}
      <g
        id="branch-lower"
        data-active={isActive('lower') ? 'true' : 'false'}
        stroke={isActive('lower') ? 'currentColor' : 'var(--bark)'}
        strokeWidth={isActive('lower') ? 2.4 : 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M222 238 C264 234, 304 228, 344 234 C332 256, 294 266, 250 260 C236 258, 224 252, 222 238 Z"
          fill={isActive('lower') ? 'var(--moss)' : 'var(--primary)'}
          fillOpacity={isActive('lower') ? 0.94 : 0.22}
        />
        <path
          d="M182 246 C140 242, 98 236, 68 244 C78 264, 118 272, 162 264 C172 262, 180 256, 182 246 Z"
          fill={isActive('lower') ? 'var(--moss)' : 'var(--primary)'}
          fillOpacity={isActive('lower') ? 0.94 : 0.22}
        />
        {isActive('lower') ? (
          <g>
            <path d="M52 276 H344" fill="none" stroke="var(--ink)" strokeWidth="2.4" strokeDasharray="7 5" />
            <text x="64" y="293" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700" stroke="none">
              CLEARANCE LINE (ROOF &amp; WALKWAY)
            </text>
          </g>
        ) : null}
      </g>

      {/* BRANCH GROUP: dead (Deadwood removal) */}
      <g
        id="branch-dead"
        data-active={isActive('dead') ? 'true' : 'false'}
        stroke={isActive('dead') ? 'var(--moss)' : 'var(--bark-deep)'}
        strokeWidth={isActive('dead') ? 5.2 : 3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M186 206 L132 216 L114 232" fill="none" />
        <path d="M132 216 L124 202" fill="none" />
        <path d="M214 176 L264 198 L288 214" fill="none" />
        <path d="M264 198 L278 188" fill="none" />
        {isActive('dead') ? (
          <>
            <circle cx="132" cy="216" r="7.5" fill="var(--moss)" stroke="currentColor" strokeWidth="2" />
            <circle cx="264" cy="198" r="7.5" fill="var(--moss)" stroke="currentColor" strokeWidth="2" />
          </>
        ) : null}
      </g>

      {/* Static labels shown when JS is disabled or requested */}
      {showAllLabels ? (
        <g fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" fill="var(--on-tag)">
          <rect x="150" y="12" width="108" height="20" rx="4" fill="var(--tag)" stroke="currentColor" strokeWidth="1.4" />
          <text x="204" y="26" textAnchor="middle">UPPER TIPS</text>

          <rect x="166" y="102" width="84" height="20" rx="4" fill="var(--tag)" stroke="currentColor" strokeWidth="1.4" />
          <text x="208" y="116" textAnchor="middle">INNER</text>

          <rect x="242" y="274" width="84" height="20" rx="4" fill="var(--tag)" stroke="currentColor" strokeWidth="1.4" />
          <text x="284" y="288" textAnchor="middle">LOWER</text>

          <rect x="44" y="198" width="90" height="20" rx="4" fill="var(--tag)" stroke="currentColor" strokeWidth="1.4" />
          <text x="89" y="212" textAnchor="middle">DEADWOOD</text>
        </g>
      ) : null}
    </svg>
  );
}
