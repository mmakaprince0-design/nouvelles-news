"use client";
import React, { useState } from "react";

/* Every article renders with an image: if the story photo fails to
   load, swap in the category fallback illustration instead of a
   broken-image icon or an empty panel.
   Callers pass meaningful alt for informative images and alt=""
   only for decorative images. If alt is omitted entirely, derive a
   readable label from the file name so the attribute is never missing. */
function fallbackAlt(src) {
  const file = String(src || "").split(/[?#]/)[0].split("/").pop() || "news image";
  const label = file
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return label ? `Nouvelles News image: ${label}` : "Nouvelles News image";
}

export default function SafeImage({ src, alt, className = "", style = {}, fallbackSrc = "/fallbacks/news.svg" }) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);
  const resolvedAlt = alt === undefined || alt === null ? fallbackAlt(currentSrc) : alt;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={currentSrc}
      alt={resolvedAlt}
      className={className}
      style={style}
      loading="lazy"
      onError={() => {
        if (currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc);
      }}
    />
  );
}
