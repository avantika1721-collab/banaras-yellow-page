export function Header() {
  return (
    <header className="site-header">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="wrap header-row">
        <a className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            BY
          </span>
          <span className="brand-text">
            <span className="brand-name">Banaras Yellow Page</span>
            <span className="brand-domain">banarasyellowpage.com</span>
          </span>
        </a>
        <a className="btn btn-gold header-cta" href="/list">
          <span className="cta-long">List your business</span>
          <span className="cta-short">List free</span>
        </a>
      </div>
    </header>
  );
}
