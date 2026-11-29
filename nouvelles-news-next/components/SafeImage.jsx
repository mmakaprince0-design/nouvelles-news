"use client";
import React, { useState } from "react";

/* Wraps <img> with a graceful fallback: if a source fails to load
   (dead link, offline, blocked), we swap in a soft gradient panel
   instead of a broken-image icon. */
export default function SafeImage({ src, alt = "", className = "", style = {} }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`safe-image-fallback ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}