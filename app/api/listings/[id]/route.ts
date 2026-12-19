import { deleteListing, updateListing } from "@/lib/listings";
import { guardOwner } from "@/lib/owner";
import { isListingId, parseOwnerPatch } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  const blocked = await guardOwner(request);
  if (blocked) return blocked;

  const { id } = await context.params;
  if (!isListingId(id)) {
    return Response.json({ error: "Listing not found." }, { status: 404 });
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

  const parsed = parseOwnerPatch(body);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error, fields: parsed.fields }, { status: 400 });
  }

  try {
    const listing = await updateListing(id, parsed.value);
    if (!listing) return Response.json({ error: "Listing not found." }, { status: 404 });
    return Response.json({
      id: listing.id,
      name: listing.name,
      category: listing.category,
      locality: listing.locality,
      plan: listing.plan,
      verified: listing.verified,
      premium: listing.premium,
      featured: listing.featured,
      sample: listing.sample,
      photo: listing.photo,
    }, { headers: { "cache-control": "no-store" } });
  } catch {
    console.error("update listing failed");
    return Response.json({ error: "Could not save the listing." }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: Context) {
  const blocked = await guardOwner(request);
  if (blocked) return blocked;
  const { id } = await context.params;
  if (!isListingId(id)) {
    return Response.json({ error: "Listing not found." }, { status: 404 });
  }
  try {
    const removed = await deleteListing(id);
    if (!removed) return Response.json({ error: "Listing not found." }, { status: 404 });
    return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
  } catch {
    console.error("delete listing failed");
    return Response.json({ error: "Could not delete the listing." }, { status: 500 });
  }
}
