"use client";
import Link from "next/link";
import Logo from "./Logo.jsx";
import SocialLinks from "./SocialLinks.jsx";
import { SITE, activeSocial } from "@/lib/site";
import { CATEGORIES } from "../data.js";

export default function Footer() {
  const hasSocial = activeSocial().length > 0;

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Logo />
        <p>Your world. Your news.</p>
      </div>
      <div className="footer-cols">
        <div>
          <h5>Sections</h5>
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/category/${c}/`}>
              {c}
            </Link>
          ))}
          <Link href="/stream/">NouvellesPlay</Link>
        </div>
        <div>
          <h5>Company</h5>
          <Link href="/">Home</Link>
          <Link href="/about/">About</Link>
          <Link href="/authors/">Our Team</Link>
          <Link href="/editorial-policy/">Editorial Policy</Link>
          <Link href="/contact/">Contact</Link>
          <Link href="/terms/">Terms of Use</Link>
          <Link href="/privacy-policy/">Privacy Policy</Link>
        </div>
        {hasSocial && (
          <div>
            <h5>Follow</h5>
            <SocialLinks variant="list" />
          </div>
        )}
      </div>
      <div className="footer-bottom">
        <span>© {SITE.year} Nouvelles News. All rights reserved.</span>
        <span>Headlines and summaries link to their original publishers.</span>
      </div>
    </footer>
  );
}