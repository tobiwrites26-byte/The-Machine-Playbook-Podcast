import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  BookOpen,
  ClipboardList,
  FileText,
  Headphones,
  Lock,
  Mail,
  RefreshCw,
  ScrollText,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      title: "Terms of Service — The Money Playbook Podcast",
      description:
        "The Terms of Service for The Money Playbook Podcast — how our content may be used, guest participation, privacy, and liability.",
      path: "/terms",
      ogDescription: "The rules of the road for The Money Playbook Podcast.",
    }),
  component: Terms,
});

const CONTACT_EMAIL = "hello@themoneyplaybookpod.com";

type Section = {
  id: string;
  num: string;
  title: string;
  icon: typeof BookOpen;
  accent: string;
  body: string;
};

const sections: Section[] = [
  {
    id: "use-of-content",
    num: "01",
    title: "Use of Content",
    icon: FileText,
    accent: "bg-mint",
    body: "All podcast episodes, transcripts, videos, graphics, and written materials published by The Money Playbook Podcast, including our newsletter, are for informational and entertainment purposes only. You may share our content for personal use with proper attribution. Commercial use, redistribution, or modification without written permission is prohibited.",
  },
  {
    id: "guest-participation",
    num: "02",
    title: "Guest Participation",
    icon: Users,
    accent: "bg-violet",
    body: "Guests who appear on The Money Playbook Podcast provide their own opinions, statements, and viewpoints. Participation in the podcast constitutes consent to recording, editing, and public distribution across all platforms, including audio, video, and promotional materials. The Money Playbook Podcast retains full rights to use all recorded material.",
  },
  {
    id: "no-professional-advice",
    num: "03",
    title: "No Professional Advice",
    icon: ShieldAlert,
    accent: "bg-coral",
    body: "The Money Playbook Podcast does not provide legal, financial, investment, employment, or technical advice. Any insights shared on the show are personal opinions of the hosts and guests. Decisions made based on podcast content are at your own discretion.",
  },
  {
    id: "user-conduct",
    num: "04",
    title: "User Conduct",
    icon: ClipboardList,
    accent: "bg-brass",
    body: "Users may not engage in activities that disrupt the website or podcast platforms. This includes attempting unauthorized access, scraping content, or using our materials in misleading, defamatory, or harmful ways.",
  },
  {
    id: "intellectual-property",
    num: "05",
    title: "Intellectual Property",
    icon: ScrollText,
    accent: "bg-mint",
    body: "All branding, logos, audio, video, written content, and visual assets associated with The Money Playbook Podcast are owned by The Money Playbook Podcast team and protected under copyright and trademark laws. Unauthorized use is not permitted.",
  },
  {
    id: "third-party-links",
    num: "06",
    title: "Third-Party Links",
    icon: Headphones,
    accent: "bg-violet",
    body: "The Money Playbook Podcast may reference third-party websites, tools, or companies. We are not responsible for the accuracy, policies, or security practices of those third-party resources.",
  },
  {
    id: "limitation-of-liability",
    num: "07",
    title: "Limitation of Liability",
    icon: Lock,
    accent: "bg-coral",
    body: "The Money Playbook Podcast is not liable for any direct, indirect, incidental, or consequential damages arising from the use of our content, website, or podcast. All content is provided “as is” without warranties of any kind.",
  },
  {
    id: "privacy",
    num: "08",
    title: "Privacy",
    icon: Lock,
    accent: "bg-brass",
    body: "Any personal information voluntarily provided by listeners or guests is handled in accordance with our Privacy commitments. We do not sell personal data to third parties.",
  },
  {
    id: "updates-to-terms",
    num: "09",
    title: "Updates to Terms",
    icon: RefreshCw,
    accent: "bg-mint",
    body: "These Terms may be updated periodically to reflect changes to our operations or legal requirements. Continued use of The Money Playbook Podcast content indicates acceptance of the updated Terms.",
  },
  {
    id: "contact",
    num: "10",
    title: "Contact",
    icon: Mail,
    accent: "bg-violet",
    body: "For questions regarding these Terms, contact us at hello@themoneyplaybookpod.com.",
  },
];

function Terms() {
  const [active, setActive] = useState<string>(sections[0]!.id);

  return (
    <div className="aurora animate-aurora scanlines">
      <div className="section-shell py-14 sm:py-20">
        <p className="eyebrow animate-rise">
          <span className="inline-block" aria-hidden>
            ◆
          </span>{" "}
          The fine print
        </p>
        <h1 className="animate-rise mt-4 text-4xl sm:text-5xl">
          Terms of <span className="gradient-text animate-gradient">Service</span>
        </h1>
        <p className="mt-4 flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-muted-foreground">
          <Sparkles className="h-4 w-4 text-primary" aria-hidden />
          Last Updated: September 2026
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)]">
          {/* Sticky mini ToC */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-1">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                On this page
              </p>
              <nav className="space-y-1 text-sm">
                {sections.map((s) => {
                  const isActive = active === s.id;
                  return (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      onClick={() => setActive(s.id)}
                      className={`flex items-center gap-2 rounded-lg px-3 py-1.5 transition-colors duration-200 ${
                        isActive
                          ? "bg-card text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-sm ${s.accent}`} />
                      <span className="font-mono text-xs opacity-70">{s.num}</span>
                      <span className="truncate">{s.title}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          <div className="min-w-0">
            <Reveal variant="up">
              <div className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
                <p className="text-muted-foreground">
                  Welcome to <span className="font-semibold text-foreground">The Money Playbook Podcast</span>. By
                  accessing our website, listening to the podcast, subscribing to our content, or interacting with any
                  of our platforms, you agree to the following Terms of Service. Please read them carefully.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 space-y-5">
              {sections.map((s, i) => {
                const Icon = s.icon;
                return (
                  <Reveal key={s.id} delay={i * 60} variant={i % 2 === 0 ? "left" : "right"}>
                    <article
                      id={s.id}
                      className="tilt-hover scroll-mt-24 rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary sm:p-7"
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
              <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/10 to-transparent p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-6 w-6 text-primary" aria-hidden />
                  <p className="text-sm text-muted-foreground">
                    Questions about these terms? We read every message.
                  </p>
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" aria-hidden />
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
      </div>
    </div>
  );
}
