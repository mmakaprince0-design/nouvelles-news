"use client";
import { useState } from "react";
import SafeImage from "./SafeImage.jsx";
import VideoCard from "./VideoCard.jsx";
import VideoPlayerModal from "./VideoPlayerModal.jsx";
import useVideos from "./useVideos.js";
import { videoThumb } from "../data.js";
import { videoImageAlt } from "../lib/image-alt";

export default function StreamClient({ videos }) {
  const [nowPlaying, setNowPlaying] = useState(null);
  const list = useVideos(videos, 12);

  if (!list.length) {
    return (
      <section className="section-light">
        <p>No videos yet. Check back soon.</p>
      </section>
    );
  }

  const featured = list[0];

  return (
    <>
      <section className="section-light">
        <div
          className="stream-featured"
          role="button"
          tabIndex={0}
          onClick={() => setNowPlaying(featured)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setNowPlaying(featured);
            }
          }}
        >
          <div className="stream-featured-thumb">
            <SafeImage
              src={videoThumb(featured.id)}
              alt={videoImageAlt(featured)}
              className="video-thumb"
            />
            <span className="video-duration">{featured.duration}</span>
            <span className="video-play-badge">▶</span>
          </div>
          <div className="stream-featured-text">
            <span className="video-genre">Latest · {featured.genre}</span>
            <h2>{featured.title}</h2>
            <p>{featured.artist}</p>
            <span className="stream-watch-btn">▶ Watch now</span>
          </div>
        </div>
      </section>

      <section className="section-light">
        <h2 className="section-title">Latest videos</h2>
        <div className="video-grid video-swipe">
          {list.map((v) => (
            <VideoCard key={v.id} video={v} onPlay={setNowPlaying} />
          ))}
        </div>
      </section>

      <VideoPlayerModal video={nowPlaying} onClose={() => setNowPlaying(null)} />
    </>
  );
}