import { useId } from 'react';
import type { ServiceArea } from '../../content/areas';
import { SawnRound } from './sawn-round';

/**
 * Full-width two-layer Pacific Northwest Douglas fir silhouette ridgeline crowning the footer.
 */
export function FirRidgeline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      className={`block h-14 w-full sm:h-20 ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* Distant misty Forest Park ridge */}
      <path
        d="M0 96 L0 58 L28 42 L48 52 L76 24 L98 48 L124 30 L152 54 L182 22 L212 48 L244 26 L278 52 L310 18 L342 46 L378 28 L412 54 L446 20 L482 48 L518 26 L556 56 L592 22 L628 48 L666 28 L704 54 L742 18 L780 48 L818 26 L856 54 L894 22 L932 48 L972 26 L1012 52 L1052 20 L1092 48 L1132 28 L1172 54 L1212 22 L1252 48 L1292 26 L1332 54 L1372 24 L1412 46 L1440 34 L1440 96 Z"
        fill="var(--footer-ridge-far)"
        opacity="0.55"
      />
      {/* Foreground sharp Douglas fir spires merging seamlessly into --footer-bg */}
      <path
        d="M0 96 L0 72 L18 54 L28 64 L44 34 L58 60 L72 46 L92 74 L112 42 L128 62 L146 28 L166 64 L186 48 L208 74 L232 38 L250 62 L268 26 L288 62 L312 44 L336 70 L358 32 L378 60 L402 50 L424 76 L448 36 L466 58 L488 22 L512 60 L538 42 L562 72 L588 34 L610 60 L632 46 L658 74 L684 30 L708 62 L732 40 L758 70 L784 26 L810 62 L836 46 L862 74 L890 36 L914 62 L940 24 L966 62 L992 46 L1018 72 L1046 34 L1072 60 L1098 42 L1124 74 L1152 30 L1178 62 L1204 46 L1232 72 L1260 36 L1286 60 L1312 26 L1338 64 L1366 44 L1392 68 L1416 42 L1440 62 L1440 96 Z"
        fill="var(--footer-bg)"
      />
    </svg>
  );
}

/**
 * Horizontal braided climbing rope divider with locking D-carabiner.
 */
export function RopeDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 26"
      className={`h-5 w-44 text-art-stroke ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* Locking D carabiner on left */}
      <path
        d="M8 5 H22 A8 8 0 0 1 30 13 A8 8 0 0 1 22 21 H8 A4 4 0 0 1 4 17 V9 A4 4 0 0 1 8 5 Z"
        fill="var(--tag)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect x="25" y="9" width="7" height="8" rx="1.5" fill="var(--ring)" stroke="currentColor" strokeWidth="1.6" />
      {/* Braided kernmantle rope */}
      <line x1="33" y1="13" x2="254" y2="13" stroke="var(--ring-light)" strokeWidth="6" strokeLinecap="round" />
      <line x1="33" y1="13" x2="254" y2="13" stroke="var(--primary)" strokeWidth="4" strokeDasharray="6 8" strokeLinecap="round" />
      <line x1="39" y1="13" x2="254" y2="13" stroke="var(--bark)" strokeWidth="2.4" strokeDasharray="3 11" strokeLinecap="round" />
    </svg>
  );
}

/**
 * USGS-inspired Forest Park topographic quadrangle map with elevation contours,
 * Willamette River corridor, St. Johns Bridge gothic-arch glyph, compass rose,
 * mileage scale bar and stamped aluminium area tags placed from content/areas.ts.
 */
export function ForestParkTopoMap({ areaList }: { areaList: readonly ServiceArea[] }) {
  const uid = useId().replace(/:/g, '');
  const hatchId = `topo-hatch-${uid}`;
  const gridId = `topo-grid-${uid}`;

  return (
    <div className="relative overflow-hidden rounded-ui border-2 border-bark bg-surface p-2.5 shadow-sm sm:p-3.5">
      <svg
        viewBox="0 0 660 480"
        className="h-auto w-full text-art-stroke"
        role="img"
        aria-label="Topographic quadrangle map of north and northwest Portland showing Forest Park elevation ridges, the Willamette River, St. Johns Bridge and our nine service neighborhoods."
      >
        <title>Tall Timber Tree Care service area map across north and northwest Portland</title>
        <defs>
          <pattern
            id={hatchId}
            width="9"
            height="9"
            patternTransform="rotate(30)"
            patternUnits="userSpaceOnUse"
          >
            <line x1="0" y1="0" x2="0" y2="9" stroke="var(--moss)" strokeWidth="1.1" strokeOpacity="0.22" />
          </pattern>
          <pattern id={gridId} width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="var(--line)" strokeWidth="0.7" opacity="0.45" />
          </pattern>
        </defs>

        {/* Quadrangle paper field & neatline */}
        <rect x="0" y="0" width="660" height="480" fill="var(--bg)" rx="4" />
        <rect x="14" y="14" width="632" height="452" fill={`url(#${gridId})`} stroke="var(--bark)" strokeWidth="1.4" opacity="0.9" />
        <rect x="18" y="18" width="624" height="444" fill="none" stroke="var(--bark)" strokeWidth="0.6" opacity="0.55" />

        {/* Coordinate tick labels along neatline */}
        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700" letterSpacing="0.08em">
          <text x="26" y="11">45°35&apos;N</text>
          <text x="582" y="11">122°44&apos;W</text>
          <text x="26" y="476">PORTLAND NW QUADRANGLE · OREGON</text>
          <text x="540" y="476">CONTOUR INT 100 FT</text>
        </g>

        {/* Forest Park western ridge timber shading & stepped topographic elevation contours */}
        <path d="M18 18 H318 C264 128, 272 252, 334 462 H18 Z" fill={`url(#${hatchId})`} />
        <g fill="none" stroke="var(--ring)" strokeLinecap="round">
          <path d="M18 76 C104 106, 168 186, 188 308 C198 370, 232 418, 268 462" strokeWidth="1.6" opacity="0.82" />
          <path d="M18 124 C90 152, 148 220, 164 326 C172 384, 200 426, 234 462" strokeWidth="1.2" opacity="0.65" />
          <path d="M18 176 C76 202, 124 260, 136 350 C144 400, 166 432, 192 462" strokeWidth="1.5" opacity="0.78" />
          <path d="M18 238 C64 260, 96 306, 106 382 C112 420, 128 444, 146 462" strokeWidth="1.15" opacity="0.6" />
          <path d="M56 18 C126 86, 194 156, 222 266 C244 352, 278 408, 322 462" strokeWidth="1.5" opacity="0.75" />
          <path d="M142 18 C198 76, 238 142, 266 244 C288 330, 318 394, 368 462" strokeWidth="1.2" opacity="0.62" />
          {/* Eastern peninsula soft elevation rings */}
          <path d="M460 18 C496 74, 548 118, 642 146" strokeWidth="1.1" opacity="0.45" />
          <path d="M510 340 C548 364, 594 396, 642 418" strokeWidth="1.1" opacity="0.45" />
        </g>

        {/* Contour elevation callouts */}
        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
          <text x="86" y="198" transform="rotate(32 86 198)">1,100&apos;</text>
          <text x="166" y="216" transform="rotate(42 166 216)">800&apos;</text>
          <text x="236" y="200" transform="rotate(48 236 200)">400&apos;</text>
        </g>

        {/* Willamette River curving northwest to southeast */}
        <path
          d="M188 18 C224 86, 278 136, 316 198 C360 272, 394 358, 446 462"
          fill="none"
          stroke="var(--river)"
          strokeWidth="48"
          strokeLinecap="butt"
        />
        <path
          d="M188 18 C224 86, 278 136, 316 198 C360 272, 394 358, 446 462"
          fill="none"
          stroke="var(--bark)"
          strokeWidth="1.2"
          strokeDasharray="10 8"
          opacity="0.42"
        />

        {/* St. Johns Bridge gothic-arch two-tower suspension glyph across the river */}
        <g transform="translate(262 146) rotate(-18)" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <line x1="-2" y1="24" x2="76" y2="24" strokeWidth="2.8" />
          {/* Two iconic cathedral-arch steel towers */}
          <path d="M17 31 V6 L22 0 L27 6 V31 M19 18 Q22 12 25 18" fill="var(--moss)" />
          <path d="M47 31 V6 L52 0 L57 6 V31 M49 18 Q52 12 55 18" fill="var(--moss)" />
          {/* Suspension cables & vertical suspenders */}
          <path d="M0 24 Q11 15 22 4 Q37 24 52 4 Q63 15 74 24" fill="none" strokeWidth="1.5" />
          <path d="M11 18 V24 M30 16 V24 M37 19 V24 M44 16 V24 M63 18 V24" strokeWidth="1" opacity="0.7" />
        </g>

        {/* Subtle river & Forest Park ridge typography */}
        <text
          x="346"
          y="302"
          transform="rotate(57 346 302)"
          fill="var(--muted)"
          fontFamily="var(--font-mono)"
          fontSize="10.5"
          fontWeight="700"
          letterSpacing="0.2em"
        >
          WILLAMETTE RIVER
        </text>
        <text
          x="28"
          y="40"
          fill="var(--muted)"
          fontFamily="var(--font-mono)"
          fontSize="10.5"
          fontWeight="700"
          letterSpacing="0.14em"
        >
          FOREST PARK RIDGE · ELEV 1,100 FT
        </text>

        {/* Surveyor's 8-point compass rose */}
        <g transform="translate(600 62)" stroke="currentColor" strokeWidth="1.5">
          <circle cx="0" cy="0" r="22" fill="var(--surface)" />
          <circle cx="0" cy="0" r="17" fill="none" stroke="var(--bark)" strokeWidth="0.9" strokeDasharray="2 2" />
          <path d="M0 -16 L4.5 0 L0 16 L-4.5 0 Z" fill="var(--primary)" />
          <path d="M-14 0 L0 -3.5 L14 0 L0 3.5 Z" fill="var(--ring)" />
          <circle cx="0" cy="0" r="2.5" fill="var(--bg)" />
          <text x="0" y="-25" textAnchor="middle" fill="var(--ink)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" stroke="none">
            N
          </text>
        </g>

        {/* Scale bar bottom-right inside neatline */}
        <g transform="translate(492 430)">
          <rect x="0" y="0" width="60" height="5" fill="var(--ink)" />
          <rect x="60" y="0" width="60" height="5" fill="var(--bg)" stroke="var(--ink)" strokeWidth="1.2" />
          <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
            <text x="0" y="-4">0</text>
            <text x="56" y="-4">1</text>
            <text x="104" y="-4">2 MI</text>
          </g>
        </g>

        {/* Area pins as stamped aluminium tree tags positioned by mapX / mapY */}
        {areaList.map((area, idx) => {
          const cx = Math.round((area.mapX / 100) * 560 + 50);
          const cy = Math.round((area.mapY / 100) * 376 + 52);
          const isYard = area.id === 'cathedral-park';
          const tagWidth = Math.max(84, area.name.length * 7.4 + (isYard ? 32 : 24));
          const tagX = Math.max(24, Math.min(636 - tagWidth, cx - tagWidth / 2));
          return (
            <g key={area.id}>
              {/* Pin drop shadow & dot */}
              <line x1={cx} y1={cy - 18} x2={cx} y2={cy - 10} stroke="currentColor" strokeWidth="1.6" />
              <circle
                cx={cx}
                cy={cy - 19}
                r={isYard ? 6 : 4.2}
                fill={isYard ? 'var(--primary)' : 'var(--moss)'}
                stroke="currentColor"
                strokeWidth="1.8"
              />
              {isYard ? <circle cx={cx} cy={cy - 19} r="2" fill="var(--ring-light)" /> : null}
              {/* Aluminium tree tag */}
              <rect
                x={tagX}
                y={cy - 10}
                width={tagWidth}
                height="24"
                rx="4"
                fill={isYard ? 'var(--primary)' : 'var(--tag)'}
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle cx={tagX + 9} cy={cy + 2} r="2.3" fill="var(--bg)" stroke="currentColor" strokeWidth="1.1" />
              <text
                x={tagX + 17}
                y={cy + 6}
                fill={isYard ? 'var(--on-primary)' : 'var(--on-tag)'}
                fontFamily="var(--font-mono)"
                fontSize="11"
                fontWeight="700"
              >
                {area.name}
              </text>
              <title>{`${idx + 1}. ${area.name}${isYard ? ' (Crew yard landmark)' : ''}`}</title>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Storm scene for /storm/ PageHead:
 * Snapped fir leaning on a wooden fence, diagonal rain squall, lightning bolt,
 * and background utility line with a clear "35 FT KEEP CLEAR" hazard exclusion ring.
 */
export function StormSceneArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 380 220"
      className={`h-auto w-full text-art-stroke ${className}`}
      role="img"
      aria-label="Storm scene showing a snapped Douglas fir leaning against a fence in heavy rain with a power line marked 35 feet keep clear in the background."
    >
      <title>Storm damage and downed power line hazard illustration</title>

      {/* Moody storm sky wash */}
      <rect x="4" y="4" width="372" height="212" rx="6" fill="var(--surface)" opacity="0.55" />

      {/* Storm cloud & lightning */}
      <path
        d="M32 46 C32 28, 54 18, 76 24 C88 10, 124 10, 138 26 C158 22, 178 34, 174 52 H34 Z"
        fill="var(--tag)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M112 40 L92 76 H110 L98 110 L134 68 H114 Z"
        fill="var(--hivis)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Diagonal Pacific Northwest wind-driven rain */}
      <g stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
        <line x1="28" y1="68" x2="14" y2="98" />
        <line x1="62" y1="66" x2="48" y2="96" />
        <line x1="162" y1="54" x2="146" y2="86" />
        <line x1="216" y1="28" x2="198" y2="66" />
        <line x1="264" y1="22" x2="246" y2="60" />
        <line x1="340" y1="30" x2="324" y2="62" />
      </g>

      {/* Background power pole & sagging line with 35 FT KEEP CLEAR ring */}
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <line x1="326" y1="36" x2="326" y2="188" strokeWidth="4" />
        <line x1="298" y1="54" x2="352" y2="54" strokeWidth="3.2" />
        <path d="M300 54 Q252 108 202 126" fill="none" stroke="var(--hivis)" strokeWidth="2.8" strokeDasharray="6 4" />
        <circle cx="250" cy="100" r="28" fill="var(--bg)" fillOpacity="0.82" stroke="var(--hivis)" strokeWidth="2.6" strokeDasharray="5 4" />
        <text
          x="250"
          y="94"
          textAnchor="middle"
          fill="var(--hivis)"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          stroke="none"
        >
          35 FT
        </text>
        <text
          x="250"
          y="104"
          textAnchor="middle"
          fill="var(--hivis)"
          fontSize="8"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          stroke="none"
        >
          KEEP
        </text>
        <text
          x="250"
          y="113"
          textAnchor="middle"
          fill="var(--hivis)"
          fontSize="8"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          stroke="none"
        >
          CLEAR
        </text>
      </g>

      {/* Cedar backyard fence */}
      <g fill="var(--ring)" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
        <rect x="206" y="140" width="16" height="48" />
        <rect x="228" y="144" width="16" height="44" />
        <rect x="250" y="142" width="16" height="46" />
        <rect x="272" y="142" width="16" height="46" />
        <line x1="204" y1="158" x2="290" y2="158" strokeWidth="2.2" />
      </g>

      {/* Snapped fir stump with splintered fibers & leaning trunk */}
      <path d="M40 188 L48 130 L58 140 L66 124 L74 138 L82 188 Z" fill="var(--bark)" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <g transform="translate(68 132) rotate(-13)" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
        <path d="M0 6 L166 28 L162 42 L-4 22 Z" fill="var(--bark)" />
        <path d="M80 12 L116 -22 L130 12 L166 -12 L178 24 L196 46 L142 54 L108 36 Z" fill="var(--primary)" />
        <path d="M98 16 L124 -8 L136 16 L162 2 L170 28 L136 38 Z" fill="var(--moss)" strokeWidth="1.3" />
      </g>

      {/* Ground */}
      <path d="M12 188 H368" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Half-ground SawnRound with spinning carbide stump-grinder wheel, root flare depth
 * below grade line and woodchip spray for /services/#stumps.
 */
export function HalfGroundStumpArt({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const clipId = `stump-left-clip-${uid}`;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 360 250"
        className="h-auto w-full text-art-stroke"
        role="img"
        aria-label="A sawn stump ground halfway down below soil grade with a carbide-tooth stump grinder wheel and woodchip spray."
      >
        <title>Stump grinding below grade with woodchip spray</title>
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width="164" height="250" />
          </clipPath>
        </defs>

        {/* Subsoil zone below grade */}
        <rect x="14" y="172" width="332" height="62" rx="4" fill="var(--surface)" opacity="0.7" />
        <path d="M14 172 H346" stroke="currentColor" strokeWidth="2.2" strokeDasharray="8 6" />
        <text x="182" y="28" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" letterSpacing="0.06em">
          GRIND DEPTH (-6 TO -10 IN)
        </text>
        <path d="M324 172 V214 M318 214 H330" stroke="var(--bark)" strokeWidth="1.8" />
        <text x="314" y="197" textAnchor="end" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          8 IN
        </text>

        {/* Left half: remaining sawn stump with rings visible */}
        <g clipPath={`url(#${clipId})`}>
          <g transform="translate(22 46) scale(0.76)">
            <SawnRound ringCount={6} detailed={false} />
          </g>
        </g>

        {/* Rough chewed vertical cut face */}
        <path
          d="M164 60 L157 84 L168 108 L155 134 L166 158 L159 186 L166 212"
          fill="none"
          stroke="var(--bark-deep)"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Grinder carbide cutter wheel with directional arc */}
        <g transform="translate(216 128)" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
          <circle cx="0" cy="0" r="46" fill="var(--tag)" fillOpacity="0.65" />
          <circle cx="0" cy="0" r="34" fill="none" strokeDasharray="10 7" stroke="var(--bark)" />
          <circle cx="0" cy="0" r="11" fill="var(--bark)" />
          <circle cx="0" cy="0" r="4" fill="var(--ring-light)" />
          {/* Carbide teeth around rim */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
            <rect
              key={deg}
              x="-4.2"
              y="-53"
              width="8.4"
              height="10"
              rx="1.5"
              fill="var(--bark-deep)"
              transform={`rotate(${deg})`}
            />
          ))}
          {/* Hydraulic boom arm */}
          <path d="M10 -5 L114 -48 L120 -31 L14 11 Z" fill="var(--primary)" />
          <line x1="26" y1="-6" x2="104" y2="-38" stroke="var(--ring-light)" strokeWidth="1.6" opacity="0.65" />
        </g>

        {/* Woodchip mulch spray & fill mound */}
        <g fill="var(--ring-light)" stroke="currentColor" strokeWidth="1.5">
          <polygon points="184,186 198,180 194,194" />
          <polygon points="210,196 226,188 224,202" />
          <polygon points="244,186 258,182 254,196" />
          <polygon points="268,168 282,162 280,174" />
          <polygon points="286,192 302,188 296,202" />
          <polygon points="154,204 170,198 166,210" />
          <path d="M164 220 Q238 194 322 222 Z" fill="var(--ring)" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Low felled cedar stump with resting climbing rope coil and woodchips for the Home closing CTA.
 */
export function StumpGroundArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 430 146"
      className={`h-auto w-full max-w-md text-art-stroke ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* Sawdust ground mound */}
      <path d="M12 124 Q142 104 268 118 T418 122 L418 138 L12 138 Z" fill="var(--ring)" fillOpacity="0.34" />
      <path d="M22 128 H408" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.55" />

      {/* Coiled climbing rope resting beside stump */}
      <g transform="translate(88 106)" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="0" cy="14" rx="34" ry="10" fill="none" stroke="var(--ring-light)" strokeWidth="6" />
        <ellipse cx="0" cy="14" rx="34" ry="10" fill="none" stroke="var(--primary)" strokeWidth="3.5" strokeDasharray="6 6" />
        <ellipse cx="0" cy="8" rx="28" ry="8.5" fill="none" stroke="var(--ring-light)" strokeWidth="6" />
        <ellipse cx="0" cy="8" rx="28" ry="8.5" fill="none" stroke="var(--primary)" strokeWidth="3.5" strokeDasharray="6 6" />
      </g>

      {/* Low felled stump */}
      <path
        d="M174 44 L164 110 C152 118, 138 124, 122 128 H344 C328 122, 314 116, 304 108 L294 44 Z"
        fill="var(--bark)"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Top sawn face with warm heartwood rings */}
      <ellipse cx="234" cy="44" rx="61" ry="17" fill="var(--ring-light)" stroke="currentColor" strokeWidth="2.3" />
      <ellipse cx="234" cy="44" rx="46" ry="12" fill="none" stroke="var(--bark)" strokeWidth="1.7" />
      <ellipse cx="234" cy="44" rx="29" ry="7.5" fill="none" stroke="var(--bark)" strokeWidth="1.5" />
      <ellipse cx="234" cy="44" rx="13" ry="3.5" fill="none" stroke="var(--bark-deep)" strokeWidth="1.4" />
      {/* Bark furrows */}
      <path d="M188 68 V112 M214 72 V116 M246 72 V118 M276 68 V112" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.62" />

      {/* Orange felling wedge tucked beside stump */}
      <path d="M326 116 L362 110 L366 122 L326 124 Z" fill="var(--moss)" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />

      {/* Scattered woodchips */}
      <g fill="var(--ring-light)" stroke="currentColor" strokeWidth="1.4">
        <polygon points="36,126 50,120 48,130" />
        <polygon points="376,120 392,114 388,126" />
        <polygon points="396,128 410,124 406,133" />
      </g>
    </svg>
  );
}

/**
 * 404 illustration: fresh stump with growth rings, curled paper notice nailed to the bark reading "404",
 * woodchips, and a felling axe lodged in the round.
 */
export function Felled404Art({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 320"
      className={`h-auto w-full max-w-sm text-art-stroke ${className}`}
      role="img"
      aria-label="A freshly cut tree stump with an axe in the round and a curled paper notice nailed to the bark reading 404."
    >
      <title>404 — felled stump</title>

      {/* Ground shadow & chips */}
      <ellipse cx="180" cy="274" rx="138" ry="22" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8" />

      {/* Stump body */}
      <path
        d="M94 128 L82 248 C68 258, 52 268, 38 274 H316 C300 266, 286 258, 274 246 L262 128 Z"
        fill="var(--bark)"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Bark lines */}
      <path d="M116 164 V250 M240 162 V248 M216 178 V256" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />

      {/* Top cut face with growth rings */}
      <ellipse cx="178" cy="128" rx="85" ry="28" fill="var(--ring-light)" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="178" cy="128" rx="64" ry="20" fill="none" stroke="var(--bark)" strokeWidth="1.8" />
      <ellipse cx="178" cy="128" rx="42" ry="13" fill="none" stroke="var(--bark)" strokeWidth="1.6" />
      <ellipse cx="178" cy="128" rx="20" ry="6" fill="none" stroke="var(--bark-deep)" strokeWidth="1.5" />

      {/* Felling axe wedged into the top round */}
      <g transform="translate(200 116) rotate(14)" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round">
        {/* Hickory handle */}
        <path d="M18 -14 L64 -92 C68 -98, 76 -94, 73 -86 L30 -6 Z" fill="var(--ring)" />
        {/* Steel axe head */}
        <path d="M-8 14 L8 -20 L34 -10 L18 16 Z" fill="var(--tag)" />
      </g>

      {/* Curled paper notice nailed to the front bark reading 404 */}
      <g transform="translate(124 164)" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M0 0 H102 V68 C94 74, 86 76, 80 70 H0 Z" fill="var(--clipboard)" />
        <path d="M80 70 C86 64, 94 64, 102 68" fill="var(--surface)" />
        {/* Nail head */}
        <circle cx="51" cy="11" r="4" fill="var(--tag)" />
        <text
          x="51"
          y="50"
          textAnchor="middle"
          fill="var(--ink)"
          fontFamily="var(--font-mono)"
          fontSize="30"
          fontWeight="700"
          stroke="none"
        >
          404
        </text>
      </g>

      {/* Scattered chips */}
      <g fill="var(--ring-light)" stroke="currentColor" strokeWidth="1.6">
        <polygon points="54,284 72,276 68,290" />
        <polygon points="282,282 300,276 296,290" />
        <polygon points="312,268 326,264 322,276" />
      </g>
    </svg>
  );
}
