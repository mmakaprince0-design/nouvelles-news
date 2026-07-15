/* ============================================================
   NOUVELLES — Nigeria News & Entertainment
   Shared data: fonts, images, article content, categories.
   ============================================================ */

export const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
`;

export const IMAGES = {
  heroLagos:
    "https://images.unsplash.com/photo-1618828665011-0abd973f7e8f?q=80&w=1800&auto=format&fit=crop",
  naira:
    "https://images.unsplash.com/photo-1632934478355-4a9259195d2c?q=80&w=900&auto=format&fit=crop",
  afrobeats:
    "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=900&auto=format&fit=crop",
  stadium:
    "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=900&auto=format&fit=crop",
  assembly:
    "https://images.unsplash.com/photo-1555848962-6e79363ec58f?q=80&w=900&auto=format&fit=crop",
  lagosStreet:
    "https://images.unsplash.com/photo-1565111373188-39db0f9d4cf3?q=80&w=900&auto=format&fit=crop",
  fashion:
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=900&auto=format&fit=crop",
  concert:
    "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=1400&auto=format&fit=crop",
  portrait1:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  portrait2:
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
};

export const ARTICLES = [
  {
    id: "naira-reserves-q2",
    category: "Business",
    accent: "brass",
    headline: "Naira Steadies as External Reserves Climb Past $40bn",
    dek: "Analysts credit the CBN's tighter FX policy and a quiet rebound in oil receipts for the currency's calmest quarter since 2023.",
    image: IMAGES.naira,
    author: "Folake Adeyemi",
    date: "Jun 22, 2026",
    readTime: "6 min read",
    location: "LAGOS",
    body: [
      "The naira held within a narrow band against the dollar for a third straight week, as fresh data from the Central Bank of Nigeria showed external reserves crossing the $40 billion mark for the first time in over two years.",
      "Currency traders in Lagos described the calm as 'unusual but welcome,' pointing to tighter foreign exchange rules introduced earlier this year and a steadier flow of dollar receipts from crude exports.",
      "Still, economists caution that the stability is fragile. 'One shock to oil prices and we're back to where we were,' said one Lagos-based analyst, who asked not to be named because his firm has ongoing dealings with the CBN.",
      "The apex bank has not commented publicly on the reserve figures beyond a brief statement noting 'continued discipline in FX management.' Markets will be watching the next MPC meeting closely for signals on rate direction.",
    ],
  },
  {
    id: "burna-boy-stadium",
    category: "Entertainment",
    accent: "wine",
    headline: "Burna Boy Announces First-Ever Lagos Stadium Show",
    dek: "The Grammy winner returns home for a single night at the National Stadium, with tickets expected to sell out within hours.",
    image: IMAGES.afrobeats,
    author: "Chiamaka Obi",
    date: "Jun 21, 2026",
    readTime: "4 min read",
    location: "LAGOS",
    body: [
      "Burna Boy will headline a one-night show at the National Stadium in Lagos this September, his management confirmed Sunday, marking the first time the artist has played a stadium-scale show in his home city.",
      "The announcement, made via a short video on his social channels, gave no support act details but promised 'the biggest production this city has ever seen.'",
      "Industry insiders expect the show to be a significant test of Nigeria's live-event infrastructure, with promoters reportedly in talks to expand stadium capacity for the date.",
      "Tickets go on sale Friday. Fans should expect demand to outstrip supply quickly, organisers say.",
    ],
  },
  {
    id: "assembly-budget-debate",
    category: "Politics",
    accent: "brass",
    headline: "National Assembly Resumes Budget Debate Amid Walkout Threats",
    dek: "Opposition lawmakers say key infrastructure allocations were altered without committee approval, setting up a tense week ahead.",
    image: IMAGES.assembly,
    author: "Tunde Bakare Jr.",
    date: "Jun 20, 2026",
    readTime: "7 min read",
    location: "ABUJA",
    body: [
      "Lawmakers returned to the floor Monday to continue debate on the amended 2026 budget, with several opposition members threatening to walk out over what they call unauthorised changes to capital expenditure lines.",
      "At the centre of the dispute is a reported reallocation of road and rail funding, which committee members say was altered after the budget had already cleared review.",
      "Leadership in the lower chamber has dismissed the claims as 'procedural noise,' insisting all changes followed standard appropriations practice.",
      "A final vote is expected before the end of the month, though several members privately say a delay is increasingly likely.",
    ],
  },
  {
    id: "super-eagles-qualifiers",
    category: "Sports",
    accent: "brass",
    headline: "Super Eagles Edge Cape Verde in World Cup Qualifier Thriller",
    dek: "A stoppage-time winner from the bench sends a packed Abuja crowd into delirium and keeps Nigeria's qualification hopes alive.",
    image: IMAGES.stadium,
    author: "Emeka Nwosu",
    date: "Jun 19, 2026",
    readTime: "5 min read",
    location: "ABUJA",
    body: [
      "Nigeria came from behind to beat Cape Verde 2-1 in a tense World Cup qualifier at the Moshood Abiola Stadium, with substitute Victor Osimhen's 91st-minute strike sealing the win.",
      "The result keeps the Super Eagles in contention for an automatic qualification spot, though the head coach admitted post-match that 'we made this harder than it needed to be.'",
      "Cape Verde had led for much of the second half before a defensive reshuffle let Nigeria find space down the flanks.",
      "Nigeria's next qualifier comes in September, away to a Libya side that has been the surprise package of the group.",
    ],
  },
  {
    id: "lagos-fashion-week",
    category: "Lifestyle",
    accent: "wine",
    headline: "Lagos Fashion Week Returns With a Younger, Bolder Lineup",
    dek: "This year's roster leans heavily on independent designers under 30, signalling a generational shift in Nigeria's fashion scene.",
    image: IMAGES.fashion,
    author: "Aisha Lawal",
    date: "Jun 18, 2026",
    readTime: "5 min read",
    location: "LAGOS",
    body: [
      "Organisers of Lagos Fashion Week unveiled this year's designer lineup, with more than half the roster making their runway debut.",
      "The shift reflects a broader change in the city's creative economy, where independent labels are increasingly bypassing traditional retail in favour of direct-to-consumer drops.",
      "'We wanted the week to feel like where the industry is actually going, not where it's been,' said the event's creative director.",
      "Shows run over four days at the Federal Palace Hotel, with select pieces livestreamed for the first time this year.",
    ],
  },
  {
    id: "lagos-brt-expansion",
    category: "Business",
    accent: "brass",
    headline: "Lagos to Expand BRT Network to Six New Corridors by 2027",
    dek: "The state government says the expansion will cut average commute times by nearly a third along the city's most congested routes.",
    image: IMAGES.lagosStreet,
    author: "Folake Adeyemi",
    date: "Jun 17, 2026",
    readTime: "4 min read",
    location: "LAGOS",
    body: [
      "The Lagos State government announced plans to add six new Bus Rapid Transit corridors over the next 18 months, in what officials describe as the largest single expansion of the network since its launch.",
      "Transport authorities say the new routes target the Ikorodu, Epe and Badagry axes, areas that have seen the fastest population growth in the state over the past decade.",
      "Commuter groups have welcomed the announcement but urged the state to fix existing corridors first. 'New routes mean nothing if the buses we already have keep breaking down,' one commuter association said.",
      "Funding details have not been fully disclosed, though officials hinted at a mix of state revenue and a multilateral infrastructure loan.",
    ],
  },
];

export const CATEGORIES = ["Politics", "Entertainment", "Business", "Sports", "Lifestyle", "Opinion"];

/* ---------- NouvellesPlay — Afrobeats video streaming ---------- */
/* Real, verified YouTube IDs — safe to embed. */
export const VIDEOS = [
  {
    id: "421w1j87fEM",
    title: "Last Last (Official Music Video)",
    artist: "Burna Boy",
    genre: "Afrobeats",
    views: "142M views",
    duration: "3:24",
  },
  {
    id: "WcIcVapfqXw",
    title: "Calm Down (with Selena Gomez)",
    artist: "Rema",
    genre: "Afrobeats",
    views: "890M views",
    duration: "3:59",
  },
  {
    id: "jipQpjUA_o8",
    title: "Essence (Official Video) ft. Tems",
    artist: "Wizkid",
    genre: "Afrobeats",
    views: "210M views",
    duration: "4:11",
  },
  {
    id: "fXl5dPuiJa0",
    title: "Joha (Official Video)",
    artist: "Asake",
    genre: "Afrobeats",
    views: "38M views",
    duration: "3:12",
  },
];

/* Thumbnails are pulled directly from YouTube's own CDN, so they always load. */
export function videoThumb(id) {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

/* ---------- New movie releases ---------- */
export const MOVIES = [
  {
    id: "the-last-heir",
    title: "The Last Heir",
    tagline: "A Lagos dynasty. One secret that could burn it all down.",
    genre: "Drama / Thriller",
    releaseDate: "Jul 18, 2026",
    poster:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "orbit",
    title: "Orbit",
    tagline: "Nigeria's first crewed spaceflight drama, told in real time.",
    genre: "Sci-Fi",
    releaseDate: "Aug 2, 2026",
    poster:
      "https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "danfo",
    title: "Danfo",
    tagline: "One bus, one night, and everyone on it has somewhere to be.",
    genre: "Comedy / Drama",
    releaseDate: "Jul 25, 2026",
    poster:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=800&auto=format&fit=crop",
  },
];

/* ---------- New technology releases ---------- */
export const TECH_RELEASES = [
  {
    id: "solarpay-chip",
    title: "SolarPay Unveils Offline-First POS Chip",
    blurb: "A new payment chip built for Nigeria's patchy connectivity, letting vendors accept cards without data.",
    date: "Jul 10, 2026",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "afri-fold",
    title: "First Locally-Assembled Foldable Phone Ships",
    blurb: "A Lagos-based assembler begins shipping its debut foldable, priced for the mid-tier market.",
    date: "Jul 8, 2026",
    image:
      "https://images.unsplash.com/photo-1592286927505-1def25115481?q=80&w=800&auto=format&fit=crop",
  },
];

/* ---------- Breaking headlines ticker ---------- */
export const HEADLINES = [
  { tag: "SPORT", text: "Super Eagles jump two spots in latest FIFA rankings" },
  { tag: "AFROBEATS", text: "Burna Boy teases surprise collaboration on Instagram" },
  { tag: "MOVIES", text: "\"The Last Heir\" sets new pre-sale record for a Nollywood release" },
  { tag: "TECH", text: "SolarPay's offline POS chip begins nationwide rollout" },
  { tag: "SPORT", text: "Lagos to host qualifying rounds for 2027 continental championship" },
  { tag: "AFROBEATS", text: "Rema announces first arena tour across West Africa" },
];

/* ---------- Cross-platform social pulse ---------- */
export const SOCIAL_POSTS = [
  {
    platform: "X",
    handle: "@naijasports",
    text: "Super Eagles training camp opens in Abuja ahead of September qualifier. Energy is different this time.",
    url: "https://twitter.com",
  },
  {
    platform: "Instagram",
    handle: "@lagosfashionweek",
    text: "Backstage at Federal Palace — the new generation of designers is not playing it safe this season.",
    url: "https://instagram.com",
  },
  {
    platform: "TikTok",
    handle: "@afrobeatsdaily",
    text: "This Asake x Burna Boy mashup edit has 4M plays and counting. The clubs are not ready.",
    url: "https://tiktok.com",
  },
  {
    platform: "YouTube",
    handle: "@nouvellesplay",
    text: "New upload: our full sit-down with the director of \"Danfo\" ahead of its July premiere.",
    url: "https://youtube.com",
  },
];

/* ---------- Weather (mock broadcast data — wire to a live API in production) ---------- */
export const WEATHER = {
  city: "Lagos",
  tempC: 29,
  condition: "Partly Cloudy",
  high: 32,
  low: 24,
  humidity: 78,
  updated: "Just now",
  forecast: [
    { day: "Mon", tempC: 31, condition: "Sunny" },
    { day: "Tue", tempC: 29, condition: "Cloudy" },
    { day: "Wed", tempC: 27, condition: "Rain" },
    { day: "Thu", tempC: 30, condition: "Sunny" },
  ],
};