import React from "react";
import Logo from "./Logo.jsx";
import { CATEGORIES } from "../data.js";

export default function Footer({ onNav }) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Logo dark onClick={() => onNav("home")} />
        <p>Nigeria, considered.</p>
      </div>
      <div className="footer-cols">
        <div>
          <h5>Sections</h5>
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => onNav("category", c)}>
              {c}
            </button>
          ))}
        </div>
        <div>
          <h5>Company</h5>
          <button onClick={() => onNav("home")}>About</button>
          <button onClick={() => onNav("stream")}>NouvellesPlay</button>
          <button onClick={() => onNav("home")}>Contact</button>
          <button onClick={() => onNav("home")}>Careers</button>
        </div>
        <div>
          <h5>Follow</h5>
          <button onClick={() => onNav("home")}>Twitter / X</button>
          <button onClick={() => onNav("home")}>Instagram</button>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Nouvelles. All rights reserved.</span>
      </div>
    </footer>
  );
}