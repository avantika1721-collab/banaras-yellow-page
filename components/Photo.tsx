"use client";

import { useState } from "react";

export function Photo({ src, alt, fallback }: { src: string; alt: string; fallback: string }) {
  const [visible, setVisible] = useState(Boolean(src));
  return (
    <div className="photo">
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
