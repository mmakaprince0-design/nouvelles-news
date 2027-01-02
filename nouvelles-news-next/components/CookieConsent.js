"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "nn-cookie-consent";

function updateConsent(granted) {
  const value = granted ? "granted" : "denied";
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: value,
      ad_user_data: value,
      ad_personalization: value,
      analytics_storage: value,
    });
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [decided, setDecided] = useState(false);

  useEffect(() => {
    let choice = null;
    try {
      choice = localStorage.getItem(STORAGE_KEY);
    } catch {}
    const frame = requestAnimationFrame(() => {
      if (choice === "accepted" || choice === "rejected") {
        setDecided(true);
      } else {
        setVisible(true);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function choose(accepted) {
    try {
      localStorage.setItem(STORAGE_KEY, accepted ? "accepted" : "rejected");
    } catch {}
    updateConsent(accepted);
    setVisible(false);
    setDecided(true);
  }

  if (!visible) {
    if (!decided) return null;
    return (
      <button
        type="button"
        onClick={() => setVisible(true)}
        style={{
          position: "fixed",
          left: 12,
          bottom: 12,
          zIndex: 9998,
          padding: "8px 14px",
          borderRadius: 999,
          border: "1px solid #001048",
          background: "#ffffff",
          color: "#001048",
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
          boxShadow: "0 4px 16px rgba(0,16,72,0.18)",
        }}
      >
        Cookie settings
      </button>
    );
  }

  const buttonBase = {
    flex: 1,
    padding: "13px 16px",
    borderRadius: 999,
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    minHeight: 48,
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      style={{
        position: "fixed",
        left: 12,
        right: 12,
        bottom: 12,
        zIndex: 9999,
        maxWidth: 560,
        margin: "0 auto",
        background: "#ffffff",
        color: "#001048",
        borderRadius: 20,
        padding: "18px 18px 16px",
        boxShadow: "0 12px 40px rgba(0,16,72,0.28)",
        fontFamily: "inherit",
      }}
    >
      <p style={{ margin: "0 0 6px", fontSize: 17, fontWeight: 800 }}>
        We value your privacy
      </p>
      <p style={{ margin: "0 0 14px", fontSize: 14, lineHeight: 1.55, color: "#33406b" }}>
        We use cookies to understand how you read Nouvelles News and to show
        ads through Google AdSense that help keep the site free. Accept for
        personalised ads and analytics, or reject and we will keep those
        cookies off. Read our{" "}
        <a href="/privacy-policy/" style={{ color: "#c8102e", fontWeight: 700 }}>
          Privacy Policy
        </a>
        .
      </p>
      <div style={{ display: "flex", gap: 10 }}>
        <button
          type="button"
          onClick={() => choose(false)}
          style={{
            ...buttonBase,
            background: "#ffffff",
            color: "#001048",
            border: "2px solid #001048",
          }}
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => choose(true)}
          style={{
            ...buttonBase,
            background: "#c8102e",
            color: "#ffffff",
            border: "2px solid #c8102e",
          }}
        >
          Accept
        </button>
      </div>
    </div>
  );
}
