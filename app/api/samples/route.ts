import { deleteSamples } from "@/lib/listings";
import { guardOwner } from "@/lib/owner";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function DELETE(request: Request) {
  const blocked = await guardOwner(request);
  if (blocked) return blocked;
  try {
    const removed = await deleteSamples();
    return Response.json({ removed }, { headers: { "cache-control": "no-store" } });
  } catch {
    console.error("clear samples failed");
    return Response.json({ error: "Could not remove sample listings." }, { status: 500 });
  }
}
