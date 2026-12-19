import { categoryBySlug, categoryName, planLabel } from "@/lib/catalog";
import { databaseConfigured } from "@/lib/db";
import { listSubmissionWhatsAppHref } from "@/lib/links";
import { createListing, listListings, listingCount, toPublic } from "@/lib/listings";
import { clientKey, guardPublicWrite } from "@/lib/owner";
import { allow } from "@/lib/rate";
import { parsePublicListing } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const listings = await listListings();
  return Response.json(listings.map(toPublic), { headers: { "cache-control": "no-store" } });
}

export async function POST(request: Request) {
  const blocked = guardPublicWrite(request);
  if (blocked) return blocked;

  const key = clientKey(request);
  if (!allow(`list:${key}`, 6, 60 * 60 * 1000) || !allow("list:global", 40, 60 * 60 * 1000)) {
    return Response.json({ error: "Too many listings just now. Please try again in a little while." }, { status: 429 });
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return Response.json({ error: "Check the form and try again." }, { status: 400 });
  }
  if (raw.length > 20000) {
    return Response.json({ error: "That listing is too long." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Check the form and try again." }, { status: 400 });
  }

  const parsed = parsePublicListing(body);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error, fields: parsed.fields }, { status: 400 });
  }
  if (!categoryBySlug(parsed.value.category)) {
    return Response.json({ error: "Choose a category." }, { status: 400 });
  }

  if (!databaseConfigured()) {
    const value = parsed.value;
    return Response.json(
      {
        whatsappOnly: true,
        whatsappHref: listSubmissionWhatsAppHref({
          name: value.name,
          categoryLabel: categoryName(value.category),
          locality: value.locality,
          phone: value.phone,
          planLabel: planLabel(value.plan),
        }),
      },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  }

  try {
    if ((await listingCount()) >= 2000) {
      return Response.json({ error: "The directory is full just now. Write to the desk by email." }, { status: 429 });
    }
    const listing = await createListing(parsed.value);
    return Response.json({ id: listing.id }, { status: 201, headers: { "cache-control": "no-store" } });
  } catch {
    console.error("create listing failed");
    return Response.json({ error: "Could not save the listing." }, { status: 500 });
  }
}
