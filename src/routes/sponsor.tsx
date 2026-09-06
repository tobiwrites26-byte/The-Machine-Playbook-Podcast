import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Check, Download, Mail, Megaphone, Users } from "lucide-react";
import { SampleNotice } from "@/components/site/SampleNotice";
import { Reveal } from "@/components/site/Reveal";
import { SponsorEnquiryForm } from "@/components/site/SponsorEnquiryForm";
import {
  audienceHighlights,
  sponsorContact,
  sponsorFormats,
  sponsorTiers,
} from "@/data/site";
import { pageHead } from "@/lib/seo";


export const Route = createFileRoute("/sponsor")({
  head: () =>
    pageHead({
      title: "Sponsor the Show — The Money Playbook Podcast",
      description:
        "Media kit, audience numbers, ad formats, and sponsorship rates for The Money Playbook Podcast — plus how to reach the team directly.",
      path: "/sponsor",
      ogTitle: "Sponsor The Money Playbook Podcast",
      ogDescription: "Audience stats, ad formats, and rates for sponsoring the show.",
    }),
  component: Sponsor,
});

const tierBars = ["bg-mint", "bg-violet", "bg-brass"];

function Sponsor() {
  return (
    <div className="aurora animate-aurora scanlines">
      <div className="section-shell py-14 sm:py-20">
        <p className="eyebrow animate-rise">
          <span className="inline-block" aria-hidden>
            ◆
          </span>{" "}
          Partner with us
        </p>
        <h1 className="animate-rise mt-4 max-w-3xl text-4xl sm:text-5xl">
          Reach people who <span className="gradient-text animate-gradient">act on money advice</span>
        </h1>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          Our listeners come for practical money strategy and stay for the numbers. If you build
          something they would genuinely use, we would love to talk.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${sponsorContact.email}?subject=Sponsorship%20enquiry%20—%20The%20Money%20Playbook%20Podcast`}
            className="animate-gradient hover-pop arcade-press inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-background hover:scale-105"
            style={{ backgroundImage: "var(--gradient-hero)" }}
          >
            <Mail className="h-4 w-4" aria-hidden />
            Email us
          </a>
          <a
            href={`mailto:${sponsorContact.email}?subject=Media%20kit%20request%20—%20The%20Money%20Playbook%20Podcast`}
            className="hover-pop arcade-press inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            <Download className="h-4 w-4" aria-hidden />
            Media kit
          </a>
        </div>

        {/* Audience */}
        <Reveal as="h2" variant="left" className="mt-16 flex items-center gap-3 text-2xl sm:text-3xl">
          <Users className="h-6 w-6 text-primary" aria-hidden />
          The audience
        </Reveal>
        <SampleNotice className="mt-6">
          Important: the audience figures below are illustrative placeholders pending launch, not
          verified or audited numbers. The show has not launched, so there is no download history
          yet. Ask us for live analytics before committing to a placement.
        </SampleNotice>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {audienceHighlights.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} variant="zoom">
              <div className="tilt-hover rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary hover:pixel-shadow-sm">
                <p className="font-display text-3xl">{s.value}</p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>


        {/* Formats */}
        <Reveal as="h2" variant="left" className="mt-16 flex items-center gap-3 text-2xl sm:text-3xl">
          <Megaphone className="h-6 w-6 text-primary" aria-hidden />
          Ways to work together
        </Reveal>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {sponsorFormats.map((f, i) => (
            <Reveal key={f} delay={i * 70} variant="left">
              <li className="flex items-start gap-3 hover-lift rounded-2xl border border-border bg-card p-4 text-sm hover:border-primary">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden />
                <span className="text-muted-foreground">{f}</span>
              </li>
            </Reveal>
          ))}
        </ul>

        {/* Rates */}
        <Reveal as="h2" variant="left" className="mt-16 text-2xl sm:text-3xl">
          Rates
        </Reveal>
        <SampleNotice className="mt-6">
          Important: these rates are illustrative placeholders pending launch, not a live rate
          card. Pricing will be set once real download numbers exist — nothing here is a quote.
        </SampleNotice>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {sponsorTiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 110} variant="zoom">
              <div
                className={`glow-card tilt-hover flex h-full flex-col rounded-3xl border bg-card p-6 transition-all hover:-translate-y-1 hover:pixel-shadow-sm ${
                  t.featured ? "border-primary pixel-shadow-sm" : "border-border hover:border-primary"
                }`}
              >
                <span className={`h-1.5 w-12 rounded-full ${tierBars[i % tierBars.length]}`} aria-hidden />
                <h3 className="mt-4 text-xl">{t.name}</h3>
                <p className="mt-2 font-display text-3xl">
                  {t.price}
                  <span className="ml-2 font-sans text-xs font-normal text-muted-foreground">{t.unit}</span>
                </p>
                <p className="mt-3 text-sm text-muted-foreground">{t.blurb}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                      <span className="text-muted-foreground">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Bundles and multi-season deals available on request.
        </p>

        {/* Contact */}
        <Reveal>
          <div className="glow-card mt-16 rounded-3xl border border-border bg-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl">Get in touch</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Send over your product, target audience, and the placement you have in mind and we
              will come back with availability.
            </p>
            <SponsorEnquiryForm />
            <p className="mt-8 border-t border-border/60 pt-6 text-sm text-muted-foreground">
              Rather use email? Write to us directly:
            </p>
            <a
              href={`mailto:${sponsorContact.email}?subject=Sponsorship%20enquiry%20—%20The%20Money%20Playbook%20Podcast`}
              className="mt-5 inline-flex max-w-full items-center gap-2 font-display text-base break-all text-primary hover:underline sm:text-lg sm:break-normal"
            >
              <Mail className="h-5 w-5" aria-hidden />
              {sponsorContact.email}
            </a>
            <p className="mt-3 text-sm text-muted-foreground">{sponsorContact.responseTime}</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
