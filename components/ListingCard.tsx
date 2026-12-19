import { categoryName } from "@/lib/catalog";
import type { PublicListing } from "@/lib/listings";
import { photoDisplayFor } from "@/lib/photo-display";
import { Actions } from "./Actions";
import { Badges } from "./Badges";
import { Photo } from "./Photo";

export function ListingCard({ listing }: { listing: PublicListing }) {
  const category = categoryName(listing.category);
  const photoDisplay = photoDisplayFor(listing.photo);
  return (
    <article className="card">
      <a className="card-photo" href={`/listing/${listing.id}`} aria-label={`Open ${listing.name}`}>
        <Photo src={listing.photo} alt="" fallback={category} fit={photoDisplay.fit} variant={photoDisplay.variant} />
        {listing.sample ? <span className="photo-flag">Demo</span> : null}
      </a>
      <div className="card-body">
        <Badges sample={listing.sample} verified={listing.verified} premium={listing.premium} featured={listing.featured} />
        <h3>
          <a href={`/listing/${listing.id}`}>{listing.name}</a>
        </h3>
        <p className="meta">
          {category}
          <span aria-hidden="true"> · </span>
          {listing.locality}
        </p>
        {listing.landmark ? <p className="landmark">{listing.landmark}</p> : null}
        <p className="address">{listing.address}</p>
        <Actions listing={listing} />
      </div>
    </article>
  );
}
