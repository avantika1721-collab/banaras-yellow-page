import { requireIdentity } from "../cursor/identity.js";

function sameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return true;
  if (site) return false;
  const origin = request.headers.get("origin");
  return Boolean(origin && origin !== "null");
}

export function guardPublicWrite(request: Request): Response | null {
  if (!sameOrigin(request)) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}

export async function guardOwner(request: Request): Promise<Response | null> {
  if (!sameOrigin(request)) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if ((identity as { stage?: string }).stage === "preview") {
    return Response.json({ error: "Preview cannot change live listings." }, { status: 403 });
  }
  return null;
}

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const key = forwarded || "local";
  return key.slice(0, 80);
}
