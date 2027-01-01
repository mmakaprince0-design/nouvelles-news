import { CATEGORIES } from "../data.js";

export const SITE = {
  name: "Nouvelles News",
  url: "https://nouvelles-news.com",
  email: "nouvellesnews004@gmail.com",
  updated: "January 1, 2027",
  year: String(new Date().getFullYear()),
  founder: "Prince Mmaka",
  location: "Port Harcourt, Nigeria",
};

export const SOCIAL = [
  { label: "Facebook", url: "" },
  { label: "X", url: "https://x.com/Nouvellesnex" },
  { label: "Instagram", url: "" },
  { label: "TikTok", url: "https://www.tiktok.com/@nouvellesnews651950" },
  { label: "YouTube", url: "https://youtube.com/@nouvellesnewsng" },
  { label: "Telegram", url: "" },
  { label: "WhatsApp", url: "https://whatsapp.com/channel/0029VbEXIM0KwqSXw89bhB1E" },
];

export const activeSocial = () => SOCIAL.filter((s) => s.url && s.url.startsWith("http"));

export const MAIN_LINKS = [
  { label: "Home", href: "/" },
  ...CATEGORIES.map((c) => ({ label: c, href: `/category/${c}/` })),
  { label: "Watch", href: "/stream/" },
  { label: "Search", href: "/search/" },
];

export const EXTRA_LINKS = [
  { label: "About", href: "/about/" },
  { label: "Our Team", href: "/authors/" },
  { label: "Contact", href: "/contact/" },
  { label: "Editorial Policy", href: "/editorial-policy/" },
  { label: "Corrections", href: "/corrections/" },
  { label: "Advertise", href: "/advertise/" },
  { label: "Terms of Use", href: "/terms/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
];
