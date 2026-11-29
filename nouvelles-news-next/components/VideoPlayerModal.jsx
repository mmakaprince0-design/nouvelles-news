"use client";
import React, { useEffect } from "react";

export default function VideoPlayerModal({ video, onClose }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!video) return null;

  return (
    <div className="video-modal-backdrop" onClick={onClose}>
      <div className="video-modal" onClick={(e) => e.stopPropagation()}>
        <button className="video-modal-close" onClick={onClose} aria-label="Close video">
          ✕
        </button>
        <div className="video-modal-frame-wrap">
          <iframe
            className="video-modal-frame"
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="video-modal-info">
          <h3>{video.title}</h3>
          <p>
            {video.artist} · {video.genre} · {video.views}
          </p>
        </div>
      </div>
    </div>
  );
}