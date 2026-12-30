import { CATEGORIES } from "../data.js";

export const SITE = {
  name: "Nouvelles News",
  url: "https://nouvelles-news.web.app",
  email: "nouvellesnews004@gmail.com", // replace with your public contact email
  updated: "November 25, 2026",
  year: "2026",
};

// Paste each account's full address between the quotes. Empty ones stay hidden.
export const SOCIAL = [
  { label: "Facebook", url: "" },
  { label: "X", url: "https://x.com/Nouvellesnex" },
  { label: "Instagram", url: "" },
  { label: "TikTok", url: "" },
  { label: "YouTube", url: "https://youtube.com/@nouvellesnewsng" },
  { label: "Telegram", url: "" },
  { label: "WhatsApp", url: "https://whatsapp.com/channel/0029VbEXIM0KwqSXw89bhB1E" },
];

export const activeSocial = () =>
  SOCIAL.filter((s) => s.url && s.url.startsWith("http"));

export const MAIN_LINKS = [
  { label: "Home", href: "/" },
  ...CATEGORIES.map((c) => ({ label: c, href: `/category/${c}/` })),
  { label: "Watch", href: "/stream/" },
];

export const EXTRA_LINKS = [
  { label: "About", href: "/about/" },
  { label: "Our Team", href: "/authors/" },
  { label: "Editorial Policy", href: "/editorial-policy/" },
  { label: "Contact", href: "/contact/" },
  { label: "Terms of Use", href: "/terms/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
];