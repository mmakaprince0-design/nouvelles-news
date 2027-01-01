/* Shared site data. Original articles live in content/original-articles.json;
   aggregated articles come from Supabase; weather comes from Open-Meteo. */

export const IMAGES = {
  heroLagos:
    "https://images.unsplash.com/photo-1618828665011-0abd973f7e8f?q=80&w=1800&auto=format&fit=crop",
  concert:
    "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=1400&auto=format&fit=crop",
};

export const CATEGORIES = ["Politics", "Business", "Sports", "Entertainment", "Lifestyle", "Health", "Technology"];

/* NouvellesPlay — entertainment/music videos (YouTube embeds, official channels where available). */
export const VIDEOS = [
  { id: "421w1j87fEM", title: "Last Last (Official Music Video)", artist: "Burna Boy", genre: "Afrobeats Music", duration: "3:24" },
  { id: "WcIcVapfqXw", title: "Calm Down (with Selena Gomez)", artist: "Rema", genre: "Afrobeats Music", duration: "3:59" },
  { id: "jipQpjUA_o8", title: "Essence (Official Video) ft. Tems", artist: "Wizkid", genre: "Afrobeats Music", duration: "4:11" },
  { id: "fXl5dPuiJa0", title: "Joha (Official Video)", artist: "Asake", genre: "Afrobeats Music", duration: "3:12" },
];

export function videoThumb(id) {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}
