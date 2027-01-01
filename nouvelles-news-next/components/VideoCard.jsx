"use client";
import React from "react";
import SafeImage from "./SafeImage.jsx";
import useTilt from "./useTilt.js";
import { videoThumb } from "../data.js";

export default function VideoCard({ video, onPlay }) {
  const { ref: tiltRef, onMouseMove: tiltMove, onMouseLeave: tiltLeave } = useTilt(8);

  return (
    <div
      className="video-card tilt-card"
      ref={tiltRef}
      onMouseMove={tiltMove}
      onMouseLeave={tiltLeave}
      onClick={() => onPlay(video)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPlay(video);
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div className="video-thumb-wrap">
        <SafeImage src={videoThumb(video.id)} alt={video.title} className="video-thumb" />
        <span className="video-duration">{video.duration}</span>
        <span className="video-play-badge">▶</span>
      </div>
      <div className="video-card-body">
        <span className="video-genre">{video.genre}</span>
        <h4>{video.title}</h4>
        <p>{video.artist}</p>
      </div>
    </div>
  );
}
