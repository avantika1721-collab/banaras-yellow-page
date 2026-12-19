type BrandLogoProps = {
  className?: string;
  size?: number;
  title?: string;
};

/** Shared emblem geometry (48×48) for header, footer, and app/icon.svg */
export function BrandEmblemSvg({ title = "Banaras Yellow Page" }: { title?: string }) {
  return (
  <>
    <title>{title}</title>
    {/* Heritage map-pin badge */}
    <path
      d="M24 2.5c9.94 0 18 8.06 18 18 0 6.8-10.2 17.4-17.25 23.65a1.2 1.2 0 0 1-1.5 0C16.2 37.9 6 27.3 6 20.5c0-9.94 8.06-18 18-18Z"
      fill="#F9CD05"
      stroke="#141414"
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
  <path
      d="M24 6.25c7.87 0 14.25 6.38 14.25 14.25 0 5.05-7.35 13.55-13.05 18.55a.85.85 0 0 1-1.05 0C18.35 33.8 9.75 25.3 9.75 20.5 9.75 12.63 16.13 6.25 24 6.25Z"
      fill="#FFCB05"
      stroke="#141414"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
    {/* Rising sun + rays */}
    <path
      d="M14.5 30.5a9.5 9.5 0 0 1 19 0"
      fill="#FFCB05"
      stroke="#141414"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <circle cx="24" cy="30.5" r="3.15" fill="#F9CD05" stroke="#141414" strokeWidth="0.95" />
    <g stroke="#141414" strokeWidth="1" strokeLinecap="round">
      <path d="M24 22.8V24.6M17.1 24.9l1.25 1.25M30.9 24.9l-1.25 1.25M15.2 29.8l1.55.55M32.8 29.8l-1.55.55" />
    </g>
    {/* Ganga arch */}
    <path
      d="M11.5 33.25c3.8-2.1 8.2-2.1 12.5 0s8.7 2.1 12.5 0"
      fill="none"
      stroke="#141414"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    {/* Ghat steps */}
    <g stroke="#141414" strokeWidth="1.1" strokeLinecap="round">
      <path d="M13 27.5h6M14.5 25.5h6M16 23.5h6" />
    </g>
    {/* Kashi shikhara */}
    <g fill="#141414">
      <path d="M24 9.5 17.75 22.25h12.5L24 9.5Z" />
      <path d="M24 7.75 20.5 14.5h7L24 7.75Z" />
      <rect x="22.35" y="6.15" width="3.3" height="2.1" rx="0.35" />
      <circle cx="24" cy="5.45" r="1.05" fill="#F9CD05" stroke="#141414" strokeWidth="0.75" />
    </g>
    <path
      d="M20.25 22.25h7.5"
      stroke="#141414"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    {/* Directory pin dot */}
    <circle cx="33.5" cy="16" r="2.1" fill="#ffffff" stroke="#141414" strokeWidth="0.95" />
    <circle cx="33.5" cy="16" r="0.75" fill="#141414" />
  </>
  );
}

export function BrandLogo({ className, size = 40, title }: BrandLogoProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <BrandEmblemSvg title={title ?? "Banaras Yellow Page"} />
    </svg>
  );
}

export function BrandWordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="brand-name">BANARAS YELLOW PAGE</span>
      <span className="brand-domain">banarasyellowpage.com</span>
    </span>
  );
}