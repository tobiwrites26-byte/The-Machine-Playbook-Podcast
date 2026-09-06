// Single source of truth for the site's canonical origin and head metadata.
export const SITE_URL = "https://themoneyplaybookpod.com";
export const SITE_NAME = "The Money Playbook Podcast";
export const FEED_PATH = "/feed.xml";

/** Build an absolute URL from a site-relative path. */
export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Default share image (1200x630) served from /public. */
export const OG_IMAGE = absoluteUrl("/og-image.png");
export const FEED_URL = absoluteUrl(FEED_PATH);

type PageHeadInput = {
  title: string;
  description: string;
  /** Site-relative path of this page, e.g. "/about". */
  path: string;
  /** Defaults to `title` / `description` when omitted. */
  ogTitle?: string;
  ogDescription?: string;
  /** Absolute image URL. Defaults to the site share image. */
  image?: string;
  type?: "website" | "article";
};

/**
 * Complete title/description/OG/Twitter set plus a self-referencing canonical.
 * Every content route uses this so no route hand-builds URLs or forgets a tag.
 */
export function pageHead(input: PageHeadInput) {
  const url = absoluteUrl(input.path);
  const ogTitle = input.ogTitle ?? input.title;
  const ogDescription = input.ogDescription ?? input.description;
  const image = input.image ?? OG_IMAGE;

  return {
    meta: [
      { title: input.title },
      { name: "description", content: input.description },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:type", content: input.type ?? "website" },
      { property: "og:title", content: ogTitle },
      { property: "og:description", content: ogDescription },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ogTitle },
      { name: "twitter:description", content: ogDescription },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
