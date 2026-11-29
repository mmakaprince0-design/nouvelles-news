import React, { useState } from "react";
import Nav from "../components/Nav.jsx";
import Footer from "../components/Footer.jsx";
import Dateline from "../components/Dateline.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import VideoCard from "../components/VideoCard.jsx";
import VideoPlayerModal from "../components/VideoPlayerModal.jsx";
import MovieCard from "../components/MovieCard.jsx";
import { VIDEOS, MOVIES, videoThumb } from "../data.js";

export default function StreamPage({ onNav, theme, onToggleTheme }) {
  const [nowPlaying, setNowPlaying] = useState(null);
  const featured = VIDEOS[0];

  return (
    <div className="page">
      <section className="stream-hero">
        <div
          className="stream-hero-bg"
          style={{ backgroundImage: `url(${videoThumb(featured.id)})` }}
        />
        <div className="hero-scrim" />
        <Nav onNav={onNav} dark theme={theme} onToggleTheme={onToggleTheme} />
        <div className="stream-hero-content">
          <Dateline label="NOUVELLESPLAY · LIVE" dark />
          <h1 className="hero-headline">Watch Afrobeats, uncut.</h1>
          <p className="hero-sub">
            The official videos behind the sound taking over the world — streamed straight from
            the artists, updated as the culture moves.
          </p>
          <button className="btn-outline-dark on-dark-btn" onClick={() => setNowPlaying(featured)}>
            ▶ Play Featured: {featured.title}
          </button>
        </div>
      </section>

      <section className="section-light">
        <ScrollReveal>
          <Dateline label="AFROBEATS · ON NOUVELLESPLAY" />
          <h2 className="section-title">Trending Videos</h2>
        </ScrollReveal>
        <ScrollReveal>
          <div className="video-grid">
            {VIDEOS.map((v) => (
              <VideoCard key={v.id} video={v} onPlay={setNowPlaying} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="section-dark">
        <ScrollReveal>
          <Dateline label="ON SCREEN · NEW RELEASES" dark />
          <h2 className="section-title">New Movies This Month</h2>
        </ScrollReveal>
        <ScrollReveal>
          <div className="movie-grid">
            {MOVIES.map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      <VideoPlayerModal video={nowPlaying} onClose={() => setNowPlaying(null)} />

      <Footer onNav={onNav} />
    </div>
  );
}