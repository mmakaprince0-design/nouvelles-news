"use client";
import React from "react";
import SafeImage from "./SafeImage.jsx";
import { videoThumb } from "../data.js";
import { videoImageAlt } from "../lib/image-alt";

export default function VideoCard({ video, onPlay }) {
  return (
    <article
      className="video-card video-card-swipe"
      onClick={() => onPlay(video)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPlay(video);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Play video: ${video.title}`}
    >
      <SafeImage src={videoThumb(video.id)} alt={videoImageAlt(video)} className="video-thumb" />
      <span className="video-card-scrim" aria-hidden="true" />
      <span className="video-genre video-genre-chip">{video.genre}</span>
      {video.duration && <span className="video-duration">{video.duration}</span>}
      <span className="video-play-badge" aria-hidden="true">▶</span>
      <span className="video-card-body">
        <h4>{video.title}</h4>
        <p>{video.artist}</p>
      </span>
    </article>
  );
}
