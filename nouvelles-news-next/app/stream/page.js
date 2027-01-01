import Dateline from "@/components/Dateline";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import StreamClient from "@/components/StreamClient";
import { fetchVideos } from "@/lib/videos";

export const metadata = {
  title: "NouvellesPlay · Afrobeats Music Videos | Nouvelles News",
  description: "Entertainment and Afrobeats music videos, played from YouTube.",
  alternates: { canonical: "/stream/" },
};

export default async function StreamPage() {
  const videos = await fetchVideos(12);
  return (
    <div className="page">
      <Nav dark />
      <section className="category-hero">
        <div className="category-hero-content">
          <Dateline label="ENTERTAINMENT · MUSIC" dark />
          <h1>NouvellesPlay</h1>
          <p>Afrobeats music videos from YouTube. This is entertainment, separate from Nouvelles News reporting.</p>
        </div>
      </section>
      <StreamClient videos={videos} />
      <Footer />
    </div>
  );
}
