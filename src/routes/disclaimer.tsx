import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  GraduationCap,
  Handshake,
  Megaphone,
  Radio,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/disclaimer")({
  head: () =>
    pageHead({
      title: "Disclaimer — The Money Playbook Podcast",
      description:
        "Disclaimer for The Money Playbook Podcast — guest opinions, editorial independence, no endorsement, and educational purpose.",
      path: "/disclaimer",
      ogDescription:
        "Guest views are their own. The Money Playbook Podcast is informational and educational, not professional advice.",
    }),
  component: Disclaimer,
});

const CONTACT_EMAIL = "hello@themoneyplaybookpod.com";

type Section = {
  id: string;
  num: string;
  title: string;
  icon: typeof Radio;
  accent: string;
  body: string;
};

const sections: Section[] = [
  {
    id: "guest-opinions",
    num: "01",
    title: "Guest Opinions",
    icon: Megaphone,
    accent: "bg-mint",
    body: "The views and opinions expressed by guests on The Money Playbook Podcast are solely their own. They do not necessarily reflect the views of the hosts, the production team, or any affiliated organizations.",
  },
  {
    id: "independence",
    num: "02",
    title: "Independence",
    icon: Radio,
    accent: "bg-violet",
    body: "Guest participation on the podcast does not imply or guarantee media coverage in any publication such as Forbes, Fast Company, TechCrunch, or others. All podcast episodes are published on YouTube and redistributed to Spotify, Apple Podcasts, TikTok, Instagram, and other relevant channels.",
  },
  {
    id: "no-endorsement",
    num: "03",
    title: "No Endorsement",
    icon: Handshake,
    accent: "bg-coral",
    body: "Discussions of companies, technologies, investments, or research are for informational and conversational purposes. The Money Playbook Podcast does not endorse or validate any claims made by guests.",
  },
  {
    id: "educational-purpose",
    num: "04",
    title: "Educational & Entertainment Purpose",
    icon: GraduationCap,
    accent: "bg-brass",
    body: "Content shared on The Money Playbook Podcast is not financial, legal, or technical advice. Listeners should independently verify information before making decisions.",
  },
];

function Disclaimer() {
  return (
    <div className="aurora animate-aurora scanlines">
      <div className="section-shell py-14 sm:py-20">
        <p className="eyebrow animate-rise">
          <span className="inline-block" aria-hidden>
            ◆
          </span>{" "}
          Read before you act
        </p>
        <h1 className="animate-rise mt-4 text-4xl sm:text-5xl">
          <span className="gradient-text animate-gradient">Disclaimer</span>
        </h1>
        <p className="mt-4 flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-muted-foreground">
          <Sparkles className="h-4 w-4 text-primary" aria-hidden />
          Last Updated: September 2026
        </p>

        <Reveal variant="up">
          <div className="mt-10 rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/10 to-transparent p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-coral text-background">
                <AlertTriangle className="h-6 w-6" aria-hidden />
              </span>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                <span className="font-semibold text-foreground">Heads up.</span> The Money
                Playbook Podcast is a conversation, not a prescription. Everything you hear is
                shared for learning and entertainment — always do your own homework before making
                money moves.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {sections.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.id} delay={i * 80} variant={i % 2 === 0 ? "left" : "right"}>
                <article
                  id={s.id}
                  className="tilt-hover scroll-mt-24 h-full rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary sm:p-7"
                >
                  <header className="flex items-center gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${s.accent} text-background`}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        Section {s.num}
                      </p>
                      <h2 className="text-xl font-semibold tracking-tight">{s.title}</h2>
                    </div>
                  </header>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {s.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal variant="up">
          <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-border bg-card/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-primary" aria-hidden />
              <p className="text-sm text-muted-foreground">
                Questions about this disclaimer? We’re easy to reach.
              </p>
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              <Sparkles className="h-4 w-4" aria-hidden />
              {CONTACT_EMAIL}
            </a>
          </div>
        </Reveal>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          <Link to="/" className="story-link hover:text-foreground">
            Back home
          </Link>
        </p>
      </div>
    </div>
  );
}
