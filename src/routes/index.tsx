import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, Play, Quote, Sparkles } from "lucide-react";
import { SampleNotice, SampleTag } from "@/components/site/SampleNotice";
import { Reveal } from "@/components/site/Reveal";
import { Mascot } from "@/components/site/Mascot";
import { NewsletterSignup } from "@/components/site/NewsletterSignup";
import { episodeIcons, hosts, listenLinks, reasons, stats, testimonials } from "@/data/site";
import { getEpisodes } from "@/data/episodes";
import { EpisodeArtwork } from "@/components/site/EpisodeArtwork";
import { FEED_URL, SITE_NAME, SITE_URL, absoluteUrl, pageHead } from "@/lib/seo";

const INSTAGRAM_URL = "https://www.instagram.com/themoneyplaybookpodcast?utm_source=qr";

export const Route = createFileRoute("/")({
  // Recent episodes come from the single episode source of truth.
  loader: async () => ({ episodes: (await getEpisodes()).slice(0, 3) }),
  head: () => ({
    ...pageHead({
      title: "The Money Playbook Podcast — Real Talk About Money",
      description:
        "A weekly podcast on earning, investing, and protecting money, with founders, investors, and advisors sharing what actually works.",
      path: "/",
      ogDescription: "Weekly conversations about building, growing, and keeping wealth.",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "PodcastSeries",
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          description:
            "A weekly podcast on earning, investing, and protecting money, with founders, investors, and advisors sharing what actually works.",
          webFeed: FEED_URL,
          author: hosts.map((h) => ({
            "@type": "Person",
            name: h.name,
            jobTitle: h.role,
            url: h.url,
            sameAs: [h.url],
            description: h.bio,
          })),
        }),
      },
    ],
  }),
  component: Home,
});


const tickerItems = [
  "Cash flow",
  "Investing",
  "Debt payoff",
  "Side income",
  "Taxes",
  "Business money",
  "Wealth building",
  "Money mindset",
];

const accents = [
  { eyebrow: "text-mint", bar: "bg-mint", border: "hover:border-mint" },
  { eyebrow: "text-violet", bar: "bg-violet", border: "hover:border-violet" },
  { eyebrow: "text-coral", bar: "bg-coral", border: "hover:border-coral" },
] as const;

function Home() {
  const { episodes } = Route.useLoaderData();
  return (
    <div>
      {/* Hero */}
      <section className="aurora animate-aurora scanlines relative overflow-hidden">
        <div className="section-shell relative py-14 sm:py-20 md:py-24">
          <p className="eyebrow animate-rise">
            <span className="inline-block" aria-hidden>◆</span> New episode every week
          </p>
          <h1 className="animate-rise mt-4 max-w-3xl text-4xl leading-tight sm:text-5xl md:text-6xl lg:max-w-[62%] xl:max-w-3xl [animation-delay:120ms]">
            The weekly playbook for building, growing, and{" "}
            <span className="relative inline-block">
              <span className="gradient-text animate-gradient">keeping money</span>
              <span
                className="animate-draw absolute -bottom-1 left-0 block h-1 w-full rounded-full"
                style={{ backgroundImage: "var(--gradient-hero)" }}
                aria-hidden
              />
            </span>
          </h1>
          <p className="animate-rise mt-6 max-w-2xl text-lg text-muted-foreground [animation-delay:260ms]">
            Honest conversations with the people who manage real money — founders, investors,
            advisors, and everyday earners rewriting their financial story.
          </p>
          <div className="animate-rise mt-8 flex flex-wrap items-center gap-3 [animation-delay:380ms]">
            <span className="text-sm text-muted-foreground">Listen on:</span>
            {listenLinks.map((l, i) => (
              <a
                key={l.label}
                href={l.href}
                style={{ animationDelay: `${500 + i * 120}ms` }}
                className={`animate-pop hover-pop arcade-press group/link inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 ${
                  i === 0
                    ? "hover:border-coral hover:text-coral"
                    : i === 1
                      ? "hover:border-mint hover:text-mint"
                      : "hover:border-violet hover:text-violet"
                }`}
              >
                <l.icon
                  className="h-4 w-4 transition-transform duration-500 group-hover/link:rotate-12 group-hover/link:scale-125"
                  aria-hidden
                />
                {l.label}
              </a>
            ))}
          </div>
          <div className="animate-rise mt-5 [animation-delay:620ms]">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow The Money Playbook Podcast on Instagram"
              className="sheen hover-pop arcade-press group/ig inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-foreground transition-transform duration-300 hover:scale-105"
              style={{ backgroundImage: "linear-gradient(90deg, #C4F582, #01AC65)" }}
            >
              <Instagram
                className="h-4 w-4 transition-transform duration-500 group-hover/ig:rotate-[14deg] group-hover/ig:scale-125"
                aria-hidden
              />
              Follow on Instagram
            </a>
          </div>
          <div
            className="animate-halo pointer-events-none absolute -right-10 top-16 hidden h-56 w-56 rounded-full blur-2xl md:block"
            style={{ backgroundImage: "var(--gradient-violet)" }}
            aria-hidden
          />
          <div className="pointer-events-none absolute -right-4 top-6 hidden h-72 w-auto lg:block lg:right-4 lg:h-96">
            <Mascot
              decorative
              className="animate-bob pointer-events-none h-full w-auto"
            />
          </div>
          <div
            className="pointer-events-none absolute right-24 top-10 hidden h-3 w-3 bg-primary md:block"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute right-40 top-40 hidden h-2 w-2 bg-coral [animation-delay:1.2s] md:block"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute right-10 top-56 hidden h-2.5 w-2.5 bg-violet [animation-delay:2.4s] md:block"
            aria-hidden
          />

        </div>

        {/* Ticker */}
        <div className="border-y border-border/60 bg-card/40 py-3">
          <div className="section-shell flex flex-wrap justify-center gap-x-8 gap-y-2">
            {tickerItems.map((t, i) => (
              <span
                key={`${t}-${i}`}
                className="whitespace-nowrap text-sm uppercase tracking-[0.2em] text-muted-foreground"
              >
                {t} <span className="text-primary">◆</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Episodes */}
      <section className="section-shell py-14 sm:py-20">
        <Reveal as="h2" className="text-2xl sm:text-3xl">Recent Conversations</Reveal>
        <SampleNotice className="mt-5">
          Sample content — the show hasn't launched yet. These are illustrative examples, not real
          episodes, and the guests named are not real guests.
        </SampleNotice>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {episodes.map((ep, i) => {
            const accent = accents[i % accents.length]!;
            const EpIcon = episodeIcons[i % episodeIcons.length]!;
            return (
              <Reveal key={ep.slug} delay={i * 90}>
              <article
                className={`glow-card group tilt-hover rounded-2xl border border-border bg-card p-6 hover:-translate-y-1 hover:pixel-shadow ${accent.border}`}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ backgroundImage: "var(--gradient-card)" }}
                  aria-hidden
                />
                <div className="relative">
                  <EpisodeArtwork episode={ep} className="mb-5" />
                  <div className="flex items-center gap-2">
                    <EpIcon className={`h-4 w-4 ${accent.eyebrow}`} aria-hidden />
                    <p className={`eyebrow ${accent.eyebrow}`}>Episode {ep.number}</p>
                  </div>
                  <h3 className="mt-3 text-xl transition-colors group-hover:text-primary">
                    {ep.title}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-primary">
                    {ep.guest} <SampleTag />
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">{ep.blurb}</p>
                  <Link
                    to="/episodes/$slug"
                    params={{ slug: ep.slug }}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground"
                  >
                    <Play className="h-4 w-4" aria-hidden />
                    Episode details
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Stats */}
      <section className="section-shell py-6 sm:py-10">
        <SampleNotice className="mb-6">
          Sample content — these audience figures are illustrative placeholders pending launch, not
          verified numbers.
        </SampleNotice>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 80}
              className="glow-card hover-pop rounded-2xl border border-border/60 bg-secondary p-6 text-center hover:-translate-y-1 hover:border-primary hover:pixel-shadow-sm"
            >
              <div>
                <p className="gradient-text animate-gradient text-4xl font-extrabold">{s.value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-shell py-10 sm:py-16">
        <Reveal as="h2" className="text-2xl sm:text-3xl">What Listeners Say</Reveal>
        <SampleNotice className="mt-5">
          Sample content — the show hasn't launched yet. These quotes are illustrative examples
          written by us, not real listeners, and nobody named here has endorsed the show.
        </SampleNotice>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {testimonials.map((t, i) => {
            const accent = accents[i % accents.length]!;
            return (
              <Reveal
                key={t.name}
                delay={i * 90}
                className="glow-card group tilt-hover rounded-2xl border border-border bg-card p-6 hover:-translate-y-1 hover:border-primary"
              >
                <div>
                  <Quote className={`h-6 w-6 ${accent.eyebrow}`} aria-hidden />
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">"{t.quote}"</p>
                  <div className={`mt-5 h-1.5 w-10 rounded-full ${accent.bar} transition-all duration-300 group-hover:w-16`} />
                  <p className="mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold">
                    {t.name} <SampleTag />
                  </p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Why listen */}
      <section className="section-shell py-10 sm:py-16">
        <Reveal as="h2" className="text-2xl sm:text-3xl">Why Listen?</Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {reasons.map((r, i) => {
            const accent = accents[i % accents.length]!;
            const ReasonIcon = r.icon;
            return (
              <Reveal key={r.title} delay={i * 90} className="glow-card tilt-hover group rounded-2xl border border-border/60 bg-secondary p-6 hover:-translate-y-1 hover:border-primary">
              <div>
                <ReasonIcon className={`h-6 w-6 ${accent.eyebrow}`} aria-hidden />
                <div
                  className={`mt-4 h-1.5 w-12 rounded-full ${accent.bar} transition-all duration-300 group-hover:w-20`}
                />
                <h3 className="mt-4 text-lg">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.body}</p>
              </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Newsletter */}
      <Reveal as="section" className="section-shell py-10 sm:py-16">
        <NewsletterSignup />
      </Reveal>

      {/* CTA */}
      <Reveal as="section" className="section-shell py-10 sm:py-16">
        <div
          className="animate-gradient relative overflow-hidden rounded-3xl p-6 sm:p-10"
          style={{ backgroundImage: "var(--gradient-hero)" }}
        >
          <div className="relative max-w-2xl text-background">
            <h2 className="text-2xl sm:text-3xl">Got a money story worth telling?</h2>
            <p className="mt-3 opacity-90">
              Founders, investors, advisors, and people who have rebuilt their finances — we want
              to hear from you.
            </p>
            <Link
              to="/guest"
              className="mt-6 inline-block rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition-transform duration-300 hover:scale-105"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4" aria-hidden />
                Pitch yourself
              </span>
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
