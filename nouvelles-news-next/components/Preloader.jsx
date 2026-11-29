"use client";
import { useEffect, useState } from "react";

const MIN_MS = 1400; // shortest time the loading screen stays up

export default function Preloader() {
  const [phase, setPhase] = useState("show"); // show -> hide -> gone

  useEffect(() => {
    const start = Date.now();
    let finished = false;
    const timers = [];
    document.body.style.overflow = "hidden";

    function finish() {
      if (finished) return;
      finished = true;
      const wait = Math.max(0, MIN_MS - (Date.now() - start));
      timers.push(
        setTimeout(() => {
          setPhase("hide");
          timers.push(
            setTimeout(() => {
              setPhase("gone");
              document.body.style.overflow = "";
            }, 600)
          );
        }, wait)
      );
    }

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    timers.push(setTimeout(finish, 4000)); // safety: never block the page for long

    return () => {
      window.removeEventListener("load", finish);
      timers.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`preloader ${phase === "hide" ? "is-hiding" : ""}`}
      role="status"
      aria-label="Loading Nouvelles News"
    >
      <div className="preloader-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-round.png" alt="" className="preloader-logo" />
        <div className="preloader-bar">
          <span />
        </div>
      </div>
    </div>
  );
}