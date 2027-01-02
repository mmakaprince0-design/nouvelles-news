import "./globals.css";
import Script from "next/script";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import ThemeShell from "@/components/ThemeShell";
import CookieConsent from "@/components/CookieConsent";

const SITE_URL = "https://nouvelles-news.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Nouvelles News – Latest Nigerian News, Politics, Business & Sports",
  description:
    "Latest Nigerian news and original explainers: politics, business, sports, entertainment, health, technology and lifestyle. Your world. Your news.",
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/rss.xml", title: "Nouvelles News RSS" }] },
  },
  icons: { icon: "/logo-round.png", apple: "/logo-round.png" },
  openGraph: {
    type: "website",
    siteName: "Nouvelles News",
    title: "Nouvelles News",
    description: "Nigeria's biggest stories, explained fast. Your world. Your news.",
    url: SITE_URL,
    images: [{ url: "/logo-round.png", width: 900, height: 900, alt: "Nouvelles News logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nouvelles News",
    description: "Nigeria's biggest stories, explained fast. Your world. Your news.",
    images: ["/logo-round.png"],
  },
  verification: {
    google: "xFHYM2sF-Ca87yVY6zGZLr0Fz38zw0F3g5pekFv-dn4",
    other: {
      "msvalidate.01": "FAC3A57F31D7EACAA1065D72B2DEB8CC",
      "google-adsense-account": "ca-pub-4425913302473261",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      {/* Google Consent Mode v2: denied by default until the reader accepts
          in the cookie banner (a stored "accepted" choice is honoured). */}
      <Script id="google-consent-mode" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          var nnChoice = null;
          try { nnChoice = localStorage.getItem('nn-cookie-consent'); } catch (e) {}
          var nnGranted = nnChoice === 'accepted' ? 'granted' : 'denied';
          gtag('consent', 'default', {
            ad_storage: nnGranted,
            ad_user_data: nnGranted,
            ad_personalization: nnGranted,
            analytics_storage: nnGranted,
            functionality_storage: 'granted',
            security_storage: 'granted',
            wait_for_update: 500
          });
        `}
      </Script>
      <GoogleTagManager gtmId="GTM-NDGPWNCG" />
      <GoogleAnalytics gaId="G-443X5P1Z9Q" />
      {/* Google AdSense Auto ads — one site-wide script, no manual ad units. */}
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4425913302473261"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <body suppressHydrationWarning>
        <ThemeShell>{children}</ThemeShell>
        <CookieConsent />
      </body>
    </html>
  );
}
