import { supabase } from "./supabase";
import { VIDEOS } from "../data.js";

function cleanText(value = "") {
  return String(value)
    .replace(/\bcopy\b/gi, "")
    .replace(/#\w+/g, "")
    .replace(/\b\d+(\.\d+)?[MK]\s*views?\b/gi, "")
    .replace(/Bunra\s*B0y/gi, "Burna Boy")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function shapeVideo(row) {
  return {
    id: row.youtube_id,
    title: cleanText(row.title) || "Afrobeats Music Video",
    artist: cleanText(row.channel) || "Official YouTube channel",
    genre: cleanText(row.genre) || "Afrobeats Music",
    duration: row.duration || "",
  };
}

function dedupeVideos(videos) {
  const seen = new Set();
  return videos.filter((v) => {
    const key = v.id || v.title.toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Newest videos from Supabase; falls back to the saved list in data.js.
export async function fetchVideos(limit = 12) {
  try {
    const { data, error } = await supabase
      .from("videos")
      .select("youtube_id,title,channel,duration,genre")
      .eq("hidden", false)
      .order("published_at", { ascending: false })
      .limit(limit);
    if (error || !data || data.length === 0) return dedupeVideos(VIDEOS);
    return dedupeVideos(data.map(shapeVideo));
  } catch {
    return dedupeVideos(VIDEOS);
  }
}
