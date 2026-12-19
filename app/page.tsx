import { HomeDirectory, type InitialFilters } from "@/components/HomeDirectory";
import { FoundingBanner, Plans } from "@/components/Plans";
import { Spotlights } from "@/components/Spotlights";
import { AREAS, HUBS, HIGHLIGHTS, categoryBySlug } from "@/lib/catalog";
import { listListings, submittedCount, toPublic } from "@/lib/listings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function one(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value ?? "").trim();
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const category = one(params.category);
  const area = one(params.area);
  const highlight = one(params.highlight);
  const hub = one(params.hub);
  const initial: InitialFilters = {
    q: one(params.q).slice(0, 80),
    category: categoryBySlug(category) ? category : "",
    area: AREAS.includes(area as (typeof AREAS)[number]) ? area : "",
    highlight: HIGHLIGHTS.some((item) => item.key === highlight) ? highlight : "",
    hub: HUBS.some((item) => item.id === hub) ? hub : "",
  };
  const [listings, submitted] = await Promise.all([listListings(), submittedCount()]);
  const spots = Math.max(0, 50 - submitted);

  return (
    <main id="content">
      <HomeDirectory listings={listings.map(toPublic)} initial={initial} />
      <Spotlights />
      <div className="plans">
        <FoundingBanner spots={spots} />
        <Plans mode="teaser" />
      </div>
    </main>
  );
}
