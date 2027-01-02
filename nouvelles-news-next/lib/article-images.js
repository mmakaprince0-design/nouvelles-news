// Every article must render with an image. When a story has no usable
// photo (missing, empty, or logo-only), it gets a branded category
// illustration, credited honestly as an illustration — never presented
// as a news photo and never hotlinked from a publisher.
export const CATEGORY_FALLBACK_IMAGES = {
  Politics: "/fallbacks/politics.svg",
  Business: "/fallbacks/business.svg",
  Sports: "/fallbacks/sports.svg",
  Sport: "/fallbacks/sports.svg",
  Entertainment: "/fallbacks/entertainment.svg",
  Lifestyle: "/fallbacks/lifestyle.svg",
  Health: "/fallbacks/health.svg",
  Technology: "/fallbacks/technology.svg",
  News: "/fallbacks/news.svg",
};

export const FALLBACK_IMAGE_CREDIT = "Nouvelles News illustration";

export function categoryFallbackImage(category) {
  return CATEGORY_FALLBACK_IMAGES[String(category || "News").trim()] || CATEGORY_FALLBACK_IMAGES.News;
}

export function isUsableArticleImage(image) {
  const value = String(image || "").trim();
  if (!value) return false;
  if (/logo/i.test(value)) return false;
  return true;
}

export function ensureArticleImage({ image, imageCredit, category }) {
  if (isUsableArticleImage(image)) {
    return { image, imageCredit: imageCredit || "File photo" };
  }
  return { image: categoryFallbackImage(category), imageCredit: FALLBACK_IMAGE_CREDIT };
}
