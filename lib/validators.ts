import { AREAS, categoryBySlug, PHOTO_LIBRARY, PLAN_IDS, type PlanId } from "./catalog";
import { instagramHref, safeHttpUrl } from "./links";

export type ListingInput = {
  name: string;
  category: string;
  locality: string;
  landmark: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  description: string;
  services: string;
  website: string | null;
  instagram: string | null;
  plan: PlanId;
  contactName: string;
  wantsDesign: boolean;
};

export type OwnerPatch = ListingInput & {
  verified: boolean;
  premium: boolean;
  featured: boolean;
  photo: string;
};

export type FieldErrors = Partial<Record<keyof ListingInput | "form", string>>;

const ID_PATTERN = /^[a-z0-9-]{6,80}$/;

function asRecord(body: unknown): Record<string, unknown> | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  return body as Record<string, unknown>;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim() : "";
}

function phoneOk(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13 && value.length <= 22;
}

export function isListingId(id: string): boolean {
  return ID_PATTERN.test(id);
}

export function parsePublicListing(body: unknown): { ok: true; value: ListingInput } | { ok: false; error: string; fields: FieldErrors } {
  const record = asRecord(body);
  if (!record) return { ok: false, error: "Check the form and try again.", fields: { form: "Check the form and try again." } };

  const fields: FieldErrors = {};
  const name = text(record.name);
  const category = text(record.category);
  const locality = text(record.locality);
  const landmark = text(record.landmark);
  const address = text(record.address);
  const phone = text(record.phone);
  const whatsapp = text(record.whatsapp);
  const hours = text(record.hours);
  const description = text(record.description);
  const servicesRaw = text(record.services);
  const websiteRaw = text(record.website);
  const instagramRaw = text(record.instagram);
  const plan = text(record.plan);
  const contactName = text(record.contactName);
  const wantsDesign = record.wantsDesign === true;

  if (name.length < 2 || name.length > 80) fields.name = "Add the business name (under 80 characters).";
  if (!categoryBySlug(category)) fields.category = "Choose a category.";
  if (!AREAS.includes(locality as (typeof AREAS)[number])) fields.locality = "Choose an area in Banaras.";
  if (landmark.length > 80) fields.landmark = "Keep the landmark under 80 characters.";
  if (address.length < 8 || address.length > 180) fields.address = "Add the full address.";
  if (!phoneOk(phone)) fields.phone = "Add a phone number customers can call.";
  if (whatsapp && !phoneOk(whatsapp)) fields.whatsapp = "Check the WhatsApp number.";
  if (hours.length > 80) fields.hours = "Keep opening hours under 80 characters.";
  if (description.length < 20 || description.length > 500) fields.description = "Write a short description (20–500 characters).";
  if (contactName.length < 2 || contactName.length > 60) fields.contactName = "Add the name of the person we should call.";

  const tags = servicesRaw.split(",").map((part) => part.trim()).filter(Boolean);
  if (tags.length > 8 || tags.some((tag) => tag.length > 32) || servicesRaw.length > 200) {
    fields.services = "Use up to 8 short services, separated by commas.";
  }

  let website: string | null = null;
  if (websiteRaw) {
    website = safeHttpUrl(websiteRaw);
    if (!website || website.length > 200) fields.website = "Website must be an http or https link.";
  }

  let instagram: string | null = null;
  if (instagramRaw) {
    if (!instagramHref(instagramRaw) || instagramRaw.length > 80) {
      fields.instagram = "Use an @handle or an Instagram link.";
    } else {
      instagram = instagramRaw.startsWith("@") ? instagramRaw : instagramHref(instagramRaw);
    }
  }

  if (!PLAN_IDS.includes(plan as PlanId)) fields.plan = "Choose a listing plan.";

  const first = Object.values(fields)[0];
  if (first) return { ok: false, error: first, fields };

  return {
    ok: true,
    value: {
      name,
      category,
      locality,
      landmark,
      address,
      phone,
      whatsapp,
      hours,
      description,
      services: tags.join(", "),
      website,
      instagram,
      plan: plan as PlanId,
      contactName,
      wantsDesign,
    },
  };
}

export function parseOwnerPatch(body: unknown): { ok: true; value: OwnerPatch } | { ok: false; error: string; fields: FieldErrors } {
  const record = asRecord(body);
  const contact = text(record?.contactName);
  const parsed = parsePublicListing({ ...(record ?? {}), contactName: contact.length >= 2 ? contact : "Desk" });
  if (!parsed.ok) return parsed;
  const photo = text(record?.photo);
  if (photo && !PHOTO_LIBRARY.some((item) => item.src === photo)) {
    return { ok: false, error: "Choose a photo from the directory library.", fields: { form: "Choose a photo from the directory library." } };
  }
  return {
    ok: true,
    value: {
      ...parsed.value,
      contactName: contact,
      verified: record?.verified === true,
      premium: record?.premium === true,
      featured: record?.featured === true,
      photo,
    },
  };
}

export function badgesForPlan(plan: PlanId): { verified: boolean; premium: boolean; featured: boolean } {
  if (plan === "plus") return { verified: false, premium: true, featured: true };
  if (plan === "premium") return { verified: false, premium: true, featured: false };
  return { verified: false, premium: false, featured: false };
}
