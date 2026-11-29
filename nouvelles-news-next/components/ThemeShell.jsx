"use client";
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext({ theme: "night", toggleTheme: () => {} });
export const useTheme = () => useContext(ThemeContext);

export default function ThemeShell({ children }) {
  const [theme, setTheme] = useState("day");
  const toggleTheme = () => setTheme((t) => (t === "night" ? "day" : "night"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`nouvelles-root ${theme === "day" ? "day-mode" : "night-mode"}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}