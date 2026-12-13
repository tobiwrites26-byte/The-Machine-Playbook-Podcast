import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, Calendar, ListChecks, Headphones } from "lucide-react";
import { SampleNotice, SampleTag } from "@/components/site/SampleNotice";
import { Reveal } from "@/components/site/Reveal";
import { parseTimestamp, usePlayer } from "@/components/site/PlayerBar";
import { EpisodePlayButton } from "@/components/site/EpisodePlayButton";
import { listenLinks } from "@/data/site";
import { getEpisodeBySlug, getEpisodes } from "@/data/episodes";
import { EpisodeArtwork } from "@/components/site/EpisodeArtwork";
import { EpisodeTranscript } from "@/components/site/EpisodeTranscript";
import { YouTubeEmbed } from "@/components/site/YouTubeEmbed";
import { SITE_NAME, SITE_URL, absoluteUrl, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/episodes/$slug")({
  loader: async ({ params }) => {
    const episode = await getEpisodeBySlug(params.slug);
    if (!episode) throw notFound();
    const all = await getEpisodes();
    return { episode, more: all.filter((e) => e.slug !== episode.slug).slice(0, 4) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Episode not found — The Money Playbook Podcast" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { episode } = loaderData;
    const title = `Ep ${episode.number}: ${episode.title} — The Money Playbook Podcast`;
    const path = `/episodes/${episode.slug}`;
    const url = absoluteUrl(path);
    return {
      ...pageHead({
        title,
        description: episode.blurb,
        path,
        type: "article",
        // Episode artwork when it exists, otherwise the site share image.
        ...(episode.image ? { image: episode.image } : {}),
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "PodcastEpisode",
            name: episode.title,
            episodeNumber: episode.number,
            description: episode.blurb,
            datePublished: episode.date,
            url,
            partOfSeries: {
              "@type": "PodcastSeries",
              name: SITE_NAME,
              url: `${SITE_URL}/`,
            },
            ...(episode.image ? { image: episode.image } : {}),
            ...(episode.audioUrl
              ? { associatedMedia: { "@type": "MediaObject", contentUrl: episode.audioUrl } }
              : {}),
            ...(episode.transcript
              ? {
                  transcript: episode.transcript
                    .map((seg) => `${seg.time} ${seg.speaker}: ${seg.text}`)
                    .join("\n"),
                }
              : {}),
          }),
        },
      ],
    };
  },
  component: EpisodeDetail,
});

function EpisodeDetail() {
  const { episode, more } = Route.useLoaderData();
  const { playAt, current, currentTime } = usePlayer();

  const isCurrent = current?.slug === episode.slug;
  const chapterStarts = episode.chapters.map((c) => parseTimestamp(c.time));
  const activeChapter = isCurrent
    ? chapterStarts.reduce((acc, start, i) => (currentTime >= start ? i : acc), -1)
    : -1;

  return (
    <div className="scanlines">
      <div className="section-shell py-10 sm:py-16">
        <Link
          to="/episodes"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All episodes
        </Link>

        <SampleNotice className="mt-8">
          Sample content — the show hasn't launched yet. This is an illustrative example episode,
          not a real recording, and the guest named is not a real guest.
        </SampleNotice>

        <p className="eyebrow animate-rise mt-8">Episode {episode.number}</p>
        <h1 className="animate-rise mt-3 max-w-3xl text-3xl sm:text-4xl md:text-5xl">
          {episode.title}
        </h1>

        <div className="animate-rise mt-5 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2 text-primary">
            <Headphones className="h-4 w-4" aria-hidden />
            {episode.guest}, {episode.guestRole} <SampleTag className="ml-1" />
          </span>
          <span className="inline-flex items-center gap-2">
            <Calendar className="h-4 w-4" aria-hidden />
            {new Date(episode.date).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4" aria-hidden />
            {episode.duration}
          </span>
        </div>

        <p className="animate-rise mt-6 max-w-2xl text-lg text-muted-foreground">{episode.blurb}</p>

        <div className="mt-8 max-w-3xl">
          {episode.youtubeId ? (
            <YouTubeEmbed
              youtubeId={episode.youtubeId}
              title={`Ep ${episode.number}: ${episode.title}`}
            />
          ) : (
            <EpisodeArtwork episode={episode} priority />
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <EpisodePlayButton episode={episode} />
          {episode.audioUrl &&
            listenLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-pop inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary"
              >
                <l.icon className="h-4 w-4" aria-hidden />
                {l.label}
              </a>
            ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal className="glow-card rounded-2xl border border-border bg-card p-6">
            <div>
              <h2 className="flex items-center gap-2 text-xl">
                <ListChecks className="h-5 w-5 text-mint" aria-hidden />
                Show notes
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {episode.notes.map((n) => (
                  <li key={n} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100} className="glow-card rounded-2xl border border-border bg-card p-6">
            <div>
              <h2 className="flex items-center gap-2 text-xl">
                <Clock className="h-5 w-5 text-primary" aria-hidden />
                Chapters
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                {episode.chapters.map((c, i) => {
                  const active = activeChapter === i;
                  const seekable = Boolean(episode.audioUrl);
                  return (
                    <li key={c.time}>
                      {seekable ? (
                        <button
                          type="button"
                          onClick={() => playAt(episode, chapterStarts[i] ?? 0)}
                          aria-current={active ? "true" : undefined}
                          className={`flex w-full items-center gap-4 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-secondary ${
                            active ? "bg-secondary" : ""
                          }`}
                        >
                          <span
                            className={`font-mono text-xs ${active ? "text-mint" : "text-primary"}`}
                          >
                            {c.time}
                          </span>
                          <span className={active ? "text-foreground" : "text-muted-foreground"}>
                            {c.label}
                          </span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-4 rounded-lg px-2 py-1.5">
                          <span className="font-mono text-xs text-primary">{c.time}</span>
                          <span className="text-muted-foreground">{c.label}</span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>

        <EpisodeTranscript episode={episode} />

        <div className="mt-14">
          <h2 className="text-2xl">Keep listening</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {more.map((e, i) => (
              <Reveal key={e.slug} delay={i * 80}>
                <Link
                  to="/episodes/$slug"
                  params={{ slug: e.slug }}
                  className="glow-card tilt-hover group block rounded-2xl border border-border bg-card p-5 hover:border-primary"
                >
                  <p className="eyebrow">Episode {e.number}</p>
                  <h3 className="mt-2 text-lg transition-colors group-hover:text-primary">
                    {e.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {e.guest}, {e.duration}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
