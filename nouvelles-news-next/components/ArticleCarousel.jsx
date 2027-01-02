"use client";
import { useRef } from "react";
import Link from "next/link";
import SafeImage from "./SafeImage.jsx";
import { categoryFallbackImage } from "../lib/article-images";
import { articleImageAlt } from "../lib/image-alt";

export default function ArticleCarousel({ articles, label }) {
  const trackRef = useRef(null);
  if (!articles?.length) return null;

  function scrollByCard(direction) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".swipe-card");
    const width = card ? card.offsetWidth + 16 : track.offsetWidth * 0.85;
    track.scrollBy({ left: direction * width, behavior: "smooth" });
  }

  return (
    <div className="swipe-wrap">
      <div
        className="swipe-track"
        ref={trackRef}
        role="region"
        aria-label={label || "Article carousel"}
        tabIndex={0}
      >
        {articles.map((a) => (
          <Link key={a.id || a.slug} href={`/article/${a.slug}/`} className="swipe-card">
            <SafeImage
              src={a.image}
              alt={articleImageAlt(a)}
              className="swipe-card-image"
              fallbackSrc={categoryFallbackImage(a.category)}
            />
            <span className="swipe-card-scrim" aria-hidden="true" />
            <span className="swipe-chip">{a.category}</span>
            <span className="swipe-card-text">
              <strong className="swipe-card-headline">{a.headline}</strong>
              {a.dek && <span className="swipe-card-dek">{a.dek}</span>}
              <span className="swipe-card-meta">
                <span>{a.author}</span><span aria-hidden="true"> · </span><span>{a.date}</span>
              </span>
            </span>
          </Link>
        ))}
      </div>
      <button
        type="button"
        className="swipe-next"
        aria-label="Next articles"
        onClick={() => scrollByCard(1)}
      >
        →
      </button>
    </div>
  );
}
