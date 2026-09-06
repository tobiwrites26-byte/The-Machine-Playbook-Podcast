/**
 * Single source of truth for episode data.
 *
 * Every consumer (homepage, /episodes, episode detail, sitemap, feed.xml,
 * glossary term pages) reads episodes through `getEpisodes()` /
 * `getEpisodeBySlug()` — never by importing the raw array. That means the
 * underlying source can change without touching a single page.
 *
 * ── GOING LIVE ────────────────────────────────────────────────────────────
 * When the show is hosted somewhere with a real podcast RSS feed:
 *   1. set `PODCAST_RSS_URL` to the host's feed URL, and
 *   2. change `EPISODE_SOURCE` to "rss".
 * Nothing else needs to change. The feed is fetched and cached server-side,
 * and if the fetch fails the site falls back to the static list below so a
 * feed outage can never take the pages down.
 *
 * Note: once `EPISODE_SOURCE` is "rss", the site's own `/feed.xml` route is
 * redundant — the host's feed becomes the canonical one. At that point either
 * delete `src/routes/feed[.]xml.ts` or make it redirect to `PODCAST_RSS_URL`,
 * and update the <link rel="alternate"> in `src/routes/__root.tsx`.
 */

export type TranscriptSegment = {
  /** "mm:ss" or "hh:mm:ss" — clickable, seeks the player. */
  time: string;
  speaker: string;
  text: string;
};

export type Episode = {
  slug: string;
  number: number;
  title: string;
  guest: string;
  guestRole: string;
  date: string;
  duration: string;
  /** Direct audio file URL. Undefined until an episode's audio is hosted. */
  audioUrl?: string;
  blurb: string;
  notes: string[];
  chapters: { time: string; label: string }[];
  /** Speaker-labelled, timestamped transcript. Absent until one exists. */
  transcript?: TranscriptSegment[];
  /** Absolute URL of the episode artwork. Falls back to the site image. */
  image?: string;
  /** YouTube video id for the episode's video version. */
  youtubeId?: string;
  /** Topic/category labels used by the /episodes filters. */
  topics?: string[];
};

/** Flip to "rss" once PODCAST_RSS_URL points at the show's real feed. */
export const EPISODE_SOURCE: "static" | "rss" = "static";

/** The show's podcast RSS feed. Empty until the show is hosted. */
export const PODCAST_RSS_URL = "";

/** How long a fetched feed is reused before being refetched (ms). */
const FEED_REVALIDATE_MS = 10 * 60 * 1000;

export const staticEpisodes: Episode[] = [
  {
    slug: "episode-3",
    number: 3,
    title: "Escaping the Paycheck Trap",
    guest: "Ada Nwosu",
    guestRole: "Certified Financial Planner",
    date: "2026-08-26",
    duration: "48 min",
    topics: ["Cash flow", "Budgeting"],
    blurb:
      "A financial planner breaks down the cash-flow system she uses with clients who earn well but never seem to keep anything.",
    notes: [
      "Why lifestyle creep beats low income as a wealth killer.",
      "The three-account cash-flow system, explained with real numbers.",
      "How to set a 'boring baseline' before you start investing.",
      "What to automate first when your income is irregular.",
    ],
    chapters: [
      { time: "00:00", label: "Intro & guest background" },
      { time: "06:12", label: "The paycheck trap, defined" },
      { time: "18:40", label: "Three-account cash flow system" },
      { time: "31:05", label: "Irregular income playbook" },
      { time: "42:20", label: "One move to make this week" },
    ],
  },
  {
    slug: "episode-2",
    number: 2,
    title: "The First ₦1M Portfolio",
    guest: "Daniel Okoro",
    guestRole: "Investor & Operator",
    date: "2026-08-19",
    duration: "52 min",
    topics: ["Investing"],
    blurb:
      "What a beginner investor actually needs: risk, time horizon, and the boring index strategy that keeps compounding.",
    notes: [
      "Risk tolerance vs. risk capacity — and why people confuse them.",
      "Building a first portfolio with three funds.",
      "The cost of trying to time the market.",
      "When to add individual stocks (and when not to).",
    ],
    chapters: [
      { time: "00:00", label: "Intro" },
      { time: "05:30", label: "Where beginners actually lose money" },
      { time: "20:15", label: "The three-fund starting portfolio" },
      { time: "36:00", label: "Rebalancing without overthinking" },
      { time: "47:10", label: "Final playbook" },
    ],
  },
  {
    slug: "episode-1",
    number: 1,
    title: "Money Stories We Inherit",
    guest: "Chinaza Ibe",
    guestRole: "Money Coach",
    date: "2026-08-12",
    duration: "44 min",
    topics: ["Money mindset"],
    blurb:
      "Why your first money memory still drives your spending, and how to rewrite the script without shame.",
    notes: [
      "How childhood money scripts show up in adult budgets.",
      "Scarcity spending vs. avoidance spending.",
      "A journaling exercise to surface your money story.",
      "Talking money with a partner who grew up differently.",
    ],
    chapters: [
      { time: "00:00", label: "Intro" },
      { time: "04:45", label: "Your first money memory" },
      { time: "17:20", label: "Scarcity and avoidance patterns" },
      { time: "29:50", label: "Rewriting the script" },
      { time: "39:30", label: "Money talks with a partner" },
    ],
  },
];

// ── RSS source ────────────────────────────────────────────────────────────

let feedCache: { at: number; episodes: Episode[] } | null = null;

function tag(xml: string, name: string) {
  const match = xml.match(
    new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"),
  );
  if (!match) return undefined;
  return decodeXml(match[1]!.trim());
}

function attr(xml: string, name: string, attribute: string) {
  const match = xml.match(new RegExp(`<${name}\\b[^>]*\\b${attribute}="([^"]*)"`, "i"));
  return match ? decodeXml(match[1]!) : undefined;
}

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();
}

function stripHtml(value: string) {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** "1830" or "30:30" or "01:02:03" -> "31 min". */
function formatDuration(raw?: string) {
  if (!raw) return "";
  const seconds = raw.includes(":")
    ? raw.split(":").reduce((acc, p) => acc * 60 + Number(p || 0), 0)
    : Number(raw);
  if (!Number.isFinite(seconds) || seconds <= 0) return "";
  return `${Math.max(1, Math.round(seconds / 60))} min`;
}

function parseFeed(xml: string): Episode[] {
  const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];
  const parsed: Episode[] = [];

  items.forEach((item, index) => {
    const title = tag(item, "title");
    if (!title) return;
    const rawDescription =
      tag(item, "itunes:summary") ?? tag(item, "description") ?? tag(item, "content:encoded") ?? "";
    const pubDate = tag(item, "pubDate");
    const date = pubDate && !Number.isNaN(Date.parse(pubDate))
      ? new Date(pubDate).toISOString().slice(0, 10)
      : "";
    const number = Number(tag(item, "itunes:episode") ?? NaN);
    const link = tag(item, "link") ?? "";
    const guid = tag(item, "guid") ?? "";
    const slugSource = link.split("/").filter(Boolean).pop() ?? guid ?? title;

    const audioUrl = attr(item, "enclosure", "url");
    const image = attr(item, "itunes:image", "href");

    parsed.push({
      slug: slugify(slugSource) || `episode-${index + 1}`,
      number: Number.isFinite(number) ? number : items.length - index,
      title: title.replace(/^Ep(?:isode)?\s*\d+[:.\-\s]+/i, ""),
      guest: "",
      guestRole: "",
      date,
      duration: formatDuration(tag(item, "itunes:duration")),
      blurb: stripHtml(rawDescription),
      notes: [],
      chapters: [],
      ...(audioUrl ? { audioUrl } : {}),
      ...(image ? { image } : {}),
      topics: (tag(item, "itunes:keywords") ?? "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
  });

  return parsed.sort((a, b) => b.number - a.number);
}

async function getRssEpisodes(): Promise<Episode[]> {
  if (feedCache && Date.now() - feedCache.at < FEED_REVALIDATE_MS) {
    return feedCache.episodes;
  }
  try {
    const response = await fetch(PODCAST_RSS_URL, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
    });
    if (!response.ok) throw new Error(`Feed responded ${response.status}`);
    const episodes = parseFeed(await response.text());
    if (episodes.length === 0) throw new Error("Feed contained no items");
    feedCache = { at: Date.now(), episodes };
    return episodes;
  } catch {
    // Feed outage: serve the last good response, else the static list.
    return feedCache?.episodes ?? staticEpisodes;
  }
}

// ── Public API ────────────────────────────────────────────────────────────

/** All episodes, newest first. */
export async function getEpisodes(): Promise<Episode[]> {
  if (EPISODE_SOURCE === "rss" && PODCAST_RSS_URL) return getRssEpisodes();
  return staticEpisodes;
}

export async function getEpisodeBySlug(slug: string): Promise<Episode | undefined> {
  const episodes = await getEpisodes();
  return episodes.find((e) => e.slug === slug);
}

/** Distinct topic labels across all episodes, alphabetically. */
export async function getEpisodeTopics(): Promise<string[]> {
  const episodes = await getEpisodes();
  const topics = new Set<string>();
  episodes.forEach((e) => e.topics?.forEach((t) => topics.add(t)));
  return [...topics].sort((a, b) => a.localeCompare(b));
}

/**
 * Synchronous list of known topic labels, used by `/episodes`'s
 * `validateSearch` to reject arbitrary `?topic=` values. Search param
 * validation runs synchronously, so it cannot await `getEpisodeTopics()`.
 */
export const knownEpisodeTopics: string[] = [
  ...new Set(staticEpisodes.flatMap((e) => e.topics ?? [])),
].sort((a, b) => a.localeCompare(b));
