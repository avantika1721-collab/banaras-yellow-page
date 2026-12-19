import { PLANS } from "@/lib/catalog";
import { DESK_PHONE_DISPLAY, DESK_TEL, inquiryWhatsAppHref } from "@/lib/links";

export function FoundingBanner({ spots }: { spots: number }) {
  return (
    <aside className="founding">
      <p className="founding-kicker">Founding member offer</p>
      {spots > 0 ? (
        <>
          <p className="founding-title">The first 50 Banaras businesses at ₹499–₹699 a year.</p>
          <p>{spots} of 50 places are still open. Same directory listing, at the opening rate.</p>
          <p className="inquiry-links">
            <a href={DESK_TEL}>Call {DESK_PHONE_DISPLAY}</a>
            <a href={inquiryWhatsAppHref("I want the founding member offer.")} target="_blank" rel="noopener noreferrer">
              WhatsApp {DESK_PHONE_DISPLAY}
            </a>
          </p>
        </>
      ) : (
        <>
          <p className="founding-title">The first 50 founding places are filled.</p>
          <p>Annual plans remain open at the published rates.</p>
          <p className="inquiry-links">
            <a href={DESK_TEL}>Call {DESK_PHONE_DISPLAY}</a>
            <a href={inquiryWhatsAppHref("Please share the listing plans.")} target="_blank" rel="noopener noreferrer">
              WhatsApp {DESK_PHONE_DISPLAY}
            </a>
          </p>
        </>
      )}
    </aside>
  );
}

export function Plans({ mode }: { mode: "teaser" | "full" }) {
  return (
    <section className="plans" aria-labelledby="plans-title">
      <div className="section-head">
        <p className="eyebrow">List your business</p>
        <h2 id="plans-title">Annual listing plans</h2>
        <p>Searching the directory is free. A Banaras business pays once a year to be listed.</p>
      </div>
      <div className="plan-grid">
        {PLANS.map((plan) => (
          <article key={plan.id} className={plan.id === "premium" ? "plan-card is-popular" : "plan-card"}>
            {plan.id === "premium" ? <p className="plan-flag">Popular</p> : null}
            <h3>{plan.name}</h3>
            <p className="plan-price">
              {plan.price}
              <span> {plan.period}</span>
            </p>
            <p>{plan.pitch}</p>
            {mode === "full" ? (
              <ul>
                {plan.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
      {mode === "teaser" ? (
        <p className="plans-more">
          <a className="btn btn-gold" href="/list">
            See plans and list your business
          </a>
          <a className="btn btn-ink" href={inquiryWhatsAppHref("Please share the listing plans.")} target="_blank" rel="noopener noreferrer">
            WhatsApp {DESK_PHONE_DISPLAY}
          </a>
          <a className="btn btn-line" href={DESK_TEL}>
            Call {DESK_PHONE_DISPLAY}
          </a>
        </p>
      ) : (
        <p className="fine-print">
          The form puts your business on the directory immediately. The desk confirms the annual fee on WhatsApp or a call to {DESK_PHONE_DISPLAY}. This page does not take payment.
        </p>
      )}
    </section>
  );
}

export function DesignPack() {
  return (
    <aside className="design-pack">
      <p className="eyebrow">Branding & design pack</p>
      <h2>For shops that want to look as considered as the city.</h2>
      <ul>
        <li>Logo and poster graphic design</li>
        <li>Google Business Profile setup</li>
        <li>A featured Instagram spotlight</li>
      </ul>
      <p>Ask for the pack on the listing form, or message the desk on {DESK_PHONE_DISPLAY}. The desk quotes it for your shop.</p>
      <div className="form-actions">
        <a className="btn btn-ink" href={inquiryWhatsAppHref("I would like the Branding & Design Pack.")} target="_blank" rel="noopener noreferrer">
          WhatsApp {DESK_PHONE_DISPLAY}
        </a>
        <a className="btn btn-line" href={DESK_TEL}>
          Call {DESK_PHONE_DISPLAY}
        </a>
      </div>
    </aside>
  );
}
