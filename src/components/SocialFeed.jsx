import React from "react";
import { SOCIAL_POSTS } from "../data.js";

const PLATFORM_ICON = {
  X: "𝕏",
  Instagram: "📷",
  TikTok: "🎵",
  YouTube: "▶",
};

export default function SocialFeed() {
  return (
    <div className="social-feed-grid">
      {SOCIAL_POSTS.map((post, i) => (
        <a
          key={i}
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-post-card"
        >
          <div className="social-post-head">
            <span className="social-post-icon">{PLATFORM_ICON[post.platform] || "🌐"}</span>
            <span className="social-post-platform">{post.platform}</span>
            <span className="social-post-handle">{post.handle}</span>
          </div>
          <p>{post.text}</p>
        </a>
      ))}
    </div>
  );
}