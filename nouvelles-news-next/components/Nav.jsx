"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import SocialLinks from "./SocialLinks.jsx";
import { useTheme } from "./ThemeShell.jsx";
import { MAIN_LINKS, EXTRA_LINKS, activeSocial } from "@/lib/site";

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href.replace(/\/$/, ""));
}

export default function Nav() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="site-nav">
        <Logo />
        <nav className="nav-links" aria-label="Main">
          {MAIN_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link ${isActive(pathname, l.href) ? "active" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav-right">
          <ThemeToggle mode={theme} onToggle={toggleTheme} />
          <Link href="/#newsletter" className="nav-subscribe">
            Subscribe
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="menu-bars" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`}>
        <button
          type="button"
          className="mobile-menu-backdrop"
          aria-label="Close menu"
          tabIndex={open ? 0 : -1}
          onClick={close}
        />
        <nav className="mobile-menu-panel" aria-label="Mobile">
          <div className="mobile-menu-head">
            <span className="mobile-menu-title">Menu</span>
            <button
              type="button"
              className="mobile-menu-close"
              aria-label="Close menu"
              onClick={close}
            >
              ✕
            </button>
          </div>

          {MAIN_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className={`mobile-menu-link ${isActive(pathname, l.href) ? "active" : ""}`}
            >
              {l.label}
            </Link>
          ))}

          <p className="mobile-menu-sub">Company</p>
          {EXTRA_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className={`mobile-menu-link ${isActive(pathname, l.href) ? "active" : ""}`}
            >
              {l.label}
            </Link>
          ))}

          <Link href="/#newsletter" onClick={close} className="mobile-menu-cta">
            Join the newsletter
          </Link>

          {activeSocial().length > 0 && (
            <>
              <p className="mobile-menu-sub">Follow us</p>
              <SocialLinks />
            </>
          )}
        </nav>
      </div>
    </>
  );
}