import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Headphones, Tag } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { findTermBySlug, relatedTerms, termSlug } from "@/data/glossary";
import { getEpisodes, type Episode } from "@/data/episodes";
import { absoluteUrl, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/glossary/$slug")({
  loader: async ({ params }) => {
    const term = findTermBySlug(params.slug);
    if (!term) throw notFound();
    const episodes = await getEpisodes();
    return { term, related: relatedTerms(term), mentioned: episodesMentioning(term.term, episodes) };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Term not found — The Money Playbook Podcast" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { term } = loaderData;
    const url = absoluteUrl(`/glossary/${params.slug}`);
    const head = pageHead({
      title: `${term.term} — Finance Glossary | The Money Playbook Podcast`,
      description: term.definition,
      path: `/glossary/${params.slug}`,
      ogTitle: `${term.term}, explained in plain language`,
      type: "article",
    });
    return {
      ...head,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "DefinedTerm",
            name: term.term,
            description: term.definition,
            url,
            inDefinedTermSet: {
              "@type": "DefinedTermSet",
              name: "The Money Playbook Finance Glossary",
              url: absoluteUrl("/glossary"),
            },
            termCode: params.slug,
            additionalType: term.category,
          }),
        },
      ],
    };
  },
  component: TermPage,
});

/** Episodes whose title, blurb, or show notes mention this term.
 * Matching is word-boundary aware, and very short single-word terms
 * ("APR", "risk") are skipped entirely because they match noisily.
 */
function episodesMentioning(term: string, episodes: Episode[]) {
  const needle = term.split(" (")[0]!.trim();
  const isConfident = needle.includes(" ") || needle.length >= 6;
  if (!isConfident) return [];
  const pattern = new RegExp(
    `(^|[^a-z0-9])${needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(s|es)?($|[^a-z0-9])`,
    "i",
  );
  return episodes.filter((e) =>
    [e.title, e.blurb, ...e.notes].some((text) => pattern.test(text)),
  );
}


function TermPage() {
  const { term, related, mentioned } = Route.useLoaderData();

  return (
    <div className="aurora animate-aurora scanlines">
      <div className="section-shell py-10 sm:py-16">
        <Link
          to="/glossary"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Full glossary
        </Link>

        <p className="eyebrow animate-rise mt-8">
          <span className="inline-block" aria-hidden>
            ◆
          </span>{" "}
          {term.category}
        </p>
        <h1 className="animate-rise mt-3 max-w-3xl text-3xl sm:text-4xl md:text-5xl">
          <span className="gradient-text animate-gradient">{term.term}</span>
        </h1>

        <Reveal variant="up">
          <div className="glow-card mt-8 max-w-3xl rounded-3xl border border-border bg-card p-6 sm:p-8">
            <p className="text-lg leading-relaxed text-foreground">{term.definition}</p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
              <Tag className="h-3.5 w-3.5" aria-hidden />
              {term.category}
            </span>
          </div>
        </Reveal>

        {mentioned.length > 0 && (
          <Reveal variant="left">
            <section className="mt-12">
              <h2 className="font-display text-2xl font-bold">Heard on the show</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {mentioned.map((e) => (
                  <Link
                    key={e.slug}
                    to="/episodes/$slug"
                    params={{ slug: e.slug }}
                    className="tilt-hover rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary hover:pixel-shadow-sm"
                  >
                    <p className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                      <Headphones className="h-3.5 w-3.5" aria-hidden />
                      Episode {e.number}
                    </p>
                    <p className="mt-2 font-display text-lg font-semibold leading-snug">
                      {e.title}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{e.blurb}</p>
                  </Link>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {related.length > 0 && (
          <Reveal variant="right">
            <section className="mt-12">
              <h2 className="font-display text-2xl font-bold">Related terms</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((t) => (
                  <Link
                    key={t.term}
                    to="/glossary/$slug"
                    params={{ slug: termSlug(t.term) }}
                    className="tilt-hover rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary hover:pixel-shadow-sm"
                  >
                    <p className="font-display font-semibold leading-snug">{t.term}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {t.definition}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        <p className="mt-14 flex items-center gap-2 text-sm text-muted-foreground">
          <BookOpen className="h-4 w-4 text-primary" aria-hidden />
          <Link to="/glossary" className="story-link font-medium text-primary">
            Browse every term in the glossary
          </Link>
        </p>
      </div>
    </div>
  );
}
