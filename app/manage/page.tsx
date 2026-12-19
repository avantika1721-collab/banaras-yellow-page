import { ManageDesk } from "@/components/ManageDesk";
import { getIdentity } from "../../cursor/identity.js";
import { listListings } from "@/lib/listings";
import { headers } from "next/headers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function ManagePage() {
  const identity = await getIdentity(await headers());
  if (!identity.verified) {
    return (
      <main id="content" className="desk">
        <h1>Listings desk</h1>
        <p>The listings desk is for the person who runs BANARAS YELLOW PAGE. Open this page while signed in to edit, verify, or remove listings.</p>
      </main>
    );
  }
  const listings = await listListings();
  return (
    <main id="content">
      <ManageDesk listings={listings} />
    </main>
  );
}
