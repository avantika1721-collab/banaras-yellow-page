export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function telHref(phone: string): string | null {
  let digits = digitsOnly(phone);
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length === 10) digits = `91${digits}`;
  if (digits.length < 11 || digits.length > 13) return null;
  return `tel:+${digits}`;
}

export function whatsappHref(phone: string, message: string): string | null {
  let digits = digitsOnly(phone);
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length === 10) digits = `91${digits}`;
  if (digits.length < 11 || digits.length > 13) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function mapsHref(address: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${address}, Varanasi, India`)}`;
}

export function safeHttpUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function instagramHref(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (trimmed.startsWith("@")) {
    const handle = trimmed.slice(1);
    if (!/^[A-Za-z0-9._]{1,30}$/.test(handle)) return null;
    return `https://instagram.com/${handle}`;
  }
  const url = safeHttpUrl(trimmed);
  if (!url) return null;
  const host = new URL(url).hostname.replace(/^www\./, "");
  if (host !== "instagram.com" && host !== "instagr.am") return null;
  return url;
}

export const DESK_PHONE_DISPLAY = "+91 98386 17502";
export const DESK_TEL = "tel:+919838617502";
export const DESK_WHATSAPP = "https://wa.me/919838617502";

export function inquiryWhatsAppHref(extra?: string): string {
  const text = `Namaste, I want to list my Banaras business on Banaras Yellow Page.${extra ? ` ${extra}` : ""}`;
  return `${DESK_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

type ListSubmissionDetails = {
  name: string;
  categoryLabel: string;
  locality: string;
  phone: string;
  planLabel: string;
};

export function listSubmissionWhatsAppHref(details: ListSubmissionDetails): string {
  const text = [
    "Namaste, I want to list my business on Banaras Yellow Page.",
    "",
    `Business: ${details.name}`,
    `Category: ${details.categoryLabel}`,
    `Area: ${details.locality}`,
    `Phone: ${details.phone}`,
    `Plan: ${details.planLabel}`,
  ].join("\n");
  return `${DESK_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function splitServices(value: string): string[] {
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .slice(0, 8);
}
