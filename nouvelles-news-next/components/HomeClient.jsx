"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Dateline from "./Dateline.jsx";
import Nav from "./Nav.jsx";
import CategoryTag from "./CategoryTag.jsx";
import ArticleCard from "./ArticleCard.jsx";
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

export default function HomeClient({ articles, videos }) {
  const router = useRouter();
  const parallaxRef = useParallax(0.3);
  const leadTilt = useTilt(4);
  const liveVideos = useVideos(videos, 12);
  const [nowPlaying, setNowPlaying] = useState(null);

  const [today, setToday] = useState("LAGOS");
  useEffect(() => {
    const d = new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      timeZone: "Africa/Lagos",
    });
    setToday(`LAGOS · ${d.toUpperCase()}`);
  }, []);

  if (!articles || articles.length === 0) {
    return <div className="page">No stories yet. Check back soon.</div>;
  }

  const lead = articles[0];
  const rest = articles.slice(1);

  return (
    <div className="page">
      <NewsTicker articles={articles} />

      <section className="hero">
        <div
          ref={parallaxRef}
          className="hero-bg parallax-layer"
          style={{ backgroundImage: `url(${IMAGES.heroLagos})` }}
        />
        <div className="hero-scrim" />
        <Nav dark />
        <div className="hero-content">
          <Dateline label={today} dark />
          <h1 className="hero-headline">
            Nigeria&apos;s biggest stories,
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
          onClick={() => router.push(`/article/${lead.slug}/`)}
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

      {activeSocial().length > 0 && (
        <div className="social-bar">
          <span className="social-bar-label">Follow Nouvelles News</span>
          <SocialLinks variant="icons" />
        </div>
      )}

      <section className="section-light weather-section">
        <ScrollReveal>
          <Dateline label="WEATHER · 36 STATES + FCT" />
          <h2 className="section-title">Nigeria&apos;s weather, state by state</h2>
          <WeatherExplorer />
        </ScrollReveal>
      </section>

      <section className="section-light">
        <ScrollReveal>
          <Dateline label="NIGERIA · LATEST" />
          <h2 className="section-title">Top Stories</h2>
        </ScrollReveal>
        <ScrollReveal>
          <div className="featured-grid">
            {rest.slice(0, 8).map((a) => (
              <ArticleCard key={a.id} article={a} variant="featured" />
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="section-dark trending">
        <ScrollReveal>
          <Dateline label="LATEST HEADLINES" dark />
          <div className="trending-list">
            {articles.slice(0, 5).map((a, i) => (
              <Link key={a.id} href={`/article/${a.slug}/`} className="trending-item">
                <span className="trending-index">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <span className="trending-cat">{a.category}</span>
                  <h4>{a.headline}</h4>
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="section-light">
        <ScrollReveal>
          <div className="row-header">
            <div>
              <Dateline label="NOUVELLESPLAY · AFROBEATS" />
              <h2 className="section-title">Watch the Sound of the Moment</h2>
            </div>
            <Link href="/stream/" className="see-all">
              Open NouvellesPlay →
            </Link>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className="video-grid">
            {liveVideos.slice(0, 4).map((v) => (
              <VideoCard key={v.id} video={v} onPlay={setNowPlaying} />
            ))}
          </div>
        </ScrollReveal>
      </section>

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
                From Lagos clubs to global stadiums, we&apos;re tracking the artists,
                deals and culture shifts defining the genre&apos;s biggest decade yet.
              </p>
              <Link href="/category/Entertainment/" className="btn-outline-dark on-dark-btn">
                Explore Entertainment →
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {["Politics", "Business", "Sports", "Entertainment", "Lifestyle"].map((cat, i) => {
        const items = articles.filter((a) => a.category === cat);
        if (!items.length) return null;
        return (
          <section key={cat} className={i % 2 === 0 ? "section-light" : "section-dark"}>
            <ScrollReveal>
              <Dateline label={`SECTION · ${cat.toUpperCase()}`} dark={i % 2 !== 0} />
              <h2 className="section-title">{cat}</h2>
              <div className="row-grid">
                {items.slice(0, 6).map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
                {items.length < 3 &&
                  articles
                    .filter((a) => a.category !== cat)
                    .slice(0, 3 - items.length)
                    .map((a) => <ArticleCard key={a.id} article={a} />)}
              </div>
            </ScrollReveal>
          </section>
        );
      })}

      <section className="newsletter">
              {activeSocial().length > 0 && (
        <section className="section-light">
          <ScrollReveal>
            <Dateline label="STAY CONNECTED" />
            <h2 className="section-title">Follow Nouvelles News</h2>
            <SocialLinks />
          </ScrollReveal>
        </section>
      )}

      <section className="newsletter" id="newsletter">
        <ScrollReveal>
          <Dateline label="STAY INFORMED" dark />
          <h2>Get the top stories by email.</h2>
          <p>
            Join the list and we’ll send you the day’s top Nigerian stories once the
            newsletter starts.
          </p>
          <NewsletterSignup />
          <p className="newsletter-note">
            We only use your email for this newsletter. See our{" "}
            <Link href="/privacy-policy/">Privacy Policy</Link>.
          </p>
        </ScrollReveal>
      </section>
      </section>

      <VideoPlayerModal video={nowPlaying} onClose={() => setNowPlaying(null)} />

      <Footer />
    </div>
  );
}