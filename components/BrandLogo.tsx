import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  title?: string;
  priority?: boolean;
};

export function BrandLogo({
  className,
  title = "BANARAS YELLOW PAGE",
  priority,
}: BrandLogoProps) {
  return (
    <Image
      src="/brand-logo.png"
      alt={title}
      width={512}
      height={512}
      className={className}
      unoptimized
      priority={priority}
    />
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