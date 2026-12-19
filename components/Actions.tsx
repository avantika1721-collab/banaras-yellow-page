import { instagramHref, mapsHref, safeHttpUrl, telHref, whatsappHref } from "@/lib/links";
import type { PublicListing } from "@/lib/listings";

export function Actions({ listing }: { listing: Pick<PublicListing, "name" | "phone" | "whatsapp" | "address" | "website" | "instagram"> }) {
  const call = telHref(listing.phone);
  const whatsapp = listing.whatsapp
    ? whatsappHref(listing.whatsapp, `Namaste, I found ${listing.name} on BANARAS YELLOW PAGE.`)
    : null;
  const website = safeHttpUrl(listing.website);
  const instagram = instagramHref(listing.instagram);

  return (
    <div className="actions">
      {call ? (
        <a className="btn btn-gold" href={call}>
          Call
        </a>
      ) : null}
      {whatsapp ? (
        <a className="btn btn-ink" href={whatsapp} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      ) : null}
      <a className="btn btn-line" href={mapsHref(listing.address)} target="_blank" rel="noopener noreferrer">
        Directions
      </a>
      {website || instagram ? (
        <div className="action-links">
          {website ? (
            <a href={website} target="_blank" rel="noopener noreferrer">
              Website
            </a>
          ) : null}
          {instagram ? (
            <a href={instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
