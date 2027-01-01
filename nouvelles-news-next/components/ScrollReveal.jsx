"use client";
import React, { useEffect, useRef, useState } from "react";

/* Wrap any section in <ScrollReveal> to fade + slide it into view
   the first time it crosses into the viewport while scrolling. */
export default function ScrollReveal({ children, className = "", delay = 0, as: Tag = "div" }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Fallback: guarantee visibility even if IntersectionObserver
    // never fires (known iOS Safari edge case with dynamic toolbars)
    const hasObserver = "IntersectionObserver" in window;
    const fallback = setTimeout(() => setInView(true), hasObserver ? 1200 : 0);

    if (!hasObserver) {
      return () => clearTimeout(fallback);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          clearTimeout(fallback);
          observer.unobserve(el);
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "in-view" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}