import { supabase } from "./supabase";
import { VIDEOS } from "../data.js";

export function shapeVideo(row) {
  return {
    id: row.youtube_id,
    title: row.title,
    artist: row.channel || "",
    genre: row.genre || "Afrobeats",
    duration: row.duration || "",
  };
}

// newest videos from Supabase; falls back to the saved list in data.js
export async function fetchVideos(limit = 12) {
  try {
    const { data, error } = await supabase
      .from("videos")
      .select("youtube_id,title,channel,duration,genre")
      .eq("hidden", false)
      .order("published_at", { ascending: false })
      .limit(limit);
    if (error || !data || data.length === 0) return VIDEOS;
    return data.map(shapeVideo);
  } catch {
    return VIDEOS;
  }
}