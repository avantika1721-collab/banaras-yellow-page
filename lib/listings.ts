import { categoryBySlug, type PlanId } from "./catalog";
import { databaseConfigured, sql } from "./db";
import { splitServices } from "./links";
import { SAMPLE_LISTINGS } from "./sample-listings";
import type { ListingInput, OwnerPatch } from "./validators";
import { badgesForPlan } from "./validators";

export type Listing = {
  id: string;
  name: string;
  category: string;
  hub: string;
  locality: string;
  landmark: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  description: string;
  services: string[];
  website: string | null;
  instagram: string | null;
  plan: string;
  verified: boolean;
  premium: boolean;
  featured: boolean;
  photo: string;
  sample: boolean;
  wantsDesign: boolean;
  contactName: string;
};

export type PublicListing = Omit<Listing, "wantsDesign" | "contactName">;

const COLUMNS = `id, name, category, hub, locality, landmark, address, phone, whatsapp, hours, description, services, website, instagram, plan, is_verified, is_premium, is_featured, photo, is_sample, wants_design, contact_name`;

function flag(value: unknown): boolean {
  return value === true || value === "t" || value === "true" || value === 1;
}

function mapRow(row: Record<string, unknown>): Listing {
  return {
    id: String(row.id),
    name: String(row.name),
    category: String(row.category),
    hub: String(row.hub),
    locality: String(row.locality),
    landmark: String(row.landmark ?? ""),
    address: String(row.address),
    phone: String(row.phone),
    whatsapp: String(row.whatsapp ?? ""),
    hours: String(row.hours ?? ""),
    description: String(row.description),
    services: splitServices(String(row.services ?? "")),
    website: row.website ? String(row.website) : null,
    instagram: row.instagram ? String(row.instagram) : null,
    plan: String(row.plan),
    verified: flag(row.is_verified),
    premium: flag(row.is_premium),
    featured: flag(row.is_featured),
    photo: String(row.photo ?? ""),
    sample: flag(row.is_sample),
    wantsDesign: flag(row.wants_design),
    contactName: String(row.contact_name ?? ""),
  };
}

export function toPublic(listing: Listing): PublicListing {
  const { wantsDesign: _wantsDesign, contactName: _contactName, ...rest } = listing;
  return rest;
}

const ORDER = `order by case when id = 'sparrow-design-varanasi' then 0 else 1 end,
  is_featured desc,
  case plan when 'plus' then 0 when 'premium' then 1 when 'founding' then 2 else 3 end,
  name asc`;

function sortListings(listings: Listing[]): Listing[] {
  return [...listings].sort((a, b) => {
    if (a.id === "sparrow-design-varanasi") return -1;
    if (b.id === "sparrow-design-varanasi") return 1;
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    const byPlan = planRank(a.plan) - planRank(b.plan);
    if (byPlan !== 0) return byPlan;
    return a.name.localeCompare(b.name);
  });
}

export async function listListings(): Promise<Listing[]> {
  if (!databaseConfigured()) {
    return sortListings(SAMPLE_LISTINGS);
  }
  const rows = await sql<Record<string, unknown>>(
    `select ${COLUMNS} from listings ${ORDER} limit 500`,
  );
  return rows.map(mapRow);
}

export async function getListing(id: string): Promise<Listing | null> {
  if (!databaseConfigured()) {
    return SAMPLE_LISTINGS.find((listing) => listing.id === id) ?? null;
  }
  const rows = await sql<Record<string, unknown>>(
    `select ${COLUMNS} from listings where id = $1`,
    [id],
  );
  return rows[0] ? mapRow(rows[0]) : null;
}

export async function submittedCount(): Promise<number> {
  if (!databaseConfigured()) {
    return 0;
  }
  const rows = await sql<{ n: number | string }>(
    "select count(*)::int as n from listings where is_sample = false",
  );
  return Number(rows[0]?.n ?? 0);
}

export async function createListing(input: ListingInput): Promise<Listing> {
  const category = categoryBySlug(input.category);
  const hub = category?.hub ?? "services";
  const badges = badgesForPlan(input.plan);
  const id = crypto.randomUUID();
  const rows = await sql<Record<string, unknown>>(
    `insert into listings (
      id, name, category, hub, locality, landmark, address, phone, whatsapp, hours,
      description, services, website, instagram, plan, is_verified, is_premium, is_featured,
      photo, is_sample, wants_design, contact_name
    ) values (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
      $11,$12,$13,$14,$15,$16,$17,$18,
      '', false, $19, $20
    )
    returning ${COLUMNS}`,
    [
      id,
      input.name,
      input.category,
      hub,
      input.locality,
      input.landmark,
      input.address,
      input.phone,
      input.whatsapp,
      input.hours,
      input.description,
      input.services,
      input.website,
      input.instagram,
      input.plan,
      badges.verified,
      badges.premium,
      badges.featured,
      input.wantsDesign,
      input.contactName,
    ],
  );
  return mapRow(rows[0]);
}

export async function updateListing(id: string, input: OwnerPatch): Promise<Listing | null> {
  const category = categoryBySlug(input.category);
  const hub = category?.hub ?? "services";
  const rows = await sql<Record<string, unknown>>(
    `update listings set
      name = $2,
      category = $3,
      hub = $4,
      locality = $5,
      landmark = $6,
      address = $7,
      phone = $8,
      whatsapp = $9,
      hours = $10,
      description = $11,
      services = $12,
      website = $13,
      instagram = $14,
      plan = $15,
      is_verified = $16,
      is_premium = $17,
      is_featured = $18,
      photo = $19,
      wants_design = $20,
      contact_name = $21,
      updated_at = now()
    where id = $1
    returning ${COLUMNS}`,
    [
      id,
      input.name,
      input.category,
      hub,
      input.locality,
      input.landmark,
      input.address,
      input.phone,
      input.whatsapp,
      input.hours,
      input.description,
      input.services,
      input.website,
      input.instagram,
      input.plan,
      input.verified,
      input.premium,
      input.featured,
      input.photo,
      input.wantsDesign,
      input.contactName,
    ],
  );
  return rows[0] ? mapRow(rows[0]) : null;
}

export async function deleteListing(id: string): Promise<boolean> {
  const rows = await sql<{ id: string }>("delete from listings where id = $1 returning id", [id]);
  return rows.length > 0;
}

export async function deleteSamples(): Promise<number> {
  const rows = await sql<{ id: string }>("delete from listings where is_sample = true returning id");
  return rows.length;
}

export async function listingCount(): Promise<number> {
  if (!databaseConfigured()) {
    return SAMPLE_LISTINGS.length;
  }
  const rows = await sql<{ n: number | string }>("select count(*)::int as n from listings");
  return Number(rows[0]?.n ?? 0);
}

export function planRank(plan: PlanId | string): number {
  if (plan === "plus") return 0;
  if (plan === "premium") return 1;
  if (plan === "founding") return 2;
  return 3;
}
