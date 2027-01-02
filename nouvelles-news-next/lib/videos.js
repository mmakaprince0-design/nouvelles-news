import { VIDEOS } from "../data.js";

// Watch section shows only real videos from Prince's YouTube channel
// @NouvellesNewsNG (see data.js). No third-party music videos.
export async function fetchVideos(limit = 12) {
  return VIDEOS.slice(0, limit);
}
