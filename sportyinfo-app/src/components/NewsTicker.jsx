import React from "react";
import { HEADLINES } from "../data.js";

const TAG_CLASS = {
  SPORT: "ticker-tag-sport",
  AFROBEATS: "ticker-tag-afro",
  MOVIES: "ticker-tag-movies",
  TECH: "ticker-tag-tech",
};

export default function NewsTicker() {
  const loop = [...HEADLINES, ...HEADLINES];

  return (
    <div className="news-ticker">
      <span className="news-ticker-label">BREAKING</span>
      <div className="news-ticker-track-wrap">
        <div className="news-ticker-track">
          {loop.map((h, i) => (
            <span className="news-ticker-item" key={i}>
              <span className={`ticker-tag ${TAG_CLASS[h.tag] || ""}`}>{h.tag}</span>
              {h.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}