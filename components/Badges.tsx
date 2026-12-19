export function Badges({
  sample,
  verified,
  premium,
  featured,
}: {
  sample: boolean;
  verified: boolean;
  premium: boolean;
  featured: boolean;
}) {
  if (!sample && !verified && !premium && !featured) return null;
  return (
    <div className="badges">
      {sample ? <span className="badge badge-sample">Sample listing</span> : null}
      {featured ? <span className="badge badge-featured">Featured</span> : null}
      {premium ? <span className="badge badge-premium">Premium</span> : null}
      {verified ? <span className="badge badge-verified">Verified</span> : null}
    </div>
  );
}
