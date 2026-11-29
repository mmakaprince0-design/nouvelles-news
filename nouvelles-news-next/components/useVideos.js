"use client";
import { useEffect, useState } from "react";
import { fetchVideos } from "@/lib/videos";

export default function useVideos(initial, limit = 12) {
  const [videos, setVideos] = useState(initial);

  useEffect(() => {
    let cancelled = false;
    fetchVideos(limit).then((list) => {
      if (!cancelled && list.length) setVideos(list);
    });
    return () => {
      cancelled = true;
    };
  }, [limit]);

  return videos;
}