import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, Play } from "lucide-react";
import { SampleNotice, SampleTag } from "@/components/site/SampleNotice";
import { Reveal } from "@/components/site/Reveal";
import { Mascot } from "@/components/site/Mascot";
import { NewsletterSignup } from "@/components/site/NewsletterSignup";
import { hosts, listenLinks, reasons, stats, testimonials } from "@/data/site";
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

function Home() {
  const { episodes } = Route.useLoaderData();
  const [latest, ...earlier] = episodes;
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="section-shell relative py-16 sm:py-24 md:py-28">
          <h1 className="animate-rise max-w-3xl text-[2.5rem] leading-[1.05] sm:text-6xl lg:max-w-[62%] xl:max-w-3xl">
            The weekly playbook for building, growing and{" "}
            <span className="ledger-mark">keeping money</span>
          </h1>
          <p className="animate-rise mt-6 max-w-[60ch] text-lg text-muted-foreground [animation-delay:80ms]">
            A new episode every week. Honest conversations with founders, investors, advisors and
            everyday earners who manage real money, and what they would tell you to do next.
          </p>
          <div className="animate-rise mt-8 flex flex-wrap items-center gap-3 [animation-delay:160ms]">
            <span className="text-muted-foreground">Listen on</span>
            {listenLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="hover-pop arcade-press inline-flex min-h-11 items-center gap-2 rounded-full border border-input px-4 py-2 text-sm font-semibold hover:border-primary hover:text-primary"
              >
                <l.icon className="h-4 w-4" aria-hidden />
                {l.label}
              </a>
            ))}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow The Money Playbook Podcast on Instagram"
              className="hover-pop inline-flex min-h-11 items-center gap-2 px-2 py-2 text-sm font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              <Instagram className="h-4 w-4" aria-hidden />
              Follow on Instagram
            </a>
          </div>
          <div className="pointer-events-none absolute -right-4 top-10 hidden h-72 w-auto lg:block lg:right-4 lg:h-96">
            <Mascot decorative className="pointer-events-none h-full w-auto" />
          </div>
        </div>
      </section>

      {/* Episodes */}
      <section className="section-shell py-14 sm:py-20">
        <Reveal as="h2" className="text-2xl sm:text-3xl">
          Latest episodes
        </Reveal>
        <SampleNotice className="mt-5">
          Sample content: the show hasn't launched yet. These are illustrative examples, not real
          episodes, and the guests named are not real guests.
        </SampleNotice>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {latest && (
            <Reveal className="md:col-span-2 md:row-span-2">
              <article className="glow-card tilt-hover group h-full rounded-2xl border border-border bg-card p-6 sm:p-8">
                <EpisodeArtwork episode={latest} className="mb-6" priority />
                <p className="eyebrow">Episode {latest.number}, the newest</p>
                <h3 className="mt-2 text-2xl sm:text-3xl">
                  <Link
                    to="/episodes/$slug"
                    params={{ slug: latest.slug }}
                    className="hover:text-primary"
                  >
                    {latest.title}
                  </Link>
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-muted-foreground">
                  With {latest.guest} <SampleTag />
                </p>
                <p className="mt-4 max-w-[60ch]">{latest.blurb}</p>
                <Link
                  to="/episodes/$slug"
                  params={{ slug: latest.slug }}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground arcade-press"
                >
                  <Play className="h-4 w-4" aria-hidden />
                  Listen to episode {latest.number}
                </Link>
              </article>
            </Reveal>
          )}
          {earlier.map((ep, i) => (
            <Reveal key={ep.slug} delay={(i + 1) * 60}>
              <article className="glow-card tilt-hover group h-full rounded-2xl border border-border bg-card p-6">
                <p className="eyebrow">Episode {ep.number}</p>
                <h3 className="mt-2 text-xl">
                  <Link
                    to="/episodes/$slug"
                    params={{ slug: ep.slug }}
                    className="hover:text-primary"
                  >
                    {ep.title}
                  </Link>
                </h3>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  With {ep.guest} <SampleTag />
                </p>
                <p className="mt-3 text-muted-foreground">{ep.blurb}</p>
                <Link
                  to="/episodes/$slug"
                  params={{ slug: ep.slug }}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
                >
                  Episode details
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="section-shell py-6 sm:py-10">
        <SampleNotice className="mb-6">
          Sample content: these audience figures are illustrative placeholders pending launch, not
          verified numbers.
        </SampleNotice>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-muted-foreground">{s.label}</dt>
              <dd className="mt-1 text-5xl font-bold tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Testimonials */}
      <section className="section-shell py-14 sm:py-20">
        <Reveal as="h2" className="text-2xl sm:text-3xl">
          What listeners say
        </Reveal>
        <SampleNotice className="mt-5">
          Sample content: the show hasn't launched yet. These quotes are illustrative examples
          written by us, not real listeners, and nobody named here has endorsed the show.
        </SampleNotice>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              as="figure"
              key={t.name}
              delay={i * 60}
              className={i === 0 ? "md:col-span-3" : ""}
            >
              <blockquote
                className={`font-display [hanging-punctuation:first] ${
                  i === 0
                    ? "max-w-[30ch] text-3xl leading-snug sm:text-4xl"
                    : "text-xl leading-snug"
                }`}
              >
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                <span className="font-semibold">{t.name}</span>
                <span className="text-muted-foreground">{t.role}</span>
                <SampleTag />
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why listen */}
      <section className="bg-secondary py-14 sm:py-20">
        <div className="section-shell grid gap-10 md:grid-cols-[1fr_2fr]">
          <Reveal as="h2" className="text-2xl sm:text-3xl">
            Why listen
          </Reveal>
          <dl className="grid gap-8">
            {reasons.map((r) => (
              <div key={r.title}>
                <dt className="font-display text-xl">{r.title}</dt>
                <dd className="mt-2 max-w-[60ch] text-muted-foreground">{r.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Newsletter */}
      <Reveal as="section" className="section-shell py-14 sm:py-20">
        <NewsletterSignup />
      </Reveal>

      {/* CTA */}
      <section className="section-shell pb-16 sm:pb-24">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl">Got a money story worth telling?</h2>
          <p className="mt-3 max-w-[60ch] text-muted-foreground">
            Founders, investors, advisors and people who have rebuilt their finances: we want to
            hear from you.
          </p>
          <Link
            to="/guest"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-input px-6 py-3 text-sm font-semibold hover:border-primary hover:text-primary"
          >
            Pitch yourself as a guest
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}
