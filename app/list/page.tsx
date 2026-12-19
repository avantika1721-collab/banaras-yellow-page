import type { Metadata } from "next";
import { ListForm } from "@/components/ListForm";
import { DesignPack, FoundingBanner, Plans } from "@/components/Plans";
import { submittedCount } from "@/lib/listings";

export const metadata: Metadata = { title: "List your business" };
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function ListPage() {
  const spots = Math.max(0, 50 - (await submittedCount()));
  return (
    <main id="content" className="list-page">
      <div className="section-head">
        <p className="eyebrow">Free to search · annual to list</p>
        <h1>List your business</h1>
        <p className="hindi form-hindi">हर जरूरत का एक पता!</p>
        <p>Put a Banaras shop, clinic, hall, or service where locals and visitors can find it.</p>
      </div>
      <FoundingBanner spots={spots} />
      <Plans mode="full" />
      <DesignPack />
      <ListForm spots={spots} />
    </main>
  );
}
