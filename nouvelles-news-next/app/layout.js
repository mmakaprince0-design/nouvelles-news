import "./globals.css";
import { GoogleTagManager } from "@next/third-parties/google";
import ThemeShell from "@/components/ThemeShell";
import Preloader from "@/components/Preloader";

const SITE_URL = "https://nouvelles-news.web.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Nouvelles News – Latest Nigerian News, Politics, Business & Sports",
  description:
    "Latest Nigerian news: politics, business, sports, entertainment and lifestyle, plus live weather for every state. Your world. Your news.",
  openGraph: {
    type: "website",
    siteName: "Nouvelles News",
    title: "Nouvelles News",
    description: "Your world. Your news.",
    url: SITE_URL,
    images: [{ url: "/logo.png", width: 900, height: 724 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nouvelles News",
    description: "Your world. Your news.",
    images: ["/logo.png"],
  },
  verification: {
    google: "xFHYM2sF-Ca87yVY6zGZLr0Fz38zw0F3g5pekFv-dn4",
    other: { "msvalidate.01": "FAC3A57F31D7EACAA1065D72B2DEB8CC" },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <GoogleTagManager gtmId="GTM-NDGPWNCG" />
      <body suppressHydrationWarning>
        <Preloader />
        <ThemeShell>{children}</ThemeShell>
      </body>
    </html>
  );
}