"use client";

import { useState } from "react";
import type { PhotoDisplay } from "@/lib/photo-display";

type PhotoProps = {
  src: string;
  alt: string;
  fallback: string;
  fit?: PhotoDisplay["fit"];
  variant?: PhotoDisplay["variant"];
};

export function Photo({ src, alt, fallback, fit = "cover", variant }: PhotoProps) {
  const [visible, setVisible] = useState(Boolean(src));
  const className = ["photo", fit === "contain" ? "photo--contain" : "", variant === "logo-banner" ? "photo--logo-banner" : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={className}>
      {visible ? (
        <img src={src} alt={alt} onError={() => setVisible(false)} />
      ) : (
        <div className="photo-fallback">
          <span>{fallback}</span>
        </div>
      )}
    </div>
  );
}
