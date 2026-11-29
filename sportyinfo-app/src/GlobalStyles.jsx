import React from "react";
import { FONT_IMPORT } from "./data.js";

/* ============================================================
   NOUVELLES — Design tokens
   --ink:      #0B0F0E   near-black, faint green undertone
   --ivory:    #F7F4EE   warm off-white (light sections)
   --parch:    #ECE6D8   secondary light surface
   --brass:    #C9A24B   muted gold accent
   --wine:     #8A1F2B   breaking/urgent accent
   --ink-60:   rgba(247,244,238,0.6)  muted text on dark
   Type:
   display -> "Fraunces" (serif, editorial weight)
   body    -> "Inter"
   utility -> "JetBrains Mono" (datelines, timestamps, eyebrows)
   Signature device: the "dateline rule" — thin brass hairline +
   small-caps location/time label opening each section, echoing
   a print newspaper's dateline.
   ============================================================ */

export default function GlobalStyles() {
  return (
    <style>{`
      ${FONT_IMPORT}

      :root {
        --ink: #0B0F0E;
        --ink-soft: #111815;
        --ivory: #F7F4EE;
        --parch: #ECE6D8;
        --brass: #C9A24B;
        --brass-soft: #DEC788;
        --wine: #8A1F2B;
        --line-dark: rgba(247,244,238,0.14);
        --line-light: rgba(11,15,14,0.12);
      }
        * *{
              margin:0;
      }

      * { box-sizing: border-box; }
      .nouvelles-root {
        font-family: 'Inter', sans-serif;
        color: var(--ink);
        background: var(--ivory);
        width: 100%;
        overflow-x: hidden;
      }
      .nouvelles-root h1, .nouvelles-root h2, .nouvelles-root h3, .nouvelles-root h4 {
        font-family: 'Fraunces', serif;
        margin: 0;
        font-weight: 600;
        letter-spacing: -0.01em;
      }
      .nouvelles-root p { margin: 0; line-height: 1.6; }
      .nouvelles-root button { font-family: 'Inter', sans-serif; cursor: pointer; border: none; background: none; }
      .nouvelles-root a { color: inherit; text-decoration: none; }

      .page { width: 100%; }

      /* ---------- Dateline signature ---------- */
      .dateline { display: flex; align-items: center; gap: 12px; margin-bottom: 28px; }
      .dateline-rule { width: 40px; height: 1px; background: var(--brass); flex-shrink: 0; }
      .dateline-label {
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }
      .dateline-label.on-dark { color: var(--brass-soft); }
      .dateline-label.on-light { color: #6b6457; }

      /* ---------- Nav ---------- */
      .site-nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 28px 56px 0;
        position: relative;
        z-index: 10;
      }
      .logo { display: flex; align-items: center; gap: 10px; cursor: pointer; }
      .logo-mark {
        width: 34px; height: 34px;
        border: 1px solid var(--brass);
        border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        font-family: 'Fraunces', serif;
        font-size: 16px;
        color: var(--brass);
      }
      .logo-word {
        font-family: 'Fraunces', serif;
        font-size: 22px;
        letter-spacing: 0.01em;
      }
      .logo.on-dark .logo-word { color: var(--ivory); }
      .logo.on-light .logo-word { color: var(--ink); }

      .nav-links { display: flex; gap: 32px; }
      .nav-link {
        font-size: 14px;
        color: rgba(247,244,238,0.75);
        padding: 6px 0;
        position: relative;
        transition: color 0.2s;
      }
      .nav-link:hover, .nav-link.active { color: var(--brass-soft); }
      .nav-subscribe {
        border: 1px solid var(--brass);
        color: var(--brass-soft);
        padding: 9px 22px;
        border-radius: 999px;
        font-size: 13px;
        letter-spacing: 0.02em;
        transition: all 0.2s;
      }
      .nav-subscribe:hover { background: var(--brass); color: var(--ink); }

      /* ---------- Hero ---------- */
      .hero {
        position: relative;
        min-height: 760px;
        background: var(--ink);
        display: flex;
        flex-direction: column;
        padding-bottom: 0;
        overflow: hidden;
      }
      .hero-bg {
        position: absolute; inset: 0;
        background-size: cover; background-position: center;
        opacity: 0.55;
      }
      .hero-scrim {
        position: absolute; inset: 0;
        background: linear-gradient(180deg, rgba(11,15,14,0.75) 0%, rgba(11,15,14,0.55) 35%, var(--ink) 100%);
      }
      .hero-content {
        position: relative; z-index: 2;
        padding: 90px 56px 60px;
        max-width: 760px;
      }
      .hero-headline {
        font-size: 56px;
        line-height: 1.08;
        color: var(--ivory);
        margin: 18px 0 20px;
      }
      .hero-sub {
        font-size: 18px;
        color: rgba(247,244,238,0.7);
        max-width: 480px;
      }
      .hero-lead {
        position: relative; z-index: 2;
        margin: 0 56px 56px;
        border-radius: 18px;
        overflow: hidden;
        cursor: pointer;
        min-height: 360px;
        display: flex;
        align-items: flex-end;
      }
      .hero-lead-image {
        position: absolute; inset: 0;
        width: 100%; height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }
      .hero-lead:hover .hero-lead-image { transform: scale(1.04); }
      .hero-lead-scrim {
        position: absolute; inset: 0;
        background: linear-gradient(180deg, transparent 30%, rgba(11,15,14,0.92) 100%);
      }
      .hero-lead-text {
        position: relative; z-index: 2;
        padding: 40px;
        max-width: 640px;
      }
      .hero-lead-text h2 {
        font-size: 32px;
        color: var(--ivory);
        margin: 14px 0 10px;
        line-height: 1.2;
      }
      .hero-lead-text p {
        color: rgba(247,244,238,0.75);
        font-size: 15px;
        margin-bottom: 16px;
      }

      /* ---------- Tags ---------- */
      .tag {
        display: inline-block;
        font-family: 'JetBrains Mono', monospace;
        font-size: 10.5px;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        padding: 5px 11px;
        border-radius: 999px;
      }
      .tag-brass { background: rgba(201,162,75,0.15); color: var(--brass); border: 1px solid rgba(201,162,75,0.4); }
      .tag-wine { background: rgba(138,31,43,0.12); color: var(--wine); border: 1px solid rgba(138,31,43,0.35); }

      /* ---------- Sections ---------- */
      .section-light, .section-dark {
        padding: 88px 56px;
      }
      .section-light { background: var(--ivory); }
      .section-dark { background: var(--ink); }
      .section-title {
        font-size: 32px;
        margin-bottom: 36px;
        color: inherit;
      }
      .section-dark .section-title { color: var(--ivory); }
      .row-header {
        display: flex; align-items: baseline; justify-content: space-between;
        margin-bottom: 36px;
      }
      .row-header .section-title { margin-bottom: 0; }
      .see-all {
        font-size: 13px;
        font-family: 'JetBrains Mono', monospace;
        letter-spacing: 0.05em;
        color: var(--brass);
      }
      .section-dark .see-all { color: var(--brass-soft); }

      /* ---------- Cards ---------- */
      .featured-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 28px;
      }
      .row-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 28px;
      }
      .category-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 32px;
      }
      .card { cursor: pointer; }
      .card-image-wrap {
        position: relative;
        border-radius: 12px;
        overflow: hidden;
        aspect-ratio: 4/3;
        margin-bottom: 16px;
      }
      .card-image {
        width: 100%; height: 100%;
        object-fit: cover;
        transition: transform 0.4s ease;
      }
      .card:hover .card-image { transform: scale(1.06); }
      .card-image-wrap .tag {
        position: absolute; top: 14px; left: 14px;
        background: rgba(11,15,14,0.75);
        backdrop-filter: blur(4px);
      }
      .card-headline {
        font-size: 19px;
        line-height: 1.32;
        margin-bottom: 10px;
      }
      .card-dek {
        font-size: 14px;
        color: #6b6457;
        margin-bottom: 12px;
        line-height: 1.55;
      }
      .card-meta {
        font-size: 12.5px;
        color: #948c7c;
        display: flex; gap: 8px; align-items: center;
      }
      .card-meta.on-dark { color: rgba(247,244,238,0.55); }
      .meta-dot { opacity: 0.6; }

      /* ---------- Trending ---------- */
      .trending-list {
        display: flex;
        flex-direction: column;
      }
      .trending-item {
        display: flex; align-items: baseline; gap: 24px;
        padding: 22px 0;
        border-bottom: 1px solid var(--line-dark);
        cursor: pointer;
        transition: padding-left 0.2s ease;
      }
      .trending-item:first-child { border-top: 1px solid var(--line-dark); }
      .trending-item:hover { padding-left: 10px; }
      .trending-index {
        font-family: 'JetBrains Mono', monospace;
        font-size: 14px;
        color: var(--brass);
        flex-shrink: 0;
        width: 28px;
      }
      .trending-cat {
        font-family: 'JetBrains Mono', monospace;
        font-size: 10.5px;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: rgba(247,244,238,0.45);
        display: block;
        margin-bottom: 6px;
      }
      .trending-item h4 {
        color: var(--ivory);
        font-size: 19px;
        font-weight: 500;
        margin: 0;
      }

      /* ---------- Spotlight ---------- */
      .spotlight-grid {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
        gap: 56px;
        align-items: center;
      }
      .spotlight-image-wrap { border-radius: 18px; overflow: hidden; }
      .spotlight-image { width: 100%; height: 420px; object-fit: cover; }
      .spotlight-text h2 { font-size: 38px; margin-bottom: 18px; line-height: 1.15; }
      .spotlight-text p { color: #6b6457; font-size: 16px; margin-bottom: 28px; max-width: 420px; }
      .btn-outline-dark {
        border: 1px solid var(--ink);
        padding: 12px 26px;
        border-radius: 999px;
        font-size: 14px;
        transition: all 0.2s;
      }
      .btn-outline-dark:hover { background: var(--ink); color: var(--ivory); }

      /* ---------- Newsletter ---------- */
      .newsletter {
        background: var(--ink);
        padding: 100px 56px;
        text-align: center;
        border-top: 1px solid var(--line-dark);
      }
      .newsletter .dateline { justify-content: center; }
      .newsletter h2 { color: var(--ivory); font-size: 38px; margin-bottom: 14px; }
      .newsletter p { color: rgba(247,244,238,0.6); margin-bottom: 36px; }
      .newsletter-form {
        display: flex; justify-content: center; gap: 12px;
      }
      .newsletter-form input {
        background: transparent;
        border: 1px solid var(--line-dark);
        color: var(--ivory);
        padding: 14px 20px;
        border-radius: 999px;
        width: 320px;
        font-size: 14px;
      }
      .newsletter-form input::placeholder { color: rgba(247,244,238,0.4); }
      .newsletter-form button {
        background: var(--brass);
        color: var(--ink);
        padding: 14px 30px;
        border-radius: 999px;
        font-weight: 600;
        font-size: 14px;
      }

      /* ---------- Article page ---------- */
      .article-hero {
        position: relative;
        min-height: 620px;
        background: var(--ink);
        display: flex; flex-direction: column;
      }
      .article-hero-bg {
        position: absolute; inset: 0;
        background-size: cover; background-position: center;
        opacity: 0.45;
      }
      .article-hero-content {
        position: relative; z-index: 2;
        padding: 80px 56px 80px;
        max-width: 760px;
      }
      .article-hero-content h1 {
        font-size: 46px;
        color: var(--ivory);
        line-height: 1.15;
        margin: 16px 0 18px;
      }
      .article-dek {
        font-size: 18px;
        color: rgba(247,244,238,0.7);
        margin-bottom: 22px;
      }
      .article-body-section {
        display: flex;
        gap: 64px;
        padding-top: 72px;
      }
      .article-body {
        max-width: 640px;
        font-size: 18px;
        line-height: 1.8;
        color: #2c2a25;
      }
      .article-body p { margin-bottom: 24px; }
      .article-byline-card {
        align-self: flex-start;
        display: flex; gap: 14px; align-items: flex-start;
        background: var(--parch);
        border-radius: 14px;
        padding: 22px;
        max-width: 280px;
      }
      .byline-avatar {
        width: 42px; height: 42px;
        border-radius: 50%;
        background: var(--ink);
        color: var(--brass-soft);
        display: flex; align-items: center; justify-content: center;
        font-family: 'Fraunces', serif;
        flex-shrink: 0;
      }
      .article-byline-card p { font-size: 13px; color: #6b6457; margin-top: 4px; }

      /* ---------- Category page ---------- */
      .category-hero {
        background: var(--ink);
        padding-bottom: 70px;
      }
      .category-hero-content {
        padding: 70px 56px 0;
      }
      .category-hero-content h1 {
        font-size: 52px;
        color: var(--ivory);
        margin: 16px 0 10px;
      }
      .category-hero-content p {
        color: rgba(247,244,238,0.55);
        font-family: 'JetBrains Mono', monospace;
        font-size: 13px;
        letter-spacing: 0.04em;
      }

      /* ---------- Footer ---------- */
      .site-footer {
        background: var(--ink);
        padding: 70px 56px 32px;
        border-top: 1px solid var(--line-dark);
      }
      .footer-top { margin-bottom: 48px; }
      .footer-top p { color: rgba(247,244,238,0.5); margin-top: 10px; font-size: 14px; }
      .footer-cols {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 32px;
        padding-bottom: 48px;
        border-bottom: 1px solid var(--line-dark);
      }
      .footer-cols h5 {
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--brass-soft);
        margin-bottom: 18px;
      }
      .footer-cols button {
        display: block;
        color: rgba(247,244,238,0.65);
        font-size: 14px;
        padding: 6px 0;
        text-align: left;
      }
      .footer-cols button:hover { color: var(--ivory); }
      .footer-bottom {
        padding-top: 28px;
        color: rgba(247,244,238,0.4);
        font-size: 13px;
      }

      /* ---------- Responsive ---------- */
      @media (max-width: 980px) {
        .nav-links { display: none; }
        .hero-headline { font-size: 38px; }
        .featured-grid, .row-grid, .category-grid { grid-template-columns: repeat(2, 1fr); }
        .spotlight-grid { grid-template-columns: 1fr; }
        .article-body-section { flex-direction: column; }
        .site-nav, .hero-content, .hero-lead, .section-light, .section-dark, .newsletter, .article-hero-content, .category-hero-content, .site-footer {
          padding-left: 24px; padding-right: 24px;
        }
      }
      @media (max-width: 600px) {
        .featured-grid, .row-grid, .category-grid { grid-template-columns: 1fr; }
        .hero-headline { font-size: 30px; }
        .newsletter-form { flex-direction: column; align-items: center; }
        .newsletter-form input { width: 100%; max-width: 320px; }
      }

      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        .card-image, .hero-lead-image, .trending-item { transition: none !important; }
      }

      /* Focus visibility */
      button:focus-visible, .logo:focus-visible {
        outline: 2px solid var(--brass);
        outline-offset: 3px;
      }

      /* ---------- Night / Day mode ---------- */
      .nouvelles-root.day-mode {
        --ink: #F7F4EE;
        --ink-soft: #ECE6D8;
        --ivory: #FFFFFF;
        --parch: #EFEAE0;
        --line-dark: rgba(11,15,14,0.12);
        --line-light: rgba(11,15,14,0.12);
        background: #FFFFFF;
      }
      .nouvelles-root.day-mode .section-dark,
      .nouvelles-root.day-mode .hero,
      .nouvelles-root.day-mode .article-hero,
      .nouvelles-root.day-mode .category-hero,
      .nouvelles-root.day-mode .newsletter,
      .nouvelles-root.day-mode .site-footer,
      .nouvelles-root.day-mode .stream-hero {
        background: #14110D;
      }
      .nouvelles-root.day-mode .article-body { color: #1a1a1a; }
      .nouvelles-root.night-mode { background: var(--ink); }

      /* ---------- Nav right cluster ---------- */
      .nav-right { display: flex; align-items: center; gap: 18px; }

      /* ---------- Weather ---------- */
      .weather-chip {
        display: flex; align-items: center; gap: 6px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 12px;
        color: rgba(247,244,238,0.75);
        border: 1px solid var(--line-dark);
        padding: 6px 12px;
        border-radius: 999px;
      }
      .weather-chip-city { color: rgba(247,244,238,0.5); }
      .weather-section-grid {
        display: grid;
        grid-template-columns: 320px 1fr;
        gap: 48px;
        align-items: center;
      }
      .weather-section-text h2 { font-size: 30px; margin-bottom: 14px; }
      .weather-section-text p { color: #6b6457; font-size: 16px; max-width: 480px; }
      .weather-widget {
        background: var(--ink);
        border-radius: 18px;
        padding: 26px;
        color: var(--ivory);
      }
      .weather-widget-head {
        display: flex; align-items: center; gap: 8px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        letter-spacing: 0.1em;
        color: var(--brass-soft);
        margin-bottom: 18px;
      }
      .weather-live-dot {
        width: 7px; height: 7px; border-radius: 50%;
        background: #e6493f;
        box-shadow: 0 0 0 0 rgba(230,73,63,0.6);
        animation: pulse-dot 1.8s infinite;
      }
      @keyframes pulse-dot {
        0% { box-shadow: 0 0 0 0 rgba(230,73,63,0.6); }
        70% { box-shadow: 0 0 0 8px rgba(230,73,63,0); }
        100% { box-shadow: 0 0 0 0 rgba(230,73,63,0); }
      }
      .weather-widget-main { display: flex; align-items: center; gap: 16px; margin-bottom: 12px; }
      .weather-widget-icon { font-size: 42px; }
      .weather-widget-temp { font-size: 36px; font-family: 'Fraunces', serif; line-height: 1; }
      .weather-widget-condition { color: rgba(247,244,238,0.6); font-size: 13px; margin-top: 4px; }
      .weather-widget-range { font-size: 13px; color: rgba(247,244,238,0.55); margin-bottom: 18px; }
      .weather-forecast-row {
        display: flex; justify-content: space-between;
        border-top: 1px solid var(--line-dark);
        padding-top: 14px;
      }
      .weather-forecast-item {
        display: flex; flex-direction: column; align-items: center; gap: 4px;
        font-size: 12px; color: rgba(247,244,238,0.7);
      }
      .weather-widget-updated {
        margin-top: 14px; font-size: 11px; color: rgba(247,244,238,0.35);
        font-family: 'JetBrains Mono', monospace;
      }

      /* ---------- Theme toggle ---------- */
      .theme-toggle { display: flex; align-items: center; }
      .theme-toggle-track {
        width: 46px; height: 24px;
        border-radius: 999px;
        background: rgba(247,244,238,0.15);
        border: 1px solid var(--line-dark);
        display: flex; align-items: center;
        padding: 2px;
        transition: background 0.2s;
      }
      .theme-toggle-track.is-night { background: rgba(201,162,75,0.15); }
      .theme-toggle-thumb {
        width: 18px; height: 18px;
        border-radius: 50%;
        background: var(--ivory);
        display: flex; align-items: center; justify-content: center;
        font-size: 11px;
        transition: transform 0.25s ease;
      }
      .theme-toggle-track.is-night .theme-toggle-thumb { transform: translateX(20px); }

      /* ---------- News ticker ---------- */
      .news-ticker {
        display: flex; align-items: center;
        background: var(--wine);
        overflow: hidden;
      }
      .news-ticker-label {
        flex-shrink: 0;
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        letter-spacing: 0.1em;
        color: var(--ivory);
        background: rgba(0,0,0,0.2);
        padding: 10px 16px;
      }
      .news-ticker-track-wrap { overflow: hidden; flex: 1; }
      .news-ticker-track {
        display: flex;
        white-space: nowrap;
        animation: ticker-scroll 32s linear infinite;
        width: max-content;
      }
      @keyframes ticker-scroll {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }
      .news-ticker-item {
        display: inline-flex; align-items: center; gap: 8px;
        color: var(--ivory);
        font-size: 13px;
        padding: 10px 28px 10px 0;
      }
      .ticker-tag {
        font-family: 'JetBrains Mono', monospace;
        font-size: 10px;
        letter-spacing: 0.08em;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(255,255,255,0.18);
      }
      .ticker-tag-sport { background: rgba(201,162,75,0.35); }
      .ticker-tag-afro { background: rgba(255,255,255,0.25); }
      .ticker-tag-movies { background: rgba(0,0,0,0.25); }
      .ticker-tag-tech { background: rgba(222,199,136,0.3); }

      /* ---------- Scroll reveal ---------- */
      .reveal {
        opacity: 0;
        transform: translateY(36px);
        transition: opacity 0.8s ease, transform 0.8s ease;
      }
      .reveal.in-view { opacity: 1; transform: translateY(0); }

      /* ---------- 3D tilt cards ---------- */
      .tilt-card { transition: transform 0.15s ease-out; transform-style: preserve-3d; will-change: transform; }

      /* ---------- Parallax ---------- */
      .parallax-layer { will-change: transform; }
      .parallax-section { position: relative; overflow: hidden; }

      /* ---------- Video grid / cards (NouvellesPlay) ---------- */
      .video-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 24px;
      }
      .video-card { cursor: pointer; }
      .video-thumb-wrap {
        position: relative;
        border-radius: 12px;
        overflow: hidden;
        aspect-ratio: 16/9;
        margin-bottom: 14px;
        background: var(--ink);
      }
      .video-thumb { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
      .video-card:hover .video-thumb { transform: scale(1.08); }
      .video-duration {
        position: absolute; bottom: 10px; right: 10px;
        background: rgba(11,15,14,0.8);
        color: var(--ivory);
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        padding: 3px 8px;
        border-radius: 6px;
      }
      .video-play-badge {
        position: absolute; top: 50%; left: 50%;
        transform: translate(-50%, -50%);
        width: 52px; height: 52px;
        border-radius: 50%;
        background: rgba(201,162,75,0.9);
        color: var(--ink);
        display: flex; align-items: center; justify-content: center;
        font-size: 18px;
        opacity: 0;
        transition: opacity 0.2s ease;
      }
      .video-card:hover .video-play-badge { opacity: 1; }
      .video-genre {
        font-family: 'JetBrains Mono', monospace;
        font-size: 10.5px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--brass);
      }
      .video-card-body h4 { font-size: 16px; margin: 8px 0 4px; line-height: 1.3; }
      .video-card-body p { font-size: 13px; color: #6b6457; }

      /* ---------- Video modal ---------- */
      .video-modal-backdrop {
        position: fixed; inset: 0; z-index: 100;
        background: rgba(11,15,14,0.92);
        display: flex; align-items: center; justify-content: center;
        padding: 32px;
      }
      .video-modal {
        background: var(--ink);
        border-radius: 16px;
        overflow: hidden;
        max-width: 900px;
        width: 100%;
        position: relative;
      }
      .video-modal-close {
        position: absolute; top: 14px; right: 14px; z-index: 2;
        width: 34px; height: 34px;
        border-radius: 50%;
        background: rgba(0,0,0,0.5);
        color: var(--ivory);
        font-size: 15px;
      }
      .video-modal-frame-wrap { position: relative; width: 100%; aspect-ratio: 16/9; }
      .video-modal-frame { position: absolute; inset: 0; width: 100%; height: 100%; }
      .video-modal-info { padding: 20px 24px; }
      .video-modal-info h3 { color: var(--ivory); font-size: 20px; margin-bottom: 6px; }
      .video-modal-info p { color: rgba(247,244,238,0.6); font-size: 13px; }

      /* ---------- Movies ---------- */
      .movie-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 28px;
      }
      .movie-poster-wrap {
        position: relative;
        border-radius: 14px;
        overflow: hidden;
        aspect-ratio: 2/3;
        margin-bottom: 16px;
      }
      .movie-poster { width: 100%; height: 100%; object-fit: cover; }
      .movie-release-badge {
        position: absolute; top: 12px; left: 12px;
        background: rgba(201,162,75,0.9);
        color: var(--ink);
        font-family: 'JetBrains Mono', monospace;
        font-size: 10.5px;
        padding: 4px 10px;
        border-radius: 999px;
      }
      .movie-genre {
        font-family: 'JetBrains Mono', monospace;
        font-size: 10.5px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--brass-soft);
      }
      .section-light .movie-genre { color: var(--brass); }
      .movie-card-body h4 { font-size: 18px; margin: 8px 0 6px; }
      .movie-card-body p { font-size: 13px; color: inherit; opacity: 0.7; }

      /* ---------- Tech ---------- */
      .tech-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; }
      .tech-card { display: flex; gap: 20px; align-items: flex-start; }
      .tech-image-wrap { width: 140px; flex-shrink: 0; border-radius: 12px; overflow: hidden; aspect-ratio: 4/3; }
      .tech-image { width: 100%; height: 100%; object-fit: cover; }
      .tech-date {
        font-family: 'JetBrains Mono', monospace;
        font-size: 10.5px;
        letter-spacing: 0.08em;
        color: var(--brass-soft);
      }
      .tech-card-body h4 { color: var(--ivory); font-size: 17px; margin: 6px 0; }
      .tech-card-body p { color: rgba(247,244,238,0.6); font-size: 13.5px; line-height: 1.5; }

      /* ---------- Social feed ---------- */
      .social-feed-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;
      }
      .social-post-card {
        display: block;
        border: 1px solid var(--line-light);
        border-radius: 14px;
        padding: 18px;
        transition: border-color 0.2s ease, transform 0.2s ease;
      }
      .social-post-card:hover { border-color: var(--brass); transform: translateY(-4px); }
      .social-post-head { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
      .social-post-icon { font-size: 16px; }
      .social-post-platform {
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        letter-spacing: 0.05em;
        color: var(--brass);
      }
      .social-post-handle { font-size: 12px; color: #948c7c; }
      .social-post-card p { font-size: 14px; color: #4a463d; line-height: 1.5; }

      /* ---------- Safe image fallback ---------- */
      .safe-image-fallback {
        width: 100%; height: 100%;
        background: linear-gradient(135deg, var(--parch) 0%, var(--brass-soft) 100%);
      }

      /* ---------- Stream page hero ---------- */
      .stream-hero {
        position: relative;
        min-height: 640px;
        background: var(--ink);
        display: flex; flex-direction: column;
        overflow: hidden;
      }
      .stream-hero-bg {
        position: absolute; inset: 0;
        background-size: cover; background-position: center;
        opacity: 0.35;
        filter: blur(2px) saturate(1.2);
        transform: scale(1.1);
      }
      .stream-hero-content {
        position: relative; z-index: 2;
        padding: 100px 56px;
        max-width: 720px;
      }
      .on-dark-btn { border-color: var(--brass); color: var(--brass-soft); margin-top: 8px; }
      .on-dark-btn:hover { background: var(--brass); color: var(--ink); }
      .on-dark-text h2 { color: var(--ivory); }
      .on-dark-text p { color: rgba(247,244,238,0.65) !important; }

      /* ---------- Responsive additions ---------- */
      @media (max-width: 980px) {
        .video-grid { grid-template-columns: repeat(2, 1fr); }
        .movie-grid { grid-template-columns: repeat(2, 1fr); }
        .tech-grid { grid-template-columns: 1fr; }
        .social-feed-grid { grid-template-columns: repeat(2, 1fr); }
        .weather-section-grid { grid-template-columns: 1fr; }
        .nav-right { gap: 10px; }
        .weather-chip-city { display: none; }
      }
      @media (max-width: 600px) {
        .video-grid, .movie-grid, .social-feed-grid { grid-template-columns: 1fr; }
      }

    `}</style>
  );
}