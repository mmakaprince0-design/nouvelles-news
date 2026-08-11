import React, { useState } from "react";
import Dateline from "../components/Dateline.jsx";
import Nav from "../components/Nav.jsx";
import CategoryTag from "../components/CategoryTag.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import Footer from "../components/Footer.jsx";
import SafeImage from "../components/SafeImage.jsx";
import NewsTicker from "../components/NewsTicker.jsx";
import WeatherWidget from "../components/WeatherWidget.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import VideoCard from "../components/VideoCard.jsx";
import MovieCard from "../components/MovieCard.jsx";
import TechCard from "../components/TechCard.jsx";
import SocialFeed from "../components/SocialFeed.jsx";
import VideoPlayerModal from "../components/VideoPlayerModal.jsx";
import useParallax from "../components/useParallax.js";
import useTilt from "../components/useTilt.js";
import { IMAGES, VIDEOS, MOVIES, TECH_RELEASES } from "../data.js";

export default function Home({ articles, onOpen, onNav, theme, onToggleTheme }) {
  const parallaxRef = useParallax(0.3);
  const leadTilt = useTilt(4);
  const [nowPlaying, setNowPlaying] = useState(null);

  if (!articles || articles.length === 0) {
    return <div className="page">Loading stories…</div>;
  }

  const lead = articles[0];
  const rest = articles.slice(1);

  return (
    <div className="page">
      <NewsTicker />

      {/* HERO — dark, parallax background */}
      <section className="hero">
        <div
          ref={parallaxRef}
          className="hero-bg parallax-layer"
          style={{ backgroundImage: `url(${IMAGES.heroLagos})` }}
        />
        <div className="hero-scrim" />
        <Nav onNav={onNav} dark theme={theme} onToggleTheme={onToggleTheme} />
        <div className="hero-content">
          <Dateline label="LAGOS · TUESDAY, JUNE 23" dark />
          <h1 className="hero-headline">
            Nigeria's biggest stories,
            <br />
            told with intent.
          </h1>
          <p className="hero-sub">
            Politics, business, sport and culture — covered with the depth they deserve.
          </p>
        </div>

        <div
          className="hero-lead tilt-card"
          ref={leadTilt.ref}
          onMouseMove={leadTilt.onMouseMove}
          onMouseLeave={leadTilt.onMouseLeave}
          onClick={() => onOpen(lead)}
        >
          <SafeImage src={lead.image} alt="" className="hero-lead-image" />
          <div className="hero-lead-scrim" />
          <div className="hero-lead-text">
            <CategoryTag category={lead.category} accent={lead.accent} />
            <h2>{lead.headline}</h2>
            <p>{lead.dek}</p>
            <div className="card-meta on-dark">
              <span>{lead.author}</span>
              <span className="meta-dot">·</span>
              <span>{lead.date}</span>
              <span className="meta-dot">·</span>
              <span>{lead.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* WEATHER BROADCAST STRIP — light */}
      <section className="section-light weather-section">
        <ScrollReveal>
          <Dateline label="LIVE BROADCAST" />
          <div className="weather-section-grid">
            <WeatherWidget />
            <div className="weather-section-text">
              <h2>Nigeria, in real time.</h2>
              <p>
                From Lagos skies to Abuja floor debates, from stadium roars to studio drops —
                Nouvelles tracks the moment as it happens, not after.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* FEATURED GRID — light */}
      <section className="section-light">
        <ScrollReveal>
          <Dateline label="ABUJA · TODAY" />
          <h2 className="section-title">Top Stories</h2>
        </ScrollReveal>
        <ScrollReveal>
          <div className="featured-grid">
            {rest.slice(0, 4).map((a) => (
              <ArticleCard key={a.id} article={a} onOpen={onOpen} variant="featured" />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* TRENDING STRIP — dark */}
      <section className="section-dark trending">
        <ScrollReveal>
          <Dateline label="MOST READ THIS WEEK" dark />
          <div className="trending-list">
            {articles.slice(0, 5).map((a, i) => (
              <div key={a.id} className="trending-item" onClick={() => onOpen(a)}>
                <span className="trending-index">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <span className="trending-cat">{a.category}</span>
                  <h4>{a.headline}</h4>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* AFROBEATS VIDEO SPOTLIGHT — light, NouvellesPlay */}
      <section className="section-light">
        <ScrollReveal>
          <div className="row-header">
            <div>
              <Dateline label="NOUVELLESPLAY · AFROBEATS" />
              <h2 className="section-title">Watch the Sound of the Moment</h2>
            </div>
            <button className="see-all" onClick={() => onNav("stream")}>
              Open NouvellesPlay →
            </button>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className="video-grid">
            {VIDEOS.map((v) => (
              <VideoCard key={v.id} video={v} onPlay={setNowPlaying} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ENTERTAINMENT BANNER — dark, image-forward, parallax */}
      <section className="section-dark spotlight parallax-section">
        <ScrollReveal>
          <Dateline label="CULTURE · ENTERTAINMENT" dark />
          <div className="spotlight-grid">
            <div className="spotlight-image-wrap">
              <SafeImage src={IMAGES.concert} alt="" className="spotlight-image" />
            </div>
            <div className="spotlight-text on-dark-text">
              <h2>Afrobeats Is the Story of the Decade.</h2>
              <p>
                From Lagos clubs to global stadiums, we're tracking the artists,
                deals and culture shifts defining the genre's biggest decade yet.
              </p>
              <button className="btn-outline-dark on-dark-btn" onClick={() => onNav("category", "Entertainment")}>
                Explore Entertainment →
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* MOVIES — light */}
      <section className="section-light">
        <ScrollReveal>
          <Dateline label="ON SCREEN · NEW RELEASES" />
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

      {/* TECH — dark */}
      <section className="section-dark">
        <ScrollReveal>
          <Dateline label="TECHNOLOGY · JUST LANDED" dark />
          <h2 className="section-title">Latest Tech Releases</h2>
        </ScrollReveal>
        <ScrollReveal>
          <div className="tech-grid">
            {TECH_RELEASES.map((t) => (
              <TechCard key={t.id} item={t} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* CATEGORY ROWS — alternating */}
      {["Politics", "Sports"].map((cat, i) => {
        const items = articles.filter((a) => a.category === cat);
        if (!items.length) return null;
        return (
          <section key={cat} className={i % 2 === 0 ? "section-light" : "section-dark"}>
            <ScrollReveal>
              <Dateline label={`SECTION · ${cat.toUpperCase()}`} dark={i % 2 !== 0} />
              <div className="row-header">
                <h2 className="section-title">{cat}</h2>
                <button className="see-all" onClick={() => onNav("category", cat)}>
                  See all →
                </button>
              </div>
              <div className="row-grid">
                {items.map((a) => (
                  <ArticleCard key={a.id} article={a} onOpen={onOpen} />
                ))}
                {items.length < 3 &&
                 articles.filter((a) => a.category !== cat)
                    .slice(0, 3 - items.length)
                    .map((a) => <ArticleCard key={a.id} article={a} onOpen={onOpen} />)}
              </div>
            </ScrollReveal>
          </section>
        );
      })}

      {/* SOCIAL PULSE — light */}
      <section className="section-light">
        <ScrollReveal>
          <Dateline label="ACROSS SOCIAL · RIGHT NOW" />
          <h2 className="section-title">Trending Beyond Nouvelles</h2>
        </ScrollReveal>
        <ScrollReveal>
          <SocialFeed />
        </ScrollReveal>
      </section>

      {/* NEWSLETTER — dark panel */}
      <section className="newsletter">
        <ScrollReveal>
          <Dateline label="STAY INFORMED" dark />
          <h2>Get the morning briefing.</h2>
          <p>The five stories that matter, delivered before 7am Lagos time.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="you@email.com" required />
            <button type="submit">Subscribe</button>
          </form>
        </ScrollReveal>
      </section>

      <VideoPlayerModal video={nowPlaying} onClose={() => setNowPlaying(null)} />

      <Footer onNav={onNav} />
    </div>
  );
}