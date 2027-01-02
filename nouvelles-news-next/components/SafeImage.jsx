"use client";
import React, { useState } from "react";

/* Every article renders with an image: if the story photo fails to
   load, swap in the category fallback illustration instead of a
   broken-image icon or an empty panel. */
export default function SafeImage({ src, alt = "", className = "", style = {}, fallbackSrc = "/fallbacks/news.svg" }) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      onError={() => {
        if (currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc);
      }}
    />
  );
}
