// Image alt text must describe the matched story, not repeat a bare
// headline or leave informative images blank for search/accessibility.
// Decorative images are handled at their call sites with alt="".
const GENERIC_ALT = /^(image|photo|picture|thumbnail|news|nouvelles news|untitled)$/i;

function clean(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function truncate(value, max = 180) {
  const text = clean(value);
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

export function articleImageAlt(article = {}) {
  const headline = clean(article.headline || article.title);
  const category = clean(article.category) || "News";
  const author = clean(article.author);
  const explicit = clean(article.imageAlt || article.image_alt);
  const image = clean(article.image || article.imageUrl || article.image_url);
  const credit = clean(article.imageCredit || article.image_credit);
  const isIllustration =
    article.isOriginal ||
    image.startsWith("/articles/") ||
    image.startsWith("/fallbacks/") ||
    /illustration/i.test(credit);

  // Keep a genuinely descriptive supplied alt. The original-article
  // seed copied each title into imageAlt, so title-only values are
  // expanded below into a unique, matched description.
  if (explicit && explicit.toLowerCase() !== headline.toLowerCase() && !GENERIC_ALT.test(explicit)) {
    return truncate(explicit);
  }

  const kind = isIllustration ? `${category} illustration` : `${category} story image`;
  const byline = author ? ` by ${author}` : "";
  const summary = clean(article.dek || article.summary || article.description);
  const detail = summary && summary.toLowerCase() !== headline.toLowerCase()
    ? `: ${truncate(summary, 110)}`
    : "";
  return truncate(`${kind} for “${headline || "Nouvelles News story"}”${byline}${detail}`);
}

export function authorImageAlt(author = {}) {
  const name = clean(author.name || author.author) || "Nouvelles News author";
  const role = clean(author.role);
  return role
    ? `Portrait of ${name}, ${role} at Nouvelles News`
    : `Portrait of ${name} at Nouvelles News`;
}

export function videoImageAlt(video = {}) {
  const title = clean(video.title) || "Nouvelles News video";
  const genre = clean(video.genre);
  return truncate(`Thumbnail for the Nouvelles News${genre ? ` ${genre}` : ""} video “${title}”`);
}
