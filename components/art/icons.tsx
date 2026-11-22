import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const baseProps = (size: number, props: SVGProps<SVGSVGElement>): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
  ...props,
});

export function SawIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M3 15l13-9 4 3-11 9z" fill="var(--tag)" fillOpacity="0.45" />
      <path d="M3 15l3 2 1-2 2 2 1-2 2 2 1-2 2 2" />
      <path d="M16 6l2-2 4 3-2 2" fill="var(--bark)" fillOpacity="0.6" />
      <circle cx="19.5" cy="5.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function RopeIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M5 19c4-4 10-4 14-14" />
      <path d="M8 17l2-3M11.5 14l2-3M15 11l2-3" stroke="var(--ring)" />
      <rect x="3" y="16" width="5" height="5" rx="2.5" fill="var(--tag)" fillOpacity="0.5" />
    </svg>
  );
}

export function StumpIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <ellipse cx="12" cy="8" rx="7" ry="3" fill="var(--ring)" fillOpacity="0.7" />
      <path d="M5 8v8c0 1.5-2 3-3 4h20c-1-1-3-2.5-3-4V8" fill="var(--bark)" fillOpacity="0.4" />
      <path d="M9 11v6M15 11v6" />
    </svg>
  );
}

export function LeafIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 3l4 6h-2.5l3.5 5h-3l4 5H6l4-5H7l3.5-5H8z" fill="var(--moss)" fillOpacity="0.45" />
      <path d="M12 19v3" />
    </svg>
  );
}

export function PhoneIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function EnvelopeIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function ClockIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function HelmetIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M4 14a8 8 0 0 1 16 0v2H4z" fill="var(--moss)" fillOpacity="0.4" />
      <path d="M2 16h20" />
      <path d="M10 6.5v5.5M14 6.5v5.5" />
      <path d="M8 16l2 4h4l2-4" />
    </svg>
  );
}

export function ChipperIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M3 16h12l4-6h2v6h-2" />
      <path d="M4 16V9h7l2 3v4" fill="var(--ring)" fillOpacity="0.5" />
      <path d="M11 9l4-4 2 1-3 3" />
      <circle cx="8" cy="18" r="2.5" fill="var(--bg)" />
      <circle cx="17" cy="18" r="2.5" fill="var(--bg)" />
    </svg>
  );
}

export function LightningIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M13 2L4 13h7l-1 9 10-12h-7z" fill="var(--hivis)" fillOpacity="0.8" />
    </svg>
  );
}

export function CarabinerIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M9 3h4a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z" fill="var(--tag)" fillOpacity="0.5" />
      <rect x="16.5" y="9" width="5" height="6" rx="1.2" fill="var(--ring)" />
    </svg>
  );
}
