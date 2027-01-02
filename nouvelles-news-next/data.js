/* Shared site data. Original articles live in content/original-articles.json;
   aggregated articles come from Supabase; weather comes from Open-Meteo. */

export const IMAGES = {
  heroLagos:
    "https://images.unsplash.com/photo-1618828665011-0abd973f7e8f?q=80&w=1800&auto=format&fit=crop",
  concert:
    "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=1400&auto=format&fit=crop",
};

export const CATEGORIES = ["Politics", "Business", "Sports", "Entertainment", "Lifestyle", "Health", "Technology"];

/* Watch — real videos from the Nouvelles News YouTube channel
   (@NouvellesNewsNG). Titles verified via YouTube oEmbed 2027-01-02. */
export const YOUTUBE_CHANNEL = "https://www.youtube.com/@NouvellesNewsNG";
export const VIDEOS = [
  { id: "68qL53qIHyY", title: "Learn These 3 Digital Skills in 2027", artist: "Nouvelles News", genre: "Technology", duration: "0:53" },
  { id: "qY6oKQAAMIo", title: "Cover Your Food. Block Lassa Fever", artist: "Nouvelles News", genre: "Health", duration: "0:50" },
  { id: "R6SOVotOr4k", title: "SEYI ON BAIL — 3 DEAD · Tinubu: \"don't turn back\" · ₦21tn borrowing?", artist: "Nouvelles News", genre: "Top Stories", duration: "Short" },
  { id: "cOagHDPh-WE", title: "₦21 Trillion Borrowing? Tinubu Countdown", artist: "Nouvelles News", genre: "Top Stories", duration: "Short" },
  { id: "0w1h8BtOOTU", title: "3 Dead at Lagos Concert? Seyi Vibez Reports to Police", artist: "Nouvelles News", genre: "Top Stories", duration: "Short" },
  { id: "uAyzD5zWcR4", title: "₦69 Trillion Budget? JAMB Deadline", artist: "Nouvelles News", genre: "Top Stories", duration: "Short" },
  { id: "NRqqE1Is25g", title: "4 Dead in Owerri · ₦68tn Budget · MTN 5G Deal", artist: "Nouvelles News", genre: "Top Stories", duration: "Short" },
  { id: "r7_R6axJbXA", title: "12 Dead in Ebonyi · Atiku Subsidy Pledge · $2bn World Bank Loans", artist: "Nouvelles News", genre: "Top Stories", duration: "Short" },
];

export function videoThumb(id) {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}
