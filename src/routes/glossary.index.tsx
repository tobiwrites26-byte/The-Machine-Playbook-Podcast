import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/site/Reveal";
import { glossaryCategories, glossaryTerms, termSlug } from "@/data/glossary";
import { pageHead } from "@/lib/seo";


export const Route = createFileRoute("/glossary/")({
  head: () =>
    pageHead({
      title: "Finance Glossary — The Money Playbook Podcast",
      description:
        "A full glossary of finance terms explained in plain language: investing, budgeting, banking, debt, business, and markets.",
      path: "/glossary",
      ogDescription: "Every money term, explained like a friend would.",
    }),

  component: Glossary,
});

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const barColors = ["bg-mint", "bg-violet", "bg-coral", "bg-brass", "bg-sky"];

function Glossary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [letter, setLetter] = useState<string | null>(null);

  const availableLetters = useMemo(
    () => new Set(glossaryTerms.map((t) => t.term[0]!.toUpperCase())),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossaryTerms
      .filter((t) => category === "All" || t.category === category)
      .filter((t) => !letter || t.term[0]!.toUpperCase() === letter)
      .filter(
        (t) =>
          !q ||
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q)
      )
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [query, category, letter]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const t of filtered) {
      const l = t.term[0]!.toUpperCase();
      if (!map.has(l)) map.set(l, []);
      map.get(l)!.push(t);
    }
    return [...map.entries()];
  }, [filtered]);

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setLetter(null);
  };

  return (
    <div className="aurora animate-aurora scanlines">
      <div className="section-shell py-14 sm:py-20">
        <p className="eyebrow animate-rise">
          <span className="inline-block" aria-hidden>◆</span> Money Dictionary
        </p>
        <h1 className="animate-rise mt-4 text-4xl sm:text-5xl">
          The Finance <span className="gradient-text animate-gradient">Glossary</span>
        </h1>
        <p className="animate-rise mt-4 max-w-2xl text-muted-foreground [animation-delay:120ms]">
          Every money term, explained in plain language — no jargon, no gatekeeping.
          Search, filter by topic, or browse A–Z.
        </p>

        {/* Search */}
        <div className="animate-rise relative mt-8 max-w-xl [animation-delay:200ms]">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a term… e.g. compound interest"
            aria-label="Search glossary terms"
            className="w-full rounded-full border border-border bg-card py-3.5 pl-12 pr-12 text-base shadow-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>

        {/* Category chips */}
        <div className="animate-rise mt-5 flex flex-wrap gap-2 [animation-delay:260ms]">
          {glossaryCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`hover-lift arcade-press rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                category === c
                  ? "border-primary bg-primary text-primary-foreground shadow-md"
                  : "border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* A-Z bar */}
        <div className="animate-rise mt-6 flex flex-wrap gap-1.5 [animation-delay:320ms]">
          {letters.map((l) => {
            const has = availableLetters.has(l);
            const active = letter === l;
            return (
              <button
                key={l}
                type="button"
                disabled={!has}
                onClick={() => setLetter(active ? null : l)}
                aria-label={`Filter by letter ${l}`}
                className={`flex h-8 w-8 items-center justify-center rounded-lg font-mono text-sm font-bold transition-all duration-200 ${
                  active
                    ? "scale-110 bg-primary text-primary-foreground pixel-shadow-sm"
                    : has
                      ? "arcade-press bg-card text-foreground hover:-translate-y-0.5 hover:bg-secondary"
                      : "cursor-not-allowed text-muted-foreground/30"
                }`}
              >
                {l}
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "term" : "terms"}
          {letter && ` starting with “${letter}”`}
          {category !== "All" && ` in ${category}`}
          {query && ` matching “${query}”`}
        </p>

        {/* Terms */}
        {grouped.length === 0 ? (
          <div className="animate-rise mt-10 max-w-md rounded-2xl border border-dashed border-border bg-card p-8 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-primary" aria-hidden />
            <p className="mt-3 font-medium">No terms found.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a different search or clear your filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="hover-pop mt-4 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-10">
            {grouped.map(([l, terms]) => (
              <section key={l} id={`letter-${l}`} className="cv-auto">
                <h2 className="gradient-text animate-gradient font-display text-3xl font-bold">
                  {l}
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {terms.map((t, i) => (
                    <Reveal key={t.term} delay={i * 50} variant="zoom">
                      <Link
                        to="/glossary/$slug"
                        params={{ slug: termSlug(t.term) }}
                        className="block h-full"
                      >
                        <article className="tilt-hover h-full rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary hover:pixel-shadow-sm">
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-1 h-8 w-1.5 shrink-0 rounded-full ${barColors[i % barColors.length]}`}
                            />
                            <div>
                              <h3 className="font-display text-lg font-semibold leading-snug">
                                {t.term}
                              </h3>
                              <p className="mt-1.5 text-sm text-muted-foreground">
                                {t.definition}
                              </p>
                              <span className="mt-3 inline-block rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                                {t.category}
                              </span>
                            </div>
                          </div>
                        </article>
                      </Link>
                    </Reveal>

                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        <p className="mt-14 text-sm text-muted-foreground">
          Heard a term on the show you don't understand?{" "}
          <Link to="/episodes" className="story-link font-medium text-primary">
            Browse episodes
          </Link>{" "}
          — we break them down as we go.
        </p>
      </div>
    </div>
  );
}
