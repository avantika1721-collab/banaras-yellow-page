import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Actions } from "@/components/Actions";
import { Badges } from "@/components/Badges";
import { Photo } from "@/components/Photo";
import { ShareButton } from "@/components/ShareButton";
import { categoryName, planLabel } from "@/lib/catalog";
import { getListing, toPublic } from "@/lib/listings";
import { photoDisplayFor } from "@/lib/photo-display";
import { isListingId } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  if (!isListingId(id)) return { title: "Listing" };
  const listing = await getListing(id);
  if (!listing) return { title: "Listing" };
  return { title: listing.name, description: listing.description };
}

export default async function ListingPage({ params, searchParams }: Params) {
  const { id } = await params;
  const query = await searchParams;
  if (!isListingId(id)) notFound();
  const listing = await getListing(id);
  if (!listing) notFound();
  const pub = toPublic(listing);
  const listed = query.listed === "1" || (Array.isArray(query.listed) && query.listed[0] === "1");
  const category = categoryName(listing.category);
  const photoDisplay = photoDisplayFor(listing.photo);

  return (
    <main id="content" className="detail">
      <div className="detail-photo">
        <Photo
          src={listing.photo}
          alt={`${listing.name} in ${listing.locality}`}
          fallback={category}
          fit={photoDisplay.fit}
          variant={photoDisplay.variant}
        />
      </div>
      {listed ? <p className="notice">This business is on the directory and can be found in search.</p> : null}
      {listing.sample ? (
        <p className="notice">Sample listing. A demo so the directory feels alive, with a demo contact — not a client yet. The listings desk can remove samples once real businesses are added.</p>
      ) : null}
      <Badges sample={listing.sample} verified={listing.verified} premium={listing.premium} featured={listing.featured} />
      <p className="meta">
        {category} · {listing.locality} · {planLabel(listing.plan)}
      </p>
      <h1>{listing.name}</h1>
      {listing.landmark ? <p className="landmark">{listing.landmark}</p> : null}
      <p className="address">{listing.address}</p>
      <Actions listing={pub} />
      <p>{listing.description}</p>
      {listing.services.length ? (
        <ul className="service-list">
          {listing.services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
      ) : null}
      {listing.hours ? <p>Hours: {listing.hours}</p> : null}
      {listing.sample ? <p className="fine-print">Demo contact on this sample listing.</p> : null}
      <ShareButton title={listing.name} />
      <p>
        <a href="/">Back to search</a>
      </p>
    </main>
  );
}
