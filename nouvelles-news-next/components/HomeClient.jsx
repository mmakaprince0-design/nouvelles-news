"use client";
import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Dateline from "./Dateline.jsx";
import Nav from "./Nav.jsx";
import CategoryTag from "./CategoryTag.jsx";
import ArticleCard from "./ArticleCard.jsx";
import ArticleCarousel from "./ArticleCarousel.jsx";
import Footer from "./Footer.jsx";
import SafeImage from "./SafeImage.jsx";
import NewsTicker from "./NewsTicker.jsx";
import WeatherExplorer from "./WeatherExplorer.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import VideoCard from "./VideoCard.jsx";
import VideoPlayerModal from "./VideoPlayerModal.jsx";
import useParallax from "./useParallax.js";
import useTilt from "./useTilt.js";
import NewsletterSignup from "./NewsletterSignup.jsx";
import SocialLinks from "./SocialLinks.jsx";
import { activeSocial } from "@/lib/site";
import { IMAGES } from "../data.js";
import useVideos from "./useVideos.js";

function uniqueArticles(articles) {
  const seen = new Set();
  return (articles || []).filter((a) => {
    const key = String(a.slug || a.headline || "").toLowerCase();
    const headline = String(a.headline || "").toLowerCase();
    if (!key || seen.has(key) || seen.has(headline)) return false;
    seen.add(key);
    if (headline) seen.add(headline);
    return true;
  });
}

export default function HomeClient({ articles, videos }) {
  const router = useRouter();
  const parallaxRef = useParallax(0.3);
  const { ref: leadTiltRef, onMouseMove: leadTiltMove, onMouseLeave: leadTiltLeave } = useTilt(4);
  const liveVideos = useVideos(videos, 12);
  const [nowPlaying, setNowPlaying] = useState(null);
  const today = useSyncExternalStore(
    () => () => {},
    () => `LAGOS · ${new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "Africa/Lagos" }).toUpperCase()}`,
    () => "LAGOS"
  );

  const unique = uniqueArticles(articles);
  if (!unique.length) return <div className="page">No stories yet. Check back soon.</div>;

  const lead = unique[0];
  const topStories = unique.slice(1, 9);
  const latestHeadlines = unique.slice(9, 14);
  const shown = new Set([lead.slug, ...topStories.map((a) => a.slug), ...latestHeadlines.map((a) => a.slug)]);
  const categories = ["Politics", "Business", "Sports", "Entertainment", "Lifestyle", "Health", "Technology"];

  return (
    <div className="page">
      <Nav dark />
      <NewsTicker articles={unique} />
      <section className="hero">
        <div ref={parallaxRef} className="hero-bg parallax-layer" style={{ backgroundImage: `url(${IMAGES.heroLagos})` }} />
        <div className="hero-scrim" />
        <div className="hero-content">
          <Dateline label={today} dark />
          <h1 className="hero-headline">Nigeria&apos;s biggest stories,<br />explained fast.</h1>
          <p className="hero-sub">Politics, business, sports, health, technology and culture — original explainers plus credited headlines.</p>
        </div>
        <div className="hero-lead tilt-card" ref={leadTiltRef} onMouseMove={leadTiltMove} onMouseLeave={leadTiltLeave} onClick={() => router.push(`/article/${lead.slug}/`)} style={{ background: "#0a1f4d" }}>
          <SafeImage src={lead.image} alt={lead.headline} className="hero-lead-image" />
          <div className="hero-lead-scrim" style={{ background: "linear-gradient(180deg,transparent,rgba(0,0,0,.88))" }} />
          <div className="hero-lead-text" style={{ textShadow: "0 2px 12px rgba(0,0,0,.8)" }}>
            <CategoryTag category={lead.category} accent={lead.accent} />
            <h2>{lead.headline}</h2>
            <p>{lead.dek}</p>
            <div className="card-meta on-dark"><span>{lead.author}</span><span className="meta-dot">·</span><span>{lead.date}</span><span className="meta-dot">·</span><span>{lead.readTime}</span></div>
          </div>
        </div>
      </section>

      {activeSocial().length > 0 && (
        <div className="social-bar"><span className="social-bar-label">Follow Nouvelles News</span><SocialLinks variant="icons" /></div>
      )}

      <section className="section-light">
        <ScrollReveal><Dateline label="NIGERIA · LATEST" /><h2 className="section-title">Top Stories</h2></ScrollReveal>
        <ScrollReveal><ArticleCarousel articles={topStories} label="Top stories" /></ScrollReveal>
      </section>

      {latestHeadlines.length > 0 && (
        <section className="section-dark trending">
          <ScrollReveal>
            <Dateline label="MORE HEADLINES" dark />
            <div className="trending-list">
              {latestHeadlines.map((a, i) => (
                <Link key={a.id} href={`/article/${a.slug}/`} className="trending-item">
                  <span className="trending-index">{String(i + 1).padStart(2, "0")}</span>
                  <div><span className="trending-cat">{a.category}</span><h4>{a.headline}</h4></div>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </section>
      )}

      <section className="section-light weather-section" style={{ paddingTop: "1.25rem", paddingBottom: "1.25rem" }}>
        <ScrollReveal>
          <Dateline label="WEATHER · 36 STATES + FCT" />
          <h2 className="section-title" style={{ fontSize: "1.3rem", marginBottom: ".85rem" }}>Nigeria weather</h2>
          <WeatherExplorer />
        </ScrollReveal>
      </section>

      <section className="section-light">
        <ScrollReveal>
          <div className="row-header">
            <div><Dateline label="YOUTUBE · @NOUVELLESNEWSNG" /><h2 className="section-title">Watch Nouvelles News</h2></div>
            <a href="https://www.youtube.com/@NouvellesNewsNG" target="_blank" rel="noopener noreferrer" className="see-all">Open YouTube channel →</a>
          </div>
        </ScrollReveal>
        <ScrollReveal><div className="video-grid">{liveVideos.slice(0, 4).map((v) => <VideoCard key={v.id} video={v} onPlay={setNowPlaying} />)}</div></ScrollReveal>
      </section>

      {categories.map((cat, i) => {
        const items = unique.filter((a) => a.category === cat && !shown.has(a.slug)).slice(0, 6);
        if (!items.length) return null;
        items.forEach((a) => shown.add(a.slug));
        return (
          <section key={cat} className={i % 2 === 0 ? "section-light" : "section-dark"}>
            <ScrollReveal>
              <Dateline label={`SECTION · ${cat.toUpperCase()}`} dark={i % 2 !== 0} />
              <h2 className="section-title">{cat}</h2>
              {cat === "Health" || cat === "Technology" ? (
                <ArticleCarousel articles={items} label={`${cat} articles`} />
              ) : (
                <div className="row-grid">{items.map((a) => <ArticleCard key={a.id} article={a} />)}</div>
              )}
            </ScrollReveal>
          </section>
        );
      })}

      <section className="newsletter" id="newsletter">
        <ScrollReveal>
          <Dateline label="STAY INFORMED" dark />
          <h2>Join the Nouvelles News list.</h2>
          <p>Sign up for launch updates and top Nigerian stories by email. No spam.</p>
          <NewsletterSignup />
          <p className="newsletter-note">We only use your email for this newsletter. See our <Link href="/privacy-policy/">Privacy Policy</Link>.</p>
        </ScrollReveal>
      </section>

      <VideoPlayerModal video={nowPlaying} onClose={() => setNowPlaying(null)} />
      <Footer />
    </div>
  );
}
