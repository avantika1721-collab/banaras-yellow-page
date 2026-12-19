const SPOTLIGHTS = [
  {
    href: "/?hub=explore",
    title: "Best Ghats & Cafes",
    text: "River steps, morning chai, and the rooms above them.",
    image: "/photos/ghat.jpg",
  },
  {
    href: "/?category=sarees",
    title: "Authentic Banarasi Saree Weavers",
    text: "Kadhua silk and family looms in Godowlia and Chowk.",
    image: "/photos/silk.jpg",
  },
  {
    href: "/?category=events",
    title: "Top Wedding Venues",
    text: "Marriage halls and mandaps for a Banaras wedding.",
    image: "/photos/mandap.jpg",
  },
  {
    href: "/?category=hospitals",
    title: "Trusted Hospitals",
    text: "Clinics and doctors a family can call without asking around.",
    image: "/photos/clinic.jpg",
  },
];

export function Spotlights() {
  return (
    <section className="spotlights" aria-labelledby="spotlight-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Best of Banaras</p>
          <h2 id="spotlight-title">Instagram spotlights</h2>
          <p>Curated guides for people who live here and for people visiting.</p>
        </div>
        <div className="spotlight-row">
          {SPOTLIGHTS.map((item) => (
            <a key={item.href} className="spotlight" href={item.href}>
              <img src={item.image} alt="" />
              <span>
                <strong>{item.title}</strong>
                <em>{item.text}</em>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
