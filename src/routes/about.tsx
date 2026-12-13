import { Reveal } from "@/components/site/Reveal";
import { createFileRoute } from "@tanstack/react-router";
import { Mic, Radio } from "lucide-react";
import { hosts, socialLinks } from "@/data/site";
import { SITE_NAME, absoluteUrl, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...pageHead({
      title: "About the Show — The Money Playbook Podcast",
      description:
        "What The Money Playbook Podcast is about and who hosts it — practical money strategy without the jargon.",
      path: "/about",
      ogTitle: "About — The Money Playbook Podcast",
      ogDescription: "The story behind the show and the people hosting it.",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": hosts.map((h) => ({
            "@type": "Person",
            name: h.name,
            jobTitle: h.role,
            description: h.bio,
            image: absoluteUrl(h.image),
            url: h.url,
            sameAs: [h.url, ...socialLinks.map((l) => l.href)],
            worksFor: {
              "@type": "PodcastSeries",
              name: SITE_NAME,
              url: absoluteUrl("/"),
            },
          })),
        }),
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="scanlines">
      <div className="section-shell py-14 sm:py-20">
        <h1 className="animate-rise text-4xl sm:text-5xl">About The Money Playbook</h1>
        <Reveal className="mt-8 max-w-3xl space-y-5 text-muted-foreground">
          <p>
            Placeholder copy: describe the show in two or three paragraphs. What it covers, who it
            is for, and why it exists.
          </p>
          <p>
            Each episode is a candid conversation about the decisions behind the money — the wins,
            the losses, the systems, and the numbers people rarely say out loud.
          </p>
        </Reveal>

        <Reveal as="h2" variant="left" className="mt-12 text-2xl sm:mt-16 sm:text-3xl">
          Meet the hosts
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {hosts.map((h, i) => (
            <Reveal key={h.name} delay={i * 120} variant={i % 2 === 0 ? "left" : "right"}>
              <div className="glow-card tilt-hover group rounded-2xl border border-border bg-card p-6 hover:border-primary">
                <div className="relative">
                  <div
                    className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full transition-transform duration-500"
                    style={{ backgroundColor: "var(--secondary)" }}
                    aria-hidden
                  >
                    {h.image ? (
                      <img
                        src={h.image}
                        alt={h.name}
                        className="h-full w-full object-cover object-top"
                        loading="lazy"
                      />
                    ) : i % 2 === 0 ? (
                      <Mic className="h-8 w-8 text-primary" />
                    ) : (
                      <Radio className="h-8 w-8 text-primary" />
                    )}
                  </div>
                  <h3 className="mt-4 text-xl">{h.name}</h3>
                  <p className="text-sm text-primary">{h.role}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{h.bio}</p>
                  {h.url && (
                    <a
                      href={h.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="arcade-press mt-4 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      Visit {h.name.split(" ")[0]}'s portfolio
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
