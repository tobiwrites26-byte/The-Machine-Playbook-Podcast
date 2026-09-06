import { createFileRoute } from "@tanstack/react-router";
import { HelpCircle, Plus } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { faqs } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageHead({
      title: "FAQ — The Money Playbook Podcast",
      description:
        "Answers to common questions about The Money Playbook Podcast: what it covers, who hosts it, and how often episodes drop.",
      path: "/faq",
      ogDescription: "Common questions about the show, answered.",
    }),

    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }),
      },
    ],
  }),
  component: Faq,
});

const bars = ["bg-mint", "bg-violet", "bg-coral", "bg-brass"];

function Faq() {
  return (
    <div className="aurora animate-aurora scanlines">
      <div className="section-shell py-14 sm:py-20">
        <p className="eyebrow animate-rise"><span className="inline-block" aria-hidden>◆</span> Questions</p>
        <h1 className="animate-rise mt-4 text-4xl sm:text-5xl">
          Frequently <span className="gradient-text animate-gradient">Asked</span>
        </h1>
        <div className="mt-10 max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 70} variant="flip">
            <details
              className="group tilt-hover rounded-2xl border border-border bg-card p-5 transition-colors duration-300 hover:border-primary"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 text-lg font-medium">
                <span
                  className={`h-8 w-1.5 shrink-0 rounded-full ${bars[i % bars.length]} transition-all duration-300 group-open:h-10`}
                />
                <HelpCircle className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                <span className="flex-1">{f.q}</span>
                <Plus className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="animate-rise mt-3 pl-6 text-sm text-muted-foreground">{f.a}</p>
            </details>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
