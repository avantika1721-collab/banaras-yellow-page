"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AREAS,
  CATEGORIES,
  HUBS,
  HIGHLIGHTS,
  categoriesInHub,
  categoryBySlug,
  categoryName,
  searchCategories,
  type HubId,
} from "@/lib/catalog";
import type { PublicListing } from "@/lib/listings";
import { DESK_PHONE_DISPLAY, DESK_TEL, DESK_WHATSAPP } from "@/lib/links";
import { photoDisplayFor } from "@/lib/photo-display";
import { Icon } from "./Icons";
import { ListingCard } from "./ListingCard";
import { Photo } from "./Photo";

export type InitialFilters = {
  q: string;
  category: string;
  area: string;
  highlight: string;
  hub: string;
};

function filteringOn(filters: InitialFilters): boolean {
  return Boolean(filters.q || filters.category || filters.area || filters.highlight || filters.hub);
}

function scrollToResults() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("listings")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

export function HomeDirectory({ listings, initial }: { listings: PublicListing[]; initial: InitialFilters }) {
  const [filters, setFilters] = useState(initial);
  const key = `${initial.q}|${initial.category}|${initial.area}|${initial.highlight}|${initial.hub}`;

  useEffect(() => {
    setFilters(initial);
  }, [key, initial]);

  function update(next: Partial<InitialFilters>, scroll = false) {
    setFilters((current) => {
      const value = { ...current, ...next };
      const params = new URLSearchParams();
      if (value.q) params.set("q", value.q);
      if (value.category) params.set("category", value.category);
      if (value.area) params.set("area", value.area);
      if (value.highlight) params.set("highlight", value.highlight);
      if (value.hub) params.set("hub", value.hub);
      const query = params.toString();
      window.history.replaceState(null, "", query ? `/?${query}` : "/");
      return value;
    });
    if (scroll) scrollToResults();
  }

  const filtered = useMemo(() => {
    const tokens = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
    const highlight = HIGHLIGHTS.find((item) => item.key === filters.highlight);
    return listings.filter((listing) => {
      if (filters.area && listing.locality !== filters.area) return false;
      if (filters.category && listing.category !== filters.category) return false;
      if (filters.hub && listing.hub !== filters.hub) return false;
      if (highlight && !highlight.slugs.includes(listing.category)) return false;
      if (tokens.length) {
        const hay = [
          listing.name,
          categoryName(listing.category),
          listing.locality,
          listing.landmark,
          listing.address,
          listing.description,
          listing.services.join(" "),
          listing.hours,
        ]
          .join(" ")
          .toLowerCase();
        if (!tokens.every((token) => hay.includes(token))) return false;
      }
      return true;
    });
  }, [listings, filters]);

  const active = filteringOn(filters);
  const featured = listings.filter((listing) => listing.featured).slice(0, 8);
  const title = resultTitle(filters, filtered.length);

  const results = (
    <section className="results" id="listings" aria-live="polite">
      <div className="results-head">
        <h2>{title}</h2>
        {active ? (
          <button className="text-btn" type="button" onClick={() => update({ q: "", category: "", area: "", highlight: "", hub: "" }, true)}>
            Clear
          </button>
        ) : null}
      </div>
      {filtered.length ? (
        <div className="card-grid">
          {filtered.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>Nothing matches that search yet. Try another area, or put the business on the directory.</p>
          <a className="btn btn-gold" href="/list">
            List your business
          </a>
        </div>
      )}
    </section>
  );

  return (
    <div className="directory">
      <section className="hero">
        <p className="hero-brand">BANARAS YELLOW PAGE</p>
        <p className="hindi hero-hindi">हर जरूरत का एक पता!</p>
        <p className="hero-tagline">The Digital Yellow Pages & City Discovery Platform of Banaras</p>
        <h1>Search Any Business in Banaras</h1>
        <p className="hero-note">For people who live here, and for people visiting. Ghats, silk, clinics, cabs, and the shop on the next lane.</p>
        <p className="inquiry-links">
          <a href={DESK_TEL}>Call {DESK_PHONE_DISPLAY}</a>
          <a href={DESK_WHATSAPP} target="_blank" rel="noopener noreferrer">
            WhatsApp {DESK_PHONE_DISPLAY}
          </a>
        </p>
        <form
          className="search-card"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            scrollToResults();
          }}
        >
          <label className="search-field">
            <span>Keyword</span>
            <input
              name="q"
              value={filters.q}
              placeholder="Sarees, clinics, Assi Ghat, a shop name…"
              onChange={(event) => update({ q: event.target.value.slice(0, 80) })}
            />
          </label>
          <div className="search-row">
            <label>
              <span>Category</span>
              <select
                value={searchCategories().some((category) => category.slug === filters.category) ? filters.category : ""}
                onChange={(event) => {
                  const slug = event.target.value;
                  const category = categoryBySlug(slug);
                  update({ category: slug, hub: category?.hub ?? "", highlight: "" }, true);
                }}
              >
                <option value="">All categories</option>
                {searchCategories().map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.searchName}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Area / locality</span>
              <select value={filters.area} onChange={(event) => update({ area: event.target.value }, true)}>
                <option value="">Whole Banaras</option>
                {AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button className="btn btn-gold search-submit" type="submit">
            Search
          </button>
          <p className="match-count">{filtered.length} {filtered.length === 1 ? "business" : "businesses"}</p>
        </form>
      </section>

      <div className="highlights" aria-label="Quick categories">
        {HIGHLIGHTS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={filters.highlight === item.key ? "highlight is-on" : "highlight"}
            aria-pressed={filters.highlight === item.key}
            onClick={() =>
              update(
                {
                  highlight: filters.highlight === item.key ? "" : item.key,
                  category: "",
                  hub: "",
                },
                true,
              )
            }
          >
            <span className="highlight-ring">
              <span className="highlight-core">
                <Icon name={item.key} />
              </span>
            </span>
            <span className="highlight-label">{item.label}</span>
          </button>
        ))}
      </div>

      {active ? results : null}

      <section className="hubs" aria-labelledby="hubs-title">
        <div className="section-head">
          <p className="eyebrow">City discovery</p>
          <h2 id="hubs-title">Three ways into the city</h2>
        </div>
        <div className="hub-grid">
          {HUBS.map((hub) => {
            const selected = filters.hub === hub.id;
            return (
              <article key={hub.id} className={selected ? "hub is-on" : "hub"}>
                <button
                  type="button"
                  className="hub-main"
                  aria-pressed={selected}
                  onClick={() =>
                    update(
                      selected && !filters.category
                        ? { hub: "", category: "", highlight: "" }
                        : { hub: hub.id, category: "", highlight: "" },
                      true,
                    )
                  }
                >
                  <span className="hub-index">{hub.index}</span>
                  <span className="hub-copy">
                    <strong>{hub.title}</strong>
                    <em>{hub.lede}</em>
                    <small>{hub.note}</small>
                  </span>
                </button>
                <div className="hub-chips">
                  {categoriesInHub(hub.id).map((category) => (
                    <button
                      key={category.slug}
                      type="button"
                      className={filters.category === category.slug ? "chip is-on" : "chip"}
                      aria-pressed={filters.category === category.slug}
                      onClick={() => update({ category: category.slug, hub: hub.id as HubId, highlight: "" }, true)}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {active ? null : (
        <section className="featured" aria-labelledby="featured-title">
          <div className="section-head">
            <p className="eyebrow">Featured businesses</p>
            <h2 id="featured-title">On the front of the directory</h2>
          </div>
          <div className="feature-row">
            {featured.map((listing) => {
              const photoDisplay = photoDisplayFor(listing.photo);
              return (
              <a key={listing.id} className="feature-card" href={`/listing/${listing.id}`}>
                <Photo
                  src={listing.photo}
                  alt=""
                  fallback={categoryName(listing.category)}
                  fit={photoDisplay.fit}
                  variant={photoDisplay.variant}
                />
                <span>
                  <strong>{listing.name}</strong>
                  <em>
                    {categoryName(listing.category)} · {listing.locality}
                  </em>
                </span>
              </a>
              );
            })}
          </div>
        </section>
      )}

      {active ? null : results}
      <p className="catalog-note">
        {CATEGORIES.length} trades across {AREAS.length} neighbourhoods. Sample cards are demos until a real business takes the place.
      </p>
    </div>
  );
}

function resultTitle(filters: InitialFilters, count: number): string {
  const bits: string[] = [];
  const highlight = HIGHLIGHTS.find((item) => item.key === filters.highlight);
  const hub = HUBS.find((item) => item.id === filters.hub);
  if (highlight) bits.push(highlight.label);
  if (filters.category) bits.push(categoryName(filters.category));
  if (hub && !filters.category) bits.push(hub.title);
  if (filters.area) bits.push(filters.area);
  if (filters.q) bits.push(`“${filters.q}”`);
  if (!bits.length) return "Businesses in Banaras";
  return `${count} for ${bits.join(" · ")}`;
}
