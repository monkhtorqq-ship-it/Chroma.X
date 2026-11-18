"use client";

import { useState } from "react";

export default function SmartImage({ src, fallbackSeed = "chroma", alt = "", className = "" }) {
  const [url, setUrl] = useState(src);
  const fallback = `https://picsum.photos/seed/${fallbackSeed}/900/1200`;

  return (
    <img
      src={url || fallback}
      alt={alt}
      loading="lazy"
      onError={() => url !== fallback && setUrl(fallback)}
      className={`absolute inset-0 w-full h-full object-cover ${className}`}
    />
  );
}