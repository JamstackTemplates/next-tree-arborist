import { useId } from 'react';
import { SawnRound } from './sawn-round';

/**
 * Hero illustration "Top-down":
 * WPA / Pacific Northwest woodcut poster composition showing:
 * - Layered misty Forest Park Douglas fir ridgelines in three depth planes
 * - Towering furrowed Douglas fir trunk with root flares rising past the upper edge
 * - Multi-layered sweeping Pacific Northwest conifer boughs with pine shadow undersides & fir cones
 * - Certified arborist climber in helmet, visor, harness and climbing spikes on a kernmantle rope
 * - Friction pulley block lowering a rigged conifer bough
 * - Ground crew brush chipper discharging chips onto a sawdust mound
 * - Signature SawnRound resting cleanly against the root flare
 */
export function HeroTopDownArt({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const hatchId = `hero-hatch-${uid}`;
  const mistId = `hero-mist-${uid}`;
  const skyId = `hero-sky-${uid}`;
  const trunkGradId = `hero-trunk-${uid}`;

  return (
    <div className={`relative select-none ${className}`}>
      {/* Mobile cropped wrapper so the fir, climber and sawn round fit cleanly in the 390px first screen */}
      <div className="max-h-[280px] overflow-hidden sm:max-h-none sm:overflow-visible">
        <svg
          viewBox="0 0 560 610"
          className="-mt-4 h-auto w-full overflow-visible text-art-stroke sm:mt-0"
          role="img"
          aria-label="A certified arborist climbing a tall Pacific Northwest Douglas fir above Forest Park, lowering a rigged bough beside a brush chipper and a sawn timber round."
        >
          <title>Tall Timber climber working in a tall Douglas fir above Forest Park</title>
          <defs>
            <pattern
              id={hatchId}
              width="6"
              height="6"
              patternTransform="rotate(28)"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="0" x2="0" y2="6" stroke="var(--bark-deep)" strokeWidth="1.2" strokeOpacity="0.38" />
            </pattern>
            <radialGradient id={skyId} cx="58%" cy="40%" r="54%">
              <stop offset="0%" stopColor="var(--ring)" stopOpacity="0.22" />
              <stop offset="65%" stopColor="var(--moss)" stopOpacity="0.06" />
              <stop offset="100%" stopColor="var(--bg)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={mistId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--canopy-mist)" stopOpacity="0.05" />
              <stop offset="100%" stopColor="var(--canopy-mist)" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id={trunkGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--bark-deep)" />
              <stop offset="32%" stopColor="var(--bark)" />
              <stop offset="76%" stopColor="var(--bark)" />
              <stop offset="100%" stopColor="var(--bark-deep)" />
            </linearGradient>
          </defs>

          {/* Subtle clearing halo & topographic elevation rings framing the scene */}
          <circle cx="305" cy="270" r="245" fill={`url(#${skyId})`} />
          <g fill="none" stroke="var(--ring)" strokeWidth="1.15" opacity="0.32">
            <path d="M36 184 C100 132, 190 112, 272 118" strokeDasharray="6 6" />
            <path d="M18 250 C96 206, 178 192, 260 198" />
            <path d="M402 110 C458 124, 508 158, 548 206" strokeDasharray="6 6" />
          </g>

          {/* Distant Forest Park misty mountain ridgelines (3 depth planes) */}
          <path
            d="M16 446 L40 412 L54 426 L78 386 L98 416 L116 392 L144 432 L170 388 L192 418 L220 374 L248 416 L276 386 L304 426 L334 380 L364 422 L396 376 L426 416 L458 370 L488 410 L516 382 L544 416 L544 548 L16 548 Z"
            fill="var(--canopy-far)"
            opacity="0.72"
          />
          <rect x="16" y="400" width="528" height="125" fill={`url(#${mistId})`} />
          <path
            d="M16 486 L46 446 L68 470 L98 426 L128 468 L162 430 L194 472 L230 426 L264 466 L302 430 L338 470 L376 424 L414 464 L452 422 L490 462 L522 434 L544 456 L544 554 L16 554 Z"
            fill="var(--canopy-mid)"
          />

          {/* Framed woodcut ground contour & sawdust yard */}
          <path
            d="M18 544 Q152 522 294 538 T542 534 L542 574 Q420 584 282 578 T18 572 Z"
            fill="var(--surface)"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Subtle woodcut soil contour lines */}
          <path
            d="M44 556 Q162 544 272 556 M346 558 Q442 550 524 556"
            fill="none"
            stroke="var(--bark)"
            strokeWidth="1.2"
            opacity="0.45"
          />

          {/* Tall old-growth Douglas fir trunk with buttressed root flares */}
          <path
            d="M286 -16 L282 184 L274 374 L262 510 C254 532, 240 544, 224 548 L374 548 C358 542, 344 530, 336 508 L326 374 L320 184 L318 -16 Z"
            fill={`url(#${trunkGradId})`}
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M286 -16 L282 184 L274 374 L262 510 C254 532, 240 544, 224 548 L374 548 C358 542, 344 530, 336 508 L326 374 L320 184 L318 -16 Z"
            fill={`url(#${hatchId})`}
          />
          {/* Deep Douglas fir bark plates & vertical furrows */}
          <g stroke="currentColor" strokeLinecap="round" opacity="0.62">
            <path d="M292 14 L290 126 M288 158 L285 294 M282 328 L278 468 M274 494 L256 540" strokeWidth="1.7" />
            <path d="M303 28 L302 152 M301 190 L300 338 M298 378 L296 522" strokeWidth="1.5" />
            <path d="M312 10 L314 148 M316 196 L320 352 M324 396 L332 516 L346 540" strokeWidth="1.7" />
          </g>
          {/* Warm highlight ridge along left bark edge for dark-mode clarity */}
          <path
            d="M288 4 L283 220 L275 410"
            fill="none"
            stroke="var(--ring)"
            strokeWidth="1.4"
            opacity="0.38"
            strokeLinecap="round"
          />

          {/* Layered feathered Pacific Northwest Douglas fir boughs (shadow underside + pine mid + moss tips) */}
          <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Upper-left sweeping conifer bough */}
            <path
              d="M284 48 C252 60, 212 64, 166 56 L182 68 C156 68, 134 62, 114 48 C130 74, 154 88, 186 92 L160 100 C186 112, 216 116, 246 110 L232 118 C252 122, 270 118, 282 108 Z"
              fill="var(--canopy-deep)"
            />
            <path
              d="M284 44 C250 54, 206 54, 152 38 C170 58, 194 68, 224 72 C192 78, 158 78, 128 66 C158 92, 202 102, 244 96 C258 94, 272 90, 283 84 Z"
              fill="var(--primary)"
            />
            <path
              d="M278 46 C244 54, 204 52, 162 40 C182 54, 208 60, 240 60 C256 60, 270 56, 280 52 Z"
              fill="var(--moss)"
              strokeWidth="1.3"
            />

            {/* Upper-right sweeping conifer bough bleeding past frame */}
            <path
              d="M318 32 C358 48, 412 52, 472 40 L452 58 C482 58, 512 50, 536 32 C516 64, 486 84, 444 90 L476 98 C444 114, 404 120, 362 112 L378 122 C354 126, 334 120, 319 108 Z"
              fill="var(--canopy-deep)"
            />
            <path
              d="M318 28 C362 42, 420 40, 494 18 C472 46, 442 64, 398 70 C438 78, 478 78, 518 64 C482 96, 424 106, 366 96 C348 93, 332 88, 319 82 Z"
              fill="var(--primary)"
            />
            <path
              d="M322 32 C366 42, 422 40, 486 22 C460 44, 424 54, 378 54 C354 54, 336 48, 322 42 Z"
              fill="var(--moss)"
              strokeWidth="1.3"
            />

            {/* Mid-left conifer bough */}
            <path
              d="M281 144 C240 164, 188 168, 130 156 L152 172 C124 174, 98 166, 76 148 C98 180, 132 198, 174 202 L144 212 C180 226, 224 228, 278 210 Z"
              fill="var(--canopy-deep)"
            />
            <path
              d="M281 138 C236 156, 178 154, 114 134 C138 164, 174 178, 218 182 C182 190, 146 190, 112 178 C150 206, 206 212, 279 194 Z"
              fill="var(--primary)"
            />
            <path
              d="M278 140 C236 156, 184 152, 128 136 C156 158, 194 166, 236 164 C254 163, 268 158, 279 152 Z"
              fill="var(--moss)"
              strokeWidth="1.3"
            />

            {/* Mid-right conifer bough */}
            <path
              d="M321 134 C372 154, 434 156, 502 138 L478 160 C508 160, 536 150, 554 132 C534 168, 500 192, 452 198 L488 208 C448 228, 392 232, 322 210 Z"
              fill="var(--canopy-deep)"
            />
            <path
              d="M321 128 C374 148, 440 144, 522 118 C496 152, 458 172, 408 178 C448 188, 490 186, 530 172 C490 206, 424 214, 322 196 Z"
              fill="var(--primary)"
            />
            <path
              d="M324 132 C376 148, 438 144, 510 122 C480 148, 438 160, 386 160 C358 160, 338 152, 324 144 Z"
              fill="var(--moss)"
              strokeWidth="1.3"
            />

            {/* Lower-right sweeping bough */}
            <path
              d="M324 252 C372 272, 430 274, 488 256 L468 276 C496 278, 520 270, 536 256 C514 290, 480 310, 436 314 L466 324 C430 340, 382 342, 326 322 Z"
              fill="var(--canopy-deep)"
            />
            <path
              d="M324 246 C374 264, 436 262, 506 238 C482 272, 446 290, 398 296 C434 306, 470 304, 504 292 C466 322, 404 328, 326 310 Z"
              fill="var(--moss)"
            />

            {/* Hanging Douglas fir cones */}
            <g fill="var(--bark)" strokeWidth="1.4">
              <ellipse cx="192" cy="108" rx="4.5" ry="7.5" transform="rotate(8 192 108)" />
              <ellipse cx="428" cy="110" rx="4.5" ry="7.5" transform="rotate(-10 428 110)" />
              <ellipse cx="456" cy="216" rx="4.5" ry="7.5" transform="rotate(-6 456 216)" />
              <ellipse cx="394" cy="332" rx="4.5" ry="7.5" transform="rotate(6 394 332)" />
            </g>
          </g>

          {/* Rigging friction pulley block strapped to the trunk */}
          <g stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
            <path d="M276 208 C294 204, 314 205, 326 212" fill="none" stroke="var(--ring)" strokeWidth="4" />
            <rect x="256" y="198" width="18" height="26" rx="5" fill="var(--tag)" />
            <circle cx="265" cy="211" r="5" fill="var(--bark)" />
            <circle cx="265" cy="211" r="1.8" fill="var(--ring-light)" />
          </g>

          {/* Lowering rigging line */}
          <path
            d="M258 212 C230 250, 184 294, 158 346"
            fill="none"
            stroke="var(--ring-light)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M258 212 C230 250, 184 294, 158 346"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />

          {/* Rigged cut conifer bough being lowered safely on a sling */}
          <g transform="translate(68 332) rotate(-13)" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
            {/* Cut branch wood with pale sawn butt */}
            <path d="M4 34 L138 14 L142 25 L8 44 Z" fill="var(--bark)" />
            <ellipse cx="140" cy="19.5" rx="3.2" ry="6" fill="var(--ring-light)" />
            {/* Layered needles */}
            <path
              d="M12 30 C-4 12, 18 -6, 44 6 C66 -12, 102 -6, 124 14 C94 24, 52 34, 12 30 Z"
              fill="var(--primary)"
            />
            <path
              d="M24 24 C18 10, 40 2, 62 12 C82 2, 106 6, 118 16 C92 22, 56 28, 24 24 Z"
              fill="var(--moss)"
              strokeWidth="1.3"
            />
            <path d="M40 38 C64 56, 98 54, 120 30" fill="var(--canopy-deep)" />
            {/* Rigging sling choke */}
            <path d="M74 10 L78 36" stroke="var(--ring-light)" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M74 10 L78 36" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 3" />
          </g>

          {/* Braided kernmantle climbing rope from high anchor down to ground */}
          <path
            d="M298 92 C276 144, 248 206, 240 278 C234 338, 246 426, 250 538"
            fill="none"
            stroke="var(--ring-light)"
            strokeWidth="5.4"
            strokeLinecap="round"
          />
          <path
            d="M298 92 C276 144, 248 206, 240 278 C234 338, 246 426, 250 538"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3.2"
            strokeDasharray="6 7"
            strokeLinecap="round"
          />
          <path
            d="M298 92 C276 144, 248 206, 240 278 C234 338, 246 426, 250 538"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="2 11"
            opacity="0.65"
          />

          {/* Certified arborist climber braced against the fir trunk */}
          <g transform="translate(212 238)" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            {/* Steel-core hi-vis flip-line lanyard hugging the trunk */}
            <path d="M36 46 C66 40, 96 42, 118 52" fill="none" stroke="var(--hivis)" strokeWidth="3.4" />
            <path d="M36 46 C66 40, 96 42, 118 52" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 6" />
            {/* Climbing boots with steel gaffs braced into bark */}
            <path d="M36 76 L62 66 L69 77 L40 88 Z" fill="var(--bark-deep)" />
            <path d="M62 72 L70 76" stroke="var(--tag)" strokeWidth="2.4" />
            <path d="M26 90 L52 85 L57 95 L28 100 Z" fill="var(--bark-deep)" />
            <path d="M51 90 L59 93" stroke="var(--tag)" strokeWidth="2.4" />
            {/* Chainsaw-protective trousers */}
            <path d="M22 52 L48 69 L39 80 L14 64 Z" fill="var(--primary)" />
            <path d="M16 64 L36 88 L26 96 L8 72 Z" fill="var(--canopy-deep)" />
            {/* Climbing saddle & D-ring gear loops */}
            <rect x="8" y="42" width="30" height="14" rx="4.5" fill="var(--bark)" />
            <circle cx="15" cy="55" r="3.2" fill="var(--tag)" />
            <circle cx="25" cy="55" r="3.2" fill="var(--ring-light)" />
            <circle cx="35" cy="52" r="3.2" fill="var(--tag)" />
            {/* Field work jacket */}
            <path d="M12 19 L36 21 L39 46 L10 46 Z" fill="var(--surface-raised)" />
            <path d="M24 20 L25 46" stroke="var(--muted)" strokeWidth="1.4" />
            {/* Arms positioning rigging/lanyard */}
            <path d="M33 25 L58 34 L55 43 L30 35 Z" fill="var(--surface-raised)" />
            <circle cx="58" cy="39" r="3.5" fill="var(--ring)" />
            <path d="M14 26 L26 40 L20 46 L6 32 Z" fill="var(--surface)" />
            {/* Climbing helmet with visor & ear defender */}
            <path d="M15 15 C15 3, 36 3, 38 15 L42 18 H13 Z" fill="var(--moss)" />
            <path d="M33 14 L42 18 L39 22 L31 19 Z" fill="var(--tag)" strokeWidth="1.5" />
            <circle cx="22" cy="18" r="4.2" fill="var(--bark)" />
            <circle cx="22" cy="18" r="1.8" fill="var(--tag)" strokeWidth="1.2" />
          </g>

          {/* Parked brush chipper, woodchip discharge arc & sawdust mound */}
          <g transform="translate(370 470)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Layered woodchip mound */}
            <path d="M-30 72 Q12 34 56 72 Z" fill="var(--ring)" />
            <path d="M-16 72 Q12 44 42 72 Z" fill="var(--ring-light)" opacity="0.65" />
            <path d="M-22 72 Q12 40 46 72 Z" fill={`url(#${hatchId})`} />
            {/* Discharge chute */}
            <path d="M50 40 L74 8 L88 14 L64 42 Z" fill="var(--tag)" />
            <path d="M74 8 L60 2" strokeWidth="2.4" />
            {/* Chip spray arc */}
            <g fill="var(--ring-light)" stroke="none">
              <circle cx="48" cy="14" r="2.2" />
              <circle cx="38" cy="22" r="2.6" />
              <circle cx="28" cy="30" r="2.2" />
              <circle cx="18" cy="40" r="2.4" />
            </g>
            {/* Chipper body & infeed hopper */}
            <path d="M40 40 H108 L134 24 V60 H40 Z" fill="var(--primary)" />
            <rect x="48" y="45" width="44" height="10" rx="2" fill="var(--surface)" />
            <line x1="56" y1="50" x2="84" y2="50" strokeWidth="1.4" opacity="0.65" />
            {/* Tongue hitch */}
            <path d="M134 54 H158" strokeWidth="2.6" />
            <circle cx="160" cy="54" r="3" fill="var(--tag)" />
            {/* Dual tires */}
            <circle cx="64" cy="64" r="12" fill="var(--bark-deep)" />
            <circle cx="64" cy="64" r="5" fill="var(--tag)" />
            <circle cx="108" cy="64" r="12" fill="var(--bark-deep)" />
            <circle cx="108" cy="64" r="5" fill="var(--tag)" />
          </g>

          {/* Small sword ferns & scattered chips on forest floor */}
          <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M214 546 C206 534, 194 528, 182 530 M214 546 C214 532, 222 522, 232 522" fill="none" stroke="var(--moss)" strokeWidth="2.2" />
            <polygon points="188,556 200,552 196,561" fill="var(--ring-light)" />
            <polygon points="214,564 226,558 228,567" fill="var(--ring)" />
            <polygon points="354,558 366,553 362,563" fill="var(--ring-light)" />
          </g>
        </svg>
      </div>

      {/* Signature SawnRound resting cleanly against the lower-left root flare */}
      <div className="pointer-events-none absolute -bottom-5 right-1 w-28 sm:-bottom-10 sm:-left-10 sm:right-auto sm:w-44 lg:w-52">
        <SawnRound ringCount={7} detailed />
      </div>
    </div>
  );
}
