import defaultShareImage from "@/assets/media/dubai-skyline-share.jpg.asset.json";

/** Public origin used for canonical, og:url and share-image URLs. */
export const SITE_URL = "https://oddconceptsdigital.com";

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** 1200x630 landscape share image used when a page has none of its own. */
export const DEFAULT_SHARE_IMAGE = absoluteUrl(defaultShareImage.url);

interface PageHeadInput {
  /** Route path, e.g. "/services". */
  path: string;
  title: string;
  description: string;
  /** Site-relative or absolute URL of a 1200x630 share image. */
  image?: string;
}

/** Per-route head tags: unique title/description, absolute og:url, share image and self canonical. */
export function pageHead({ path, title, description, image }: PageHeadInput) {
  const url = absoluteUrl(path);
  const shareImage = image ? absoluteUrl(image) : DEFAULT_SHARE_IMAGE;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: shareImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: shareImage },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
