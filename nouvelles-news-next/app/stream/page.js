import Dateline from "@/components/Dateline";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import StreamClient from "@/components/StreamClient";
import { fetchVideos } from "@/lib/videos";

export const metadata = {
  title: "NouvellesPlay | Nouvelles News",
  description: "The latest Afrobeats music videos, played straight from YouTube.",
};

export default async function StreamPage() {
  const videos = await fetchVideos(12);

  return (
    <div className="page">
      <Nav dark />
      <section className="category-hero">
        <Nav current="stream" dark />
        <div className="category-hero-content">
          <Dateline label="NOUVELLESPLAY" dark />
          <h1>NouvellesPlay</h1>
          <p>The latest Afrobeats videos, played straight from YouTube.</p>
        </div>
      </section>

      <StreamClient videos={videos} />
      <Footer />
    </div>
  );
}