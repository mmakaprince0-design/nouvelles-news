import Dateline from "@/components/Dateline";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import StreamClient from "@/components/StreamClient";
import { fetchVideos } from "@/lib/videos";

export const metadata = {
  title: "Watch Nouvelles News · Latest Videos | Nouvelles News",
  description: "Latest videos from the Nouvelles News YouTube channel @NouvellesNewsNG.",
  alternates: { canonical: "/stream/" },
};

export default async function StreamPage() {
  const videos = await fetchVideos(12);
  return (
    <div className="page">
      <Nav dark />
      <section className="category-hero">
        <div className="category-hero-content">
          <Dateline label="YOUTUBE · @NOUVELLESNEWSNG" dark />
          <h1>Watch Nouvelles News</h1>
          <p>Latest videos from our YouTube channel. <a href="https://www.youtube.com/@NouvellesNewsNG" target="_blank" rel="noopener noreferrer">Subscribe on YouTube →</a></p>
        </div>
      </section>
      <StreamClient videos={videos} />
      <Footer />
    </div>
  );
}
