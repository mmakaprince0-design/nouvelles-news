import { CATEGORIES } from "../data.js";

export const SITE = {
  name: "Nouvelles News",
  url: "https://nouvelles-news.com",
  email: "mmakaprince0@gmail.com",
  updated: "January 1, 2027",
  year: String(new Date().getFullYear()),
  founder: "Prince Mmaka",
  location: "Port Harcourt, Nigeria",
};

// Verified accounts only. TikTok stays off the site until Prince approves it;
// no Facebook Page / Instagram link until ownership is verified and connected.
export const SOCIAL = [
  { label: "X", url: "https://x.com/Nouvellesnex" },
  { label: "YouTube", url: "https://www.youtube.com/@NouvellesNewsNG" },
  { label: "WhatsApp", url: "https://whatsapp.com/channel/0029VbEXIM0KwqSXw89bhB1E" },
  { label: "LinkedIn", url: "https://www.linkedin.com/company/nouvellesnews/" },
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
