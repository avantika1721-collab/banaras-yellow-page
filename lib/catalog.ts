export type HubId = "explore" | "shop" | "services";
export type HighlightKey =
  | "hotels"
  | "food"
  | "health"
  | "jewellery"
  | "shopping"
  | "travel"
  | "education"
  | "salon"
  | "others";

export type Category = {
  slug: string;
  name: string;
  searchName: string;
  hub: HubId;
  search: boolean;
  highlight: HighlightKey;
};

export const CATEGORIES: Category[] = [
  { slug: "tourist", name: "Tourist Places", searchName: "Tourist Places", hub: "explore", search: false, highlight: "others" },
  { slug: "ghats", name: "Ghats", searchName: "Ghats", hub: "explore", search: false, highlight: "others" },
  { slug: "hotels", name: "Hotels & Guest Houses", searchName: "Hotels & Guest Houses", hub: "explore", search: true, highlight: "hotels" },
  { slug: "restaurants", name: "Restaurants & Cafes", searchName: "Restaurants & Cafes", hub: "explore", search: true, highlight: "food" },
  { slug: "tours", name: "Guided Tours", searchName: "Guided Tours", hub: "explore", search: false, highlight: "travel" },
  { slug: "sarees", name: "Banarasi Saree & Silk", searchName: "Saree & Clothing", hub: "shop", search: true, highlight: "shopping" },
  { slug: "jewellery", name: "Jewellery", searchName: "Jewellery", hub: "shop", search: true, highlight: "jewellery" },
  { slug: "handicrafts", name: "Handicrafts", searchName: "Handicrafts", hub: "shop", search: false, highlight: "shopping" },
  { slug: "markets", name: "Local Markets", searchName: "Local Markets", hub: "shop", search: false, highlight: "shopping" },
  { slug: "electronics", name: "Electronics & Mobile", searchName: "Electronics & Mobile", hub: "shop", search: true, highlight: "shopping" },
  { slug: "hospitals", name: "Hospitals & Clinics", searchName: "Hospitals & Clinics", hub: "services", search: true, highlight: "health" },
  { slug: "doctors", name: "Doctors", searchName: "Doctors", hub: "services", search: false, highlight: "health" },
  { slug: "coaching", name: "Coaching & Education", searchName: "Coaching & Education", hub: "services", search: true, highlight: "education" },
  { slug: "salon", name: "Beauty Parlour & Salon", searchName: "Beauty Parlour & Salon", hub: "services", search: true, highlight: "salon" },
  { slug: "travel", name: "Travel & Taxi", searchName: "Travel & Taxi", hub: "services", search: true, highlight: "travel" },
  { slug: "events", name: "Marriage Halls & Events", searchName: "Marriage Halls & Events", hub: "services", search: true, highlight: "others" },
  { slug: "home", name: "Plumbers, Electricians & Home Services", searchName: "Home & Other Services", hub: "services", search: true, highlight: "others" },
  { slug: "design", name: "Graphic Design & Printing", searchName: "Graphic Design & Printing", hub: "services", search: true, highlight: "others" },
];

export const HUBS: { id: HubId; index: string; title: string; lede: string; note: string }[] = [
  {
    id: "explore",
    index: "01",
    title: "Explore Banaras",
    lede: "Tourist places, ghats, hotels & guest houses, restaurants & cafes, guided tours.",
    note: "For a morning on the river, or a room near the steps.",
  },
  {
    id: "shop",
    index: "02",
    title: "Shop in Banaras",
    lede: "Banarasi saree & silk shops, jewellery, handicrafts, local markets.",
    note: "From kadhua silk to the lanes of Chowk.",
  },
  {
    id: "services",
    index: "03",
    title: "Services in Banaras",
    lede: "Hospitals & clinics, doctors, coaching, salons, travel & taxi, marriage halls, plumbers & electricians.",
    note: "The numbers a household actually calls.",
  },
];

export const HIGHLIGHTS: { key: HighlightKey; label: string; slugs: string[] }[] = [
  { key: "hotels", label: "Hotels", slugs: ["hotels"] },
  { key: "food", label: "Food", slugs: ["restaurants"] },
  { key: "health", label: "Health", slugs: ["hospitals", "doctors"] },
  { key: "jewellery", label: "Jewellery", slugs: ["jewellery"] },
  { key: "shopping", label: "Shopping", slugs: ["sarees", "handicrafts", "markets", "electronics"] },
  { key: "travel", label: "Travel", slugs: ["travel", "tours"] },
  { key: "education", label: "Education", slugs: ["coaching"] },
  { key: "salon", label: "Salon", slugs: ["salon"] },
  { key: "others", label: "Others", slugs: ["events", "home", "design", "ghats", "tourist"] },
];

export const AREAS = [
  "Godowlia",
  "Assi Ghat",
  "Lanka",
  "Sigra",
  "Bhelupur",
  "Cantt",
  "Rathyatra",
  "Chowk",
  "Vishweshwarganj",
] as const;

export type Area = (typeof AREAS)[number];

export const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "₹999",
    period: "per year",
    pitch: "A clear listing for a neighbourhood shop.",
    points: [
      "Business name, address and contact number",
      "Category and area",
      "Standard directory placement",
    ],
  },
  {
    id: "premium",
    name: "Popular / Premium",
    price: "₹1,999",
    period: "per year",
    pitch: "The listing people open when they are ready to visit.",
    popular: true,
    points: [
      "Everything in Starter",
      "Logo and 3–4 photos",
      "WhatsApp and Google Maps link",
      "1 Instagram promotional post",
      "Premium listing placement",
    ],
  },
  {
    id: "plus",
    name: "Business Plus",
    price: "₹3,999",
    period: "per year",
    pitch: "Featured placement, and a monthly presence on Instagram.",
    points: [
      "Everything in Premium",
      "1 Reel promotion",
      "1 monthly Story promotion",
      "Featured Business section",
      "Priority placement",
    ],
  },
] as const;

export type PlanId = "starter" | "premium" | "plus" | "founding";

export const PLAN_IDS: PlanId[] = ["starter", "premium", "plus", "founding"];

export const PHOTO_LIBRARY = [
  { src: "/photos/ghat.jpg", label: "Ghats at dawn" },
  { src: "/photos/haveli.jpg", label: "Courtyard haveli" },
  { src: "/photos/veranda.jpg", label: "Guest-house veranda" },
  { src: "/photos/cafe.jpg", label: "Riverside cafe" },
  { src: "/photos/kachori.jpg", label: "Kachori and chai" },
  { src: "/photos/silk.jpg", label: "Banarasi silk" },
  { src: "/photos/loom.jpg", label: "Silk loom" },
  { src: "/photos/gold.jpg", label: "Gold jewellery" },
  { src: "/photos/market.jpg", label: "Market lane" },
  { src: "/photos/clinic.jpg", label: "Neighbourhood clinic" },
  { src: "/photos/classroom.jpg", label: "Coaching room" },
  { src: "/photos/salon.jpg", label: "Salon studio" },
  { src: "/photos/cab.jpg", label: "City cab" },
  { src: "/photos/mandap.jpg", label: "Wedding mandap" },
  { src: "/photos/tools.jpg", label: "Home repairs" },
  { src: "/photos/mobile.jpg", label: "Mobile repair" },
] as const;

export function categoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function categoryName(slug: string): string {
  return categoryBySlug(slug)?.name ?? slug;
}

export function searchCategories(): Category[] {
  return CATEGORIES.filter((category) => category.search);
}

export function categoriesInHub(hub: HubId): Category[] {
  return CATEGORIES.filter((category) => category.hub === hub);
}

export function planLabel(plan: string): string {
  if (plan === "founding") return "Founding member";
  return PLANS.find((item) => item.id === plan)?.name ?? plan;
}
