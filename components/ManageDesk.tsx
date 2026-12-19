"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AREAS, CATEGORIES, PHOTO_LIBRARY, planLabel } from "@/lib/catalog";
import type { Listing } from "@/lib/listings";

export function ManageDesk({ listings }: { listings: Listing[] }) {
  const router = useRouter();
  const [rows, setRows] = useState(listings);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [pending, setPending] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return rows;
    return rows.filter((listing) =>
      [listing.name, listing.locality, listing.category, listing.phone].join(" ").toLowerCase().includes(needle),
    );
  }, [rows, query]);

  const samples = rows.filter((listing) => listing.sample).length;
  const live = rows.length - samples;

  async function remove(id: string, name: string) {
    if (!window.confirm(`Remove ${name} from the directory?`)) return;
    setPending(id);
    setError("");
    const response = await fetch(`/api/listings/${id}`, { method: "DELETE" });
    if (!response.ok) {
      setError("Could not remove that listing.");
      setPending("");
      return;
    }
    setRows((current) => current.filter((listing) => listing.id !== id));
    setPending("");
    setMessage(`${name} removed.`);
    router.refresh();
  }

  async function clearSamples() {
    if (!window.confirm("Remove every sample listing? Real businesses stay on the directory.")) return;
    setPending("samples");
    setError("");
    const response = await fetch("/api/samples", { method: "DELETE" });
    const body = (await response.json().catch(() => null)) as { removed?: number; error?: string } | null;
    if (!response.ok) {
      setError(body?.error || "Could not remove sample listings.");
      setPending("");
      return;
    }
    setRows((current) => current.filter((listing) => !listing.sample));
    setPending("");
    setMessage(`${body?.removed ?? 0} sample listings removed.`);
    router.refresh();
  }

  async function save(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault();
    setPending(id);
    setError("");
    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get("name") ?? ""),
      contactName: String(data.get("contactName") ?? ""),
      category: String(data.get("category") ?? ""),
      locality: String(data.get("locality") ?? ""),
      landmark: String(data.get("landmark") ?? ""),
      address: String(data.get("address") ?? ""),
      phone: String(data.get("phone") ?? ""),
      whatsapp: String(data.get("whatsapp") ?? ""),
      hours: String(data.get("hours") ?? ""),
      description: String(data.get("description") ?? ""),
      services: String(data.get("services") ?? ""),
      website: String(data.get("website") ?? ""),
      instagram: String(data.get("instagram") ?? ""),
      plan: String(data.get("plan") ?? ""),
      photo: String(data.get("photo") ?? ""),
      verified: data.get("verified") === "on",
      premium: data.get("premium") === "on",
      featured: data.get("featured") === "on",
      wantsDesign: data.get("wantsDesign") === "on",
    };
    const response = await fetch(`/api/listings/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    if (!response.ok) {
      setError(body?.error || "Could not save the listing.");
      setPending("");
      return;
    }
    setRows((current) =>
      current.map((listing) =>
        listing.id === id
          ? {
              ...listing,
              ...payload,
              services: payload.services.split(",").map((part) => part.trim()).filter(Boolean),
              website: payload.website || null,
              instagram: payload.instagram || null,
            }
          : listing,
      ),
    );
    setEditing(null);
    setPending("");
    setMessage("Listing saved.");
    router.refresh();
  }

  return (
    <div className="desk">
      <div className="section-head">
        <p className="eyebrow">Owner</p>
        <h1>Listings desk</h1>
        <p>
          {live} submitted {live === 1 ? "business" : "businesses"} · {samples} sample {samples === 1 ? "listing" : "listings"}. Sample cards are demos. Remove them once real businesses are on the books.
        </p>
      </div>
      {message ? <p className="form-note">{message}</p> : null}
      {error ? <p className="form-error">{error}</p> : null}
      <div className="desk-tools">
        <label>
          <span>Find</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, area, phone" />
        </label>
        {samples ? (
          <button className="btn btn-line" type="button" onClick={clearSamples} disabled={pending === "samples"}>
            {pending === "samples" ? "Removing…" : "Remove all sample listings"}
          </button>
        ) : null}
      </div>
      <div className="desk-list">
        {visible.map((listing) => (
          <article key={listing.id} className="desk-card">
            <div className="desk-summary">
              <div>
                <h2>
                  <a href={`/listing/${listing.id}`}>{listing.name}</a>
                </h2>
                <p>
                  {planLabel(listing.plan)} · {listing.locality}
                  {listing.sample ? " · Sample" : ""}
                  {listing.featured ? " · Featured" : ""}
                  {listing.verified ? " · Verified" : ""}
                </p>
                {listing.contactName ? <p>Contact: {listing.contactName}</p> : null}
                {listing.wantsDesign ? <p>Asked for the design pack.</p> : null}
              </div>
              <div className="desk-buttons">
                <button className="btn btn-line" type="button" onClick={() => setEditing(editing === listing.id ? null : listing.id)}>
                  {editing === listing.id ? "Close" : "Edit"}
                </button>
                <button className="btn btn-quiet" type="button" onClick={() => remove(listing.id, listing.name)} disabled={pending === listing.id}>
                  Delete
                </button>
              </div>
            </div>
            {editing === listing.id ? (
              <form className="edit-form" onSubmit={(event) => save(event, listing.id)}>
                <div className="form-grid">
                  <label>
                    <span>Business name</span>
                    <input name="name" required maxLength={80} defaultValue={listing.name} />
                  </label>
                  <label>
                    <span>Contact name</span>
                    <input name="contactName" required maxLength={60} defaultValue={listing.contactName || "Directory"} />
                  </label>
                  <label>
                    <span>Category</span>
                    <select name="category" defaultValue={listing.category}>
                      {CATEGORIES.map((category) => (
                        <option key={category.slug} value={category.slug}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>Area</span>
                    <select name="locality" defaultValue={listing.locality}>
                      {AREAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="span-2">
                    <span>Landmark</span>
                    <input name="landmark" maxLength={80} defaultValue={listing.landmark} />
                  </label>
                  <label className="span-2">
                    <span>Address</span>
                    <input name="address" required maxLength={180} defaultValue={listing.address} />
                  </label>
                  <label>
                    <span>Phone</span>
                    <input name="phone" required maxLength={22} defaultValue={listing.phone} />
                  </label>
                  <label>
                    <span>WhatsApp</span>
                    <input name="whatsapp" maxLength={22} defaultValue={listing.whatsapp} />
                  </label>
                  <label className="span-2">
                    <span>Hours</span>
                    <input name="hours" maxLength={80} defaultValue={listing.hours} />
                  </label>
                  <label className="span-2">
                    <span>Description</span>
                    <textarea name="description" required minLength={20} maxLength={500} rows={3} defaultValue={listing.description} />
                  </label>
                  <label className="span-2">
                    <span>Services</span>
                    <input name="services" maxLength={200} defaultValue={listing.services.join(", ")} />
                  </label>
                  <label>
                    <span>Website</span>
                    <input name="website" defaultValue={listing.website ?? ""} />
                  </label>
                  <label>
                    <span>Instagram</span>
                    <input name="instagram" defaultValue={listing.instagram ?? ""} />
                  </label>
                  <label>
                    <span>Plan</span>
                    <select name="plan" defaultValue={listing.plan}>
                      <option value="founding">Founding member</option>
                      <option value="starter">Starter</option>
                      <option value="premium">Popular / Premium</option>
                      <option value="plus">Business Plus</option>
                    </select>
                  </label>
                  <label>
                    <span>Photo</span>
                    <select name="photo" defaultValue={PHOTO_LIBRARY.some((item) => item.src === listing.photo) ? listing.photo : ""}>
                      <option value="">No photo</option>
                      {PHOTO_LIBRARY.map((item) => (
                        <option key={item.src} value={item.src}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="check-row">
                  <label>
                    <input type="checkbox" name="verified" defaultChecked={listing.verified} /> Verified
                  </label>
                  <label>
                    <input type="checkbox" name="premium" defaultChecked={listing.premium} /> Premium
                  </label>
                  <label>
                    <input type="checkbox" name="featured" defaultChecked={listing.featured} /> Featured
                  </label>
                  <label>
                    <input type="checkbox" name="wantsDesign" defaultChecked={listing.wantsDesign} /> Design pack
                  </label>
                </div>
                <button className="btn btn-gold" type="submit" disabled={pending === listing.id}>
                  {pending === listing.id ? "Saving…" : "Save changes"}
                </button>
              </form>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
