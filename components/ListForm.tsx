"use client";

import { useState, type FormEvent } from "react";
import { AREAS, CATEGORIES } from "@/lib/catalog";
import { DESK_PHONE_DISPLAY, DESK_TEL, inquiryWhatsAppHref } from "@/lib/links";

export function ListForm({ spots }: { spots: number }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    setFields({});
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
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
      contactName: String(data.get("contactName") ?? ""),
      wantsDesign: data.get("wantsDesign") === "on",
    };
    try {
      const response = await fetch("/api/listings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => null)) as {
        id?: string;
        whatsappOnly?: boolean;
        whatsappHref?: string;
        error?: string;
        fields?: Record<string, string>;
      } | null;
      if (body?.whatsappOnly && body.whatsappHref) {
        setWhatsappHref(body.whatsappHref);
        setPending(false);
        form.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (!response.ok || !body?.id) {
        setError(body?.error || "Could not save the listing.");
        setFields(body?.fields ?? {});
        setPending(false);
        return;
      }
      window.location.assign(`/listing/${body.id}?listed=1`);
    } catch {
      setError("Could not save the listing. Check the connection and try again.");
      setPending(false);
    }
  }

  if (whatsappHref) {
    return (
      <div className="list-form list-form-success">
        <div className="section-head">
          <p className="hindi form-hindi">अपना कारोबार जोड़ें</p>
          <h2>Details ready for the desk</h2>
          <p>
            This preview site does not have a database attached yet. Tap below to send your listing details on WhatsApp so the desk can add you to the live directory.
          </p>
        </div>
        <a className="btn btn-gold btn-whatsapp-lead" href={whatsappHref} target="_blank" rel="noopener noreferrer">
          Send Details on WhatsApp ({DESK_PHONE_DISPLAY})
        </a>
        <p className="fine-print">
          Your business name, category, area, phone, and plan are already filled in the message. The desk confirms the annual fee on {DESK_PHONE_DISPLAY}. Nothing is charged on this page.
        </p>
        <button className="btn btn-line" type="button" onClick={() => setWhatsappHref(null)}>
          Edit the form
        </button>
      </div>
    );
  }

  return (
    <form className="list-form" onSubmit={onSubmit}>
      <div className="section-head">
        <p className="hindi form-hindi">अपना कारोबार जोड़ें</p>
        <h2>Tell the directory about the business</h2>
        <p>It becomes searchable as soon as you send it. Choose the plan you want the desk to confirm.</p>
      </div>
      {error ? <p className="form-error">{error}</p> : null}
      <div className="form-grid">
        <label>
          <span>Business name</span>
          <input name="name" required maxLength={80} autoComplete="organization" />
          {fields.name ? <small>{fields.name}</small> : null}
        </label>
        <label>
          <span>Your name</span>
          <input name="contactName" required maxLength={60} autoComplete="name" />
          {fields.contactName ? <small>{fields.contactName}</small> : null}
        </label>
        <label>
          <span>Category</span>
          <select name="category" required defaultValue="">
            <option value="" disabled>
              Choose a category
            </option>
            {CATEGORIES.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
          {fields.category ? <small>{fields.category}</small> : null}
        </label>
        <label>
          <span>Area in Banaras</span>
          <select name="locality" required defaultValue="">
            <option value="" disabled>
              Choose an area
            </option>
            {AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
          {fields.locality ? <small>{fields.locality}</small> : null}
        </label>
        <label className="span-2">
          <span>Landmark</span>
          <input name="landmark" maxLength={80} placeholder="Near Assi Ghat steps, Kachori Gali…" />
        </label>
        <label className="span-2">
          <span>Full address</span>
          <input name="address" required maxLength={180} autoComplete="street-address" />
          {fields.address ? <small>{fields.address}</small> : null}
        </label>
        <label>
          <span>Phone number</span>
          <input name="phone" required inputMode="tel" autoComplete="tel" maxLength={22} />
          {fields.phone ? <small>{fields.phone}</small> : null}
        </label>
        <label>
          <span>WhatsApp number</span>
          <input name="whatsapp" inputMode="tel" maxLength={22} />
          {fields.whatsapp ? <small>{fields.whatsapp}</small> : null}
        </label>
        <label className="span-2">
          <span>Opening hours</span>
          <input name="hours" maxLength={80} placeholder="10:00 AM – 8:00 PM, Monday closed" />
        </label>
        <label className="span-2">
          <span>Short description</span>
          <textarea name="description" required minLength={20} maxLength={500} rows={4} />
          {fields.description ? <small>{fields.description}</small> : null}
        </label>
        <label className="span-2">
          <span>Services or tags</span>
          <input name="services" maxLength={200} placeholder="Kadhua silk, Bridal, Home visit" />
          {fields.services ? <small>{fields.services}</small> : null}
        </label>
        <label>
          <span>Website</span>
          <input name="website" type="url" maxLength={200} placeholder="https://" />
          {fields.website ? <small>{fields.website}</small> : null}
        </label>
        <label>
          <span>Instagram</span>
          <input name="instagram" maxLength={80} placeholder="@yourshop" />
          {fields.instagram ? <small>{fields.instagram}</small> : null}
        </label>
      </div>

      <fieldset className="plan-picker">
        <legend>Listing plan</legend>
        <div className="plan-choices">
          {spots > 0 ? (
            <label className="plan-choice">
              <input type="radio" name="plan" value="founding" required />
              <span>
                <strong>Founding member</strong>
                <em>₹499–₹699 / year</em>
                <small>First 50 businesses. {spots} places left.</small>
              </span>
            </label>
          ) : null}
          <label className="plan-choice">
            <input type="radio" name="plan" value="starter" required />
            <span>
              <strong>Starter</strong>
              <em>₹999 / year</em>
            </span>
          </label>
          <label className="plan-choice">
            <input type="radio" name="plan" value="premium" required />
            <span>
              <strong>Popular / Premium</strong>
              <em>₹1,999 / year</em>
            </span>
          </label>
          <label className="plan-choice">
            <input type="radio" name="plan" value="plus" required />
            <span>
              <strong>Business Plus</strong>
              <em>₹3,999 / year</em>
            </span>
          </label>
        </div>
        {fields.plan ? <small className="field-error">{fields.plan}</small> : null}
      </fieldset>

      <label className="check-line">
        <input type="checkbox" name="wantsDesign" />
        <span>Add the Branding & Design Pack — logo, poster, Google Business Profile, and an Instagram spotlight. Quoted separately.</span>
      </label>

      <div className="form-actions">
        <button className="btn btn-gold" type="submit" disabled={pending}>
          {pending ? "Saving…" : "List this business"}
        </button>
        <a className="btn btn-ink" href={inquiryWhatsAppHref("Please share the founding member offer.")} target="_blank" rel="noopener noreferrer">
          WhatsApp {DESK_PHONE_DISPLAY}
        </a>
        <a className="btn btn-line" href={DESK_TEL}>
          Call {DESK_PHONE_DISPLAY}
        </a>
      </div>
      <p className="fine-print">
        By sending this, you confirm you can list this business and that customers may use the phone number. The desk confirms the fee on {DESK_PHONE_DISPLAY}. Nothing is charged on this page.
      </p>
    </form>
  );
}
