import { BrandLogo } from "@/components/BrandLogo";
import { HUBS, searchCategories } from "@/lib/catalog";
import { DESK_PHONE_DISPLAY, DESK_TEL, DESK_WHATSAPP } from "@/lib/links";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <div className="footer-brand">
            <BrandLogo className="footer-brand-mark brand-logo-ring" title="BANARAS YELLOW PAGE" />
            <p className="footer-mark">BANARAS YELLOW PAGE</p>
          </div>
          <p className="hindi footer-hindi">हर जरूरत का एक पता!</p>
          <p>The Digital Yellow Pages & City Discovery Platform of Banaras.</p>
          <p>
            <a href={DESK_TEL}>{DESK_PHONE_DISPLAY}</a>
          </p>
          <p>
            <a href={DESK_WHATSAPP} target="_blank" rel="noopener noreferrer">
              WhatsApp {DESK_PHONE_DISPLAY}
            </a>
          </p>
          <p>
            <a href="mailto:sparrowdesign17@gmail.com">sparrowdesign17@gmail.com</a>
          </p>
        </div>
        <div>
          <p className="footer-label">Discover</p>
          <ul>
            {HUBS.map((hub) => (
              <li key={hub.id}>
                <a href={`/?hub=${hub.id}`}>{hub.title}</a>
              </li>
            ))}
            <li>
              <a href="/list">List your business</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-label">Categories</p>
          <ul>
            {searchCategories().slice(0, 6).map((category) => (
              <li key={category.slug}>
                <a href={`/?category=${category.slug}`}>{category.searchName}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>Made for banarasyellowpage.com and banarasyellowpage.in.</p>
        <a href="/manage">Listings desk</a>
      </div>
    </footer>
  );
}
