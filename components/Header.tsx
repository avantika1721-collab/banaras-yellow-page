import { BrandLogo, BrandWordmark } from "@/components/BrandLogo";

export function Header() {
  return (
    <header className="site-header">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="wrap header-row">
        <a className="brand" href="/">
          <BrandLogo className="brand-mark brand-logo-ring" priority />
          <BrandWordmark className="brand-text" />
        </a>
        <a className="btn btn-ink header-cta" href="/list">
          <span className="cta-long">List your business</span>
          <span className="cta-short">List free</span>
        </a>
      </div>
    </header>
  );
}
