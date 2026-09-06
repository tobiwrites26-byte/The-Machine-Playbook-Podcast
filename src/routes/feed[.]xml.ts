import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { hosts } from "@/data/site";
import { getEpisodes } from "@/data/episodes";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";

// NOTE: once EPISODE_SOURCE in src/data/episodes.ts is switched to "rss", the
// show is hosted elsewhere and this route becomes redundant — the host feed is
// then the canonical one. Delete this route or redirect it to PODCAST_RSS_URL.
const CHANNEL_DESCRIPTION =
  "A weekly podcast on earning, investing, and protecting money, with founders, investors, and advisors sharing what actually works.";
const OWNER_EMAIL = "hello@themoneyplaybookpod.com";
const ARTWORK = absoluteUrl("/og-image.png");

function esc(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** "48 min" -> 2880 seconds. */
function durationSeconds(duration: string) {
  const minutes = Number(duration.match(/(\d+)/)?.[1] ?? 0);
  return minutes * 60;
}

export const Route = createFileRoute("/feed.xml")({
  server: {
    handlers: {
      GET: async () => {
        const episodes = await getEpisodes();
        const authors = hosts.map((h) => h.name).join(", ");

        // A podcast item is only valid with an <enclosure>, so episodes appear
        // in the feed as soon as their audio URL is filled in — never before.
        const items = episodes
          .filter((e) => Boolean(e.audioUrl))
          .map((e) => {
            const url = absoluteUrl(`/episodes/${e.slug}`);
            return [
              `    <item>`,
              `      <title>${esc(`Ep ${e.number}: ${e.title}`)}</title>`,
              `      <link>${url}</link>`,
              `      <guid isPermaLink="true">${url}</guid>`,
              `      <pubDate>${new Date(`${e.date}T12:00:00Z`).toUTCString()}</pubDate>`,
              `      <description>${esc(e.blurb)}</description>`,
              `      <enclosure url="${esc(e.audioUrl!)}" type="audio/mpeg" />`,
              `      <itunes:author>${esc(authors)}</itunes:author>`,
              `      <itunes:summary>${esc(e.blurb)}</itunes:summary>`,
              `      <itunes:duration>${durationSeconds(e.duration)}</itunes:duration>`,
              `      <itunes:episode>${e.number}</itunes:episode>`,
              `      <itunes:explicit>false</itunes:explicit>`,
              `    </item>`,
            ].join("\n");
          });

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">`,
          `  <channel>`,
          `    <title>${esc(SITE_NAME)}</title>`,
          `    <link>${SITE_URL}/</link>`,
          `    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml" />`,
          `    <description>${esc(CHANNEL_DESCRIPTION)}</description>`,
          `    <language>en-us</language>`,
          `    <copyright>© ${new Date().getFullYear()} ${esc(SITE_NAME)}</copyright>`,
          `    <itunes:author>${esc(authors)}</itunes:author>`,
          `    <itunes:summary>${esc(CHANNEL_DESCRIPTION)}</itunes:summary>`,
          `    <itunes:type>episodic</itunes:type>`,
          `    <itunes:explicit>false</itunes:explicit>`,
          `    <itunes:owner>`,
          `      <itunes:name>${esc(SITE_NAME)}</itunes:name>`,
          `      <itunes:email>${OWNER_EMAIL}</itunes:email>`,
          `    </itunes:owner>`,
          `    <itunes:image href="${ARTWORK}" />`,
          `    <image>`,
          `      <url>${ARTWORK}</url>`,
          `      <title>${esc(SITE_NAME)}</title>`,
          `      <link>${SITE_URL}/</link>`,
          `    </image>`,
          `    <itunes:category text="Business">`,
          `      <itunes:category text="Investing" />`,
          `    </itunes:category>`,
          `    <itunes:category text="Business">`,
          `      <itunes:category text="Entrepreneurship" />`,
          `    </itunes:category>`,
          ...items,
          `  </channel>`,
          `</rss>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
