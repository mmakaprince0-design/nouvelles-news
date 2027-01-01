"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import SocialLinks from "./SocialLinks.jsx";
import { useTheme } from "./ThemeShell.jsx";
import { MAIN_LINKS, EXTRA_LINKS, activeSocial } from "@/lib/site";

const DESKTOP_QUERY = "(min-width: 1180px)";

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href.replace(/\/$/, ""));
}

export default function Nav() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const closeBtnRef = useRef(null);

  const close = useCallback(() => setOpen(false), []);

  // close after moving to another page (adjust state during render)
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  // close if the screen becomes wide (rotating a tablet, resizing a window)
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => {
      if (e.matches) setOpen(false);
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  // lock the page behind the menu (this works on iPhone too), then restore the scroll position
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const scrollY = window.scrollY;
    const prev = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.width = prev.width;
      body.style.overflow = prev.overflow;
      window.scrollTo(0, scrollY);
      menuBtnRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header className="site-nav">
        <Logo />

        <nav className="nav-links" aria-label="Main">
          {MAIN_LINKS.map((l) => {
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`nav-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-right">
          <ThemeToggle mode={theme} onToggle={toggleTheme} />
          <Link href="/#newsletter" className="nav-subscribe">
            Subscribe
          </Link>
          <button
            ref={menuBtnRef}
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

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
      >
        <button
          type="button"
          className="mobile-menu-backdrop"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={close}
        />
        <nav className="mobile-menu-panel" aria-label="Mobile">
          <div className="mobile-menu-head">
            <span className="mobile-menu-title">Menu</span>
            <button
              ref={closeBtnRef}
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