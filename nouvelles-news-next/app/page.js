import { getArticles } from "@/lib/articles";
import { fetchVideos } from "@/lib/videos";
import HomeClient from "@/components/HomeClient";

export default async function Page() {
  const [articles, videos] = await Promise.all([getArticles(), fetchVideos(12)]);
  return <HomeClient articles={articles} videos={videos} />;
}