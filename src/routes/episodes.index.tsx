import { Link, createFileRoute } from "@tanstack/react-router";
import { Clock, Headphones, Search, SlidersHorizontal } from "lucide-react";
import { SampleNotice, SampleTag } from "@/components/site/SampleNotice";
import { Reveal } from "@/components/site/Reveal";
import { EpisodePlayButton } from "@/components/site/EpisodePlayButton";
import { EpisodeArtwork } from "@/components/site/EpisodeArtwork";
import { episodeIcons, listenLinks } from "@/data/site";
import { getEpisodeTopics, getEpisodes, knownEpisodeTopics } from "@/data/episodes";
import { pageHead } from "@/lib/seo";

/** All filter state is optional so plain /episodes links stay valid. */
type EpisodeSearch = {
  q?: string;
  topic?: string;
  sort?: "newest" | "oldest";
  page?: number;
};

/**
 * Normalises a raw query value: trims whitespace and strips any leading or
 * trailing slashes. Crawler trailing-slash normalisation can land inside the
 * query string (`?topic=Budgeting/`); without this the page would re-render
 * its chips from the mutated value and generate an endless stream of new URLs.
 */
function normaliseValue(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const cleaned = value.replace(/[/\\]+$/, "").replace(/^[/\\]+/, "").trim();
  return cleaned.length > 0 ? cleaned : undefined;
}

/** Drops empty/default values so filtered URLs stay tidy and stable. */
function cleanSearch(input: {
  q?: string | undefined;
  topic?: string | undefined;
  sort?: "newest" | "oldest" | undefined;
  page?: number | undefined;
}): EpisodeSearch {
  return {
    ...(input.q ? { q: input.q } : {}),
    ...(input.topic ? { topic: input.topic } : {}),
    ...(input.sort === "oldest" ? { sort: "oldest" as const } : {}),
    ...(input.page && input.page > 1 ? { page: input.page } : {}),
  };
}

/** Episodes shown per page / per "load more" step. */
const PAGE_SIZE = 12;

export const Route = createFileRoute("/episodes/")({
  // Filter state lives in the URL so every filtered view is linkable,
  // server-rendered and crawlable.
  // Only non-default values are kept, so /episodes stays a clean canonical URL
  // and never redirects to a normalised query string.
  // Values are normalised (trimmed, trailing slashes stripped) and `topic` is
  // restricted to real topic labels, so mutated URLs collapse back onto a
  // canonical one instead of producing infinite new permutations.
  validateSearch: (search: Record<string, unknown>): EpisodeSearch => {
    const rawTopic = normaliseValue(search['topic']);
    const topic = rawTopic && knownEpisodeTopics.includes(rawTopic) ? rawTopic : undefined;
    return cleanSearch({
      q: normaliseValue(search['q']),
      topic,
      sort: normaliseValue(search['sort']) === "oldest" ? "oldest" : undefined,
      page: Math.max(1, Math.floor(Number(search['page'] ?? 1)) || 1),
    });
  },

  loader: async () => ({
    episodes: await getEpisodes(),
    topics: await getEpisodeTopics(),
  }),
  head: () =>
    pageHead({
      title: "Episodes — The Money Playbook Podcast",
      description:
        "Browse every episode of The Money Playbook Podcast: cash flow, investing, debt, business money, and wealth building.",
      path: "/episodes",
      ogDescription: "Every episode of The Money Playbook Podcast in one place.",
    }),
  component: Episodes,
});

const dots = ["bg-mint", "bg-violet", "bg-coral"];

function Episodes() {
  const { episodes, topics } = Route.useLoaderData();
  const { q = "", topic = "", sort = "newest", page = 1 } = Route.useSearch();
  const navigate = Route.useNavigate();

  const needle = q.trim().toLowerCase();
  const filtered = episodes
    .filter((ep) => (topic ? (ep.topics ?? []).includes(topic) : true))
    .filter((ep) =>
      needle
        ? [ep.title, ep.guest, ep.guestRole, ep.blurb, ...ep.notes]
            .join(" ")
            .toLowerCase()
            .includes(needle)
        : true,
    )
    .sort((a, b) =>
      sort === "oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date),
    );

  const shown = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = shown.length < filtered.length;

  return (
    <div className="aurora animate-aurora">
      <div className="section-shell py-14 sm:py-20">
        <p className="eyebrow animate-rise"><span className="inline-block" aria-hidden>◆</span> The archive</p>
        <h1 className="animate-rise mt-4 text-4xl sm:text-5xl">
          <span className="gradient-text animate-gradient">Episodes</span>
        </h1>
        <div className="mt-6 flex flex-wrap gap-3">
          {listenLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-pop hover-pop inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              <l.icon className="h-4 w-4" aria-hidden />
              {l.label}
            </a>
          ))}
        </div>

        <SampleNotice className="mt-10">
          Sample content — the show hasn't launched yet. The episodes and guests listed below are
          illustrative examples, not real episodes.
        </SampleNotice>

        {/* Search + filters */}
        <div className="mt-10 rounded-2xl border border-border bg-card p-5">
          <label className="relative block">
            <span className="sr-only">Search episodes</span>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              type="search"
              value={q}
              placeholder="Search by title, guest or show notes…"
              onChange={(e) =>
                navigate({
                  to: ".",
                  search: (prev) => cleanSearch({ ...prev, q: e.target.value, page: 1 }),
                  replace: true,
                })
              }
              className="w-full rounded-full border border-border bg-background py-3 pl-11 pr-4 text-sm outline-none focus:border-primary"
            />
          </label>

          {topics.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="eyebrow mr-1">Topics</span>
              <Link
                to="/episodes"
                search={cleanSearch({ q, sort })}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  topic ? "border-border text-muted-foreground hover:border-primary" : "border-primary text-primary"
                }`}
              >
                All
              </Link>
              {topics.map((t) => (
                <Link
                  key={t}
                  to="/episodes"
                  search={cleanSearch({ q, topic: t, sort })}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                    topic === t
                      ? "border-primary text-primary"
                      : "border-border text-muted-foreground hover:border-primary"
                  }`}
                >
                  {t}
                </Link>
              ))}
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-1 inline-flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden />
              Sort
            </span>
            {(["newest", "oldest"] as const).map((option) => (
              <Link
                key={option}
                to="/episodes"
                search={cleanSearch({ q, topic, sort: option })}
                className={`rounded-full border px-3 py-1.5 text-xs capitalize transition-colors ${
                  sort === option
                    ? "border-primary text-primary"
                    : "border-border text-muted-foreground hover:border-primary"
                }`}
              >
                {option} first
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          Showing {shown.length} of {filtered.length} episode{filtered.length === 1 ? "" : "s"}
        </p>

        {filtered.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
            <h2 className="text-xl">No episodes match that search</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              Try a different word, or clear the filters to see the full archive.
            </p>
            <Link
              to="/episodes"
              search={{}}
              className="hover-pop mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-background"
              style={{ backgroundImage: "var(--gradient-hero)" }}
            >
              Clear filters
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {shown.map((ep, i) => (
              <Reveal key={ep.slug} delay={i * 60} variant={i % 2 === 0 ? "left" : "right"}>
                <article className="glow-card group flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 hover:-translate-y-1 hover:border-primary hover:pixel-shadow-sm sm:p-6 md:flex-row md:items-start md:gap-8">
                  <Link
                    to="/episodes/$slug"
                    params={{ slug: ep.slug }}
                    className="relative block w-full shrink-0 md:w-56"
                  >
                    <EpisodeArtwork episode={ep} />
                  </Link>
                  <div className="relative flex-1">
                    <div className="flex items-center gap-3">
                      <span className={`h-2.5 w-2.5 rounded-full ${dots[i % dots.length]}`} />
                      {(() => {
                        const EpIcon = episodeIcons[i % episodeIcons.length]!;
                        return <EpIcon className="h-4 w-4 text-primary" aria-hidden />;
                      })()}
                      <p className="eyebrow">Episode {ep.number}</p>
                    </div>
                    <Link to="/episodes/$slug" params={{ slug: ep.slug }}>
                      <h2 className="mt-2 text-xl transition-colors group-hover:text-primary sm:text-2xl">
                        {ep.title}
                      </h2>
                    </Link>
                    <p className="mt-1 flex flex-wrap items-center gap-4 text-sm text-primary">
                      {ep.guest && (
                        <span className="inline-flex items-center gap-2">
                          <Headphones className="h-4 w-4" aria-hidden />
                          {ep.guest} <SampleTag />
                        </span>
                      )}
                      <span className="inline-flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" aria-hidden />
                        {ep.duration}
                      </span>
                    </p>
                    <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{ep.blurb}</p>
                    {(ep.topics ?? []).length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {ep.topics!.map((t) => (
                          <Link
                            key={t}
                            to="/episodes"
                            search={cleanSearch({ topic: t })}
                            className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-primary"
                          >
                            {t}
                          </Link>
                        ))}
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <EpisodePlayButton episode={ep} size="sm" />
                      <Link
                        to="/episodes/$slug"
                        params={{ slug: ep.slug }}
                        className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-primary"
                      >
                        Show notes →
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="mt-10 text-center">
            <Link
              to="/episodes"
              search={cleanSearch({ q, topic, sort, page: page + 1 })}
              className="hover-pop inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:border-primary hover:text-primary"
            >
              Load more episodes
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
