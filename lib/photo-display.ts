/** Logo-style listing photos (circular badges) need contain fit on a soft banner. */
export function isLogoBannerPhoto(photo: string): boolean {
  return photo.includes("sparrow-design-logo");
}

export type PhotoDisplay = {
  fit: "cover" | "contain";
  variant?: "logo-banner";
};

export function photoDisplayFor(photo: string): PhotoDisplay {
  if (isLogoBannerPhoto(photo)) {
    return { fit: "contain", variant: "logo-banner" };
  }
  return { fit: "cover" };
}