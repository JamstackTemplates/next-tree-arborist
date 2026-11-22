import { useId } from 'react';
import type { Credential, CrewMember } from '../../content/crew';

const patchBg: Record<Credential['patchColour'], { fill: string; ink: string }> = {
  primary: { fill: 'var(--primary)', ink: 'var(--on-primary)' },
  moss: { fill: 'var(--moss)', ink: '#0E1611' },
  bark: { fill: 'var(--bark)', ink: 'var(--on-bark)' },
  ring: { fill: 'var(--ring)', ink: '#1C2620' },
  tag: { fill: 'var(--tag)', ink: 'var(--on-tag)' },
};

function PatchEmblem({ id, ink }: { id: string; ink: string }) {
  switch (id) {
    case 'certified-arborist':
      return (
        <g stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 15l8 11h-5l7 9h-6l5 7H31l5-7h-6l7-9h-5z" />
          <path d="M40 42v7" />
          <circle cx="55" cy="24" r="3" />
          <path d="M55 27v11M51 32l8-2" />
        </g>
      );
    case 'tree-worker-climber':
      return (
        <g stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M27 32a13 13 0 0 1 26 0v3H27z" />
          <path d="M24 35h32" />
          <path d="M31 40c5 6 13 6 18 0" />
          <path d="M40 19v10" />
        </g>
      );
    case 'traq':
      return (
        <g stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 18v28M44 18v28" />
          <circle cx="40" cy="31" r="10" fill={ink} fillOpacity="0.14" />
          <path d="M47 38l9 9" strokeWidth="2.8" />
        </g>
      );
    case 'aerial-rescue':
      return (
        <g stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M36 20h8v8h8v8h-8v8h-8v-8h-8v-8h8z" />
          <circle cx="40" cy="32" r="17" strokeDasharray="4 4" />
        </g>
      );
    case 'chainsaw-safety':
    default:
      return (
        <g stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="26" width="40" height="12" rx="6" />
          <path d="M26 26l2-4M34 26l2-4M42 26l2-4M50 26l2-4" />
          <path d="M28 38l-2 4M36 38l-2 4M44 38l-2 4M52 38l-2 4" />
          <circle cx="28" cy="32" r="2.2" fill={ink} />
          <circle cx="52" cy="32" r="2.2" fill={ink} />
        </g>
      );
  }
}

/**
 * Embroidered-twill credential patch with merrowed outer edge, dashed inner stitching,
 * shape silhouette and crisp arborist emblem.
 */
export function CredentialPatch({
  credential,
  size = 'md',
}: {
  credential: Credential;
  size?: 'sm' | 'md' | 'lg';
}) {
  const uid = useId().replace(/:/g, '');
  const twillId = `twill-${uid}`;
  const { fill, ink } = patchBg[credential.patchColour];
  const dims = size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-24 h-24' : 'w-18 h-18';

  const outerShape =
    credential.patchShape === 'shield' ? (
      <>
        <path
          d="M12 10 H68 V42 C68 58 54 68 40 74 C26 68 12 58 12 42 Z"
          fill={fill}
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 10 H68 V42 C68 58 54 68 40 74 C26 68 12 58 12 42 Z"
          fill={`url(#${twillId})`}
        />
        <path
          d="M17 15 H63 V41 C63 54 51 63 40 68 C29 63 17 54 17 41 Z"
          fill="none"
          stroke={ink}
          strokeWidth="1.5"
          strokeDasharray="3.2 2.8"
          opacity="0.85"
        />
      </>
    ) : credential.patchShape === 'hex' ? (
      <>
        <polygon
          points="40,6 70,22 70,58 40,74 10,58 10,22"
          fill={fill}
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <polygon points="40,6 70,22 70,58 40,74 10,58 10,22" fill={`url(#${twillId})`} />
        <polygon
          points="40,12 64,25 64,55 40,68 16,55 16,25"
          fill="none"
          stroke={ink}
          strokeWidth="1.5"
          strokeDasharray="3.2 2.8"
          opacity="0.85"
        />
      </>
    ) : (
      <>
        <circle cx="40" cy="40" r="34" fill={fill} stroke="currentColor" strokeWidth="2.8" />
        <circle cx="40" cy="40" r="34" fill={`url(#${twillId})`} />
        <circle
          cx="40"
          cy="40"
          r="28.5"
          fill="none"
          stroke={ink}
          strokeWidth="1.5"
          strokeDasharray="3.2 2.8"
          opacity="0.85"
        />
      </>
    );

  return (
    <svg
      viewBox="0 0 80 80"
      className={`shrink-0 text-art-stroke drop-shadow-xs ${dims}`}
      role="img"
      aria-label={`${credential.name} (${credential.code})`}
    >
      <title>{credential.name}</title>
      <defs>
        <pattern id={twillId} width="5" height="5" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="5" stroke={ink} strokeWidth="0.9" strokeOpacity="0.1" />
        </pattern>
      </defs>
      {outerShape}
      <g transform="translate(0 -7) scale(0.75)" style={{ transformOrigin: '40px 32px' }}>
        <PatchEmblem id={credential.id} ink={ink} />
      </g>
      <text
        x="40"
        y="57"
        textAnchor="middle"
        fill={ink}
        fontSize="8.5"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        letterSpacing="0.06em"
      >
        {credential.code}
      </text>
    </svg>
  );
}

const helmetFill: Record<CrewMember['helmetTone'], string> = {
  primary: 'var(--primary)',
  moss: 'var(--moss)',
  ring: 'var(--ring)',
  tag: 'var(--tag)',
};

/**
 * Side-view arborist climbing helmet with ventilated crown ridge, mesh visor shield,
 * articulated ear defenders, chin strap buckle and sewn-on credential patches.
 */
export function ClimbingHelmet({
  member,
  memberCredentials,
  compact = false,
}: {
  member: CrewMember;
  memberCredentials: readonly Credential[];
  compact?: boolean;
}) {
  const shellFill = helmetFill[member.helmetTone];
  return (
    <div className={`flex flex-col items-center ${compact ? 'gap-2.5' : 'gap-4'}`}>
      <svg
        viewBox="0 0 220 156"
        className={`h-auto text-art-stroke ${compact ? 'w-40' : 'w-56 sm:w-64'}`}
        role="img"
        aria-label={`${member.name}'s climbing helmet`}
      >
        <title>{`${member.name}'s climbing helmet`}</title>

        {/* Helmet shell dome with top highlight catch */}
        <path
          d="M32 94 C32 39, 74 15, 122 17 C167 19, 195 45, 197 86 L209 94 C209 101, 199 105, 184 105 H32 Z"
          fill={shellFill}
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M52 54 C72 28, 114 21, 152 31"
          fill="none"
          stroke="var(--on-primary)"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.22"
        />
        {/* Crown vent slots */}
        <path
          d="M66 36 C96 24, 134 24, 162 42"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="10 7"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Protective mesh visor shield */}
        <path
          d="M174 84 L209 94 C206 111, 190 123, 166 123 L161 96 Z"
          fill="var(--surface-raised)"
          fillOpacity="0.86"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M172 98 L198 105 M170 108 L192 114" stroke="var(--muted)" strokeWidth="1.2" opacity="0.6" />
        {/* Headlamp retainer clips */}
        <rect x="42" y="75" width="12" height="19" rx="3" fill="var(--bark)" stroke="currentColor" strokeWidth="2" />
        <rect x="155" y="76" width="14" height="16" rx="3" fill="var(--bark)" stroke="currentColor" strokeWidth="2" />
        {/* Articulated ear defender arm & muff */}
        <path d="M98 76 V96" stroke="currentColor" strokeWidth="3.8" />
        <circle cx="98" cy="76" r="4.5" fill="var(--tag)" stroke="currentColor" strokeWidth="1.8" />
        <ellipse
          cx="98"
          cy="113"
          rx="23"
          ry="24"
          fill="var(--bark)"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <ellipse
          cx="98"
          cy="113"
          rx="13"
          ry="14.5"
          fill="var(--tag)"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <ellipse cx="95" cy="110" rx="5" ry="6" fill="var(--surface-raised)" opacity="0.35" />
        {/* Y-chin strap & quick-release buckle */}
        <path
          d="M62 105 L92 143 L134 105"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="85" y="137" width="16" height="9" rx="2.5" fill="var(--ring-light)" stroke="currentColor" strokeWidth="1.8" />
        {/* Stamped initial medallion on helmet shell */}
        <circle cx="132" cy="59" r="14.5" fill="var(--surface-raised)" stroke="currentColor" strokeWidth="2" />
        <text
          x="132"
          y="64"
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          {member.name
            .split(' ')
            .map(part => part[0])
            .join('')}
        </text>
      </svg>

      {/* Sewn-on credential patches */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {memberCredentials.map(cred => (
          <CredentialPatch key={cred.id} credential={cred} size={compact ? 'sm' : 'md'} />
        ))}
      </div>
    </div>
  );
}
