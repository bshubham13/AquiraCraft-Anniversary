import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({
  children,
  ...props
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function BrandGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="14.2"
        cy="21.2"
        r="9.1"
        stroke="currentColor"
        strokeWidth="1.35"
        opacity="0.9"
      />
      <circle
        cx="21.8"
        cy="21.2"
        r="9.1"
        stroke="currentColor"
        strokeWidth="1.35"
        opacity="0.9"
      />
      <path
        d="M18 3.2c.72 3.1 1.9 4.28 5 5-3.1.72-4.28 1.9-5 5-.72-3.1-1.9-4.28-5-5 3.1-.72 4.28-1.9 5-5Z"
        fill="currentColor"
      />
      <circle cx="14.2" cy="21.2" r="9.1" stroke="currentColor" strokeWidth="1.35" opacity="0.28" transform="rotate(180 18 21.2)" />
    </svg>
  );
}

export function BrandMark({
  small = false,
  className = "",
}: {
  small?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`brand${small ? " brand--small" : ""}${className ? ` ${className}` : ""}`}
    >
      <BrandGlyph className="brand__glyph" />
      <span className="brand__name">
        Aquira<em>Craft</em>
      </span>
    </span>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 2.8c.85 4.05 2.35 5.55 6.4 6.4-4.05.85-5.55 2.35-6.4 6.4-.85-4.05-2.35-5.55-6.4-6.4 4.05-.85 5.55-2.35 6.4-6.4Z" />
      <path d="M18.4 15.2c.4 1.9 1.1 2.6 3 3-1.9.4-2.6 1.1-3 3-.4-1.9-1.1-2.6-3-3 1.9-.4 2.6-1.1 3-3Z" />
    </IconBase>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.5 12h15" />
      <path d="m13.5 6 6 6-6 6" />
    </IconBase>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M19.5 12h-15" />
      <path d="m10.5 6-6 6 6 6" />
    </IconBase>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 4.5v15" />
      <path d="m6 13.5 6 6 6-6" />
    </IconBase>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </IconBase>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M8.2 5.8v12.4L18.4 12 8.2 5.8Z" />
    </IconBase>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.2" />
      <path d="M15.5 8.5V6.7a2.2 2.2 0 0 0-2.2-2.2H6.7a2.2 2.2 0 0 0-2.2 2.2v6.6a2.2 2.2 0 0 0 2.2 2.2h1.8" />
    </IconBase>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m4.8 12.6 4.5 4.5L19.4 6.9" />
    </IconBase>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20.4 11.7a8.3 8.3 0 0 1-12.3 7.3L3.6 20.4l1.4-4.4a8.3 8.3 0 1 1 15.4-4.3Z" />
      <path d="M8.5 8.3c.2-.4.4-.4.6-.4h.4c.2 0 .4 0 .5.5l.8 1.9c.1.2.1.4 0 .6l-.6.8c-.2.2-.1.4 0 .6.6 1 1.4 1.8 2.5 2.3.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.9.9c.3.2.4.3.4.5v.6c0 .6-.4 1.1-1 1.4-.5.2-1.1.2-1.7.1-2.9-.6-5.7-3-6.8-5.8-.3-.8-.5-1.6-.3-2.4.1-.4.3-.8.6-1.1Z" />
    </IconBase>
  );
}

export function SoundOnIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.5 9.7h3.2L12 6.1v11.8l-4.3-3.6H4.5a1 1 0 0 1-1-1v-2.6a1 1 0 0 1 1-1Z" />
      <path d="M15.4 9a4.3 4.3 0 0 1 0 6" />
      <path d="M18 6.5a8 8 0 0 1 0 11" />
    </IconBase>
  );
}

export function SoundOffIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.5 9.7h3.2L12 6.1v11.8l-4.3-3.6H4.5a1 1 0 0 1-1-1v-2.6a1 1 0 0 1 1-1Z" />
      <path d="m16 9.5 5 5" />
      <path d="m21 9.5-5 5" />
    </IconBase>
  );
}

export function ReplayIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.8 12a7.2 7.2 0 1 0 2.3-5.3" />
      <path d="M4.5 4.5v4.7h4.7" />
    </IconBase>
  );
}

export function AlertIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.4v5.4" />
      <path d="M12 16.3h.01" />
    </IconBase>
  );
}

export function ExternalIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M13 5h6v6" />
      <path d="M19 5 10 14" />
      <path d="M18 14.5v3.2a2.3 2.3 0 0 1-2.3 2.3H6.3A2.3 2.3 0 0 1 4 17.7V8.3A2.3 2.3 0 0 1 6.3 6h3.2" />
    </IconBase>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2.4" />
      <path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7" />
      <path d="M12 14.4v2" />
    </IconBase>
  );
}
