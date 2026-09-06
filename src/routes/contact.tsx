import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Mail,
  Megaphone,
  Mic,
  Send,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { supabase } from "@/integrations/supabase/client";
import { sponsorContact } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Contact — The Money Playbook Podcast",
      description:
        "Get in touch with The Money Playbook Podcast — listener questions, press and media requests, corrections, and collaboration ideas.",
      path: "/contact",
      ogTitle: "Contact The Money Playbook Podcast",
      ogDescription: "Questions, press requests, corrections, or collaboration ideas — reach the team.",
    }),
  component: Contact,
});

const inputClass =
  "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/30";

const topics = [
  "Listener question or feedback",
  "Press or media request",
  "Correction to an episode",
  "Collaboration or cross-promo",
  "Something else",
];

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(topics[0] as string);
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setError("That email address does not look right.");
      return;
    }

    setState("loading");
    const { error: insertError } = await supabase.from("contact_messages").insert({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      topic,
      message: message.trim(),
    });

    if (insertError) {
      setState("idle");
      setError("We could not send your message just now. Please try again in a moment.");
      return;
    }

    setState("done");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="aurora animate-aurora">
      <div className="section-shell py-14 sm:py-20">
        <p className="eyebrow animate-rise">
          <span className="inline-block" aria-hidden>
            ◆
          </span>{" "}
          Say hello
        </p>
        <h1 className="animate-rise mt-4 max-w-2xl text-4xl sm:text-5xl">
          Got something to <span className="gradient-text animate-gradient">tell us?</span>
        </h1>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          Questions about an episode, a correction, a press request, or an idea we should hear —
          this reaches the two of us directly. We read everything.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Reveal variant="zoom">
            <form
              className="glow-card space-y-4 rounded-3xl border border-border bg-card p-6 sm:p-8"
              onSubmit={submit}
            >
              <h2 className="text-2xl">Send a message</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ct-name" className="mb-1.5 block text-sm text-muted-foreground">
                    Your name
                  </label>
                  <input
                    id="ct-name"
                    className={inputClass}
                    name="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="ct-email" className="mb-1.5 block text-sm text-muted-foreground">
                    Email
                  </label>
                  <input
                    id="ct-email"
                    className={inputClass}
                    type="email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="ct-topic" className="mb-1.5 block text-sm text-muted-foreground">
                  What is this about?
                </label>
                <select
                  id="ct-topic"
                  className={inputClass}
                  name="topic"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  {topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ct-message" className="mb-1.5 block text-sm text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="ct-message"
                  className={`${inputClass} min-h-32`}
                  name="message"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={state === "loading"}
                className="animate-gradient hover-pop arcade-press inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-background hover:scale-105 disabled:opacity-70"
                style={{ backgroundImage: "var(--gradient-hero)" }}
              >
                {state === "loading" ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                ) : (
                  <Send className="h-4 w-4" aria-hidden />
                )}
                {state === "loading" ? "Sending…" : "Send message"}
              </button>
              {state === "done" && (
                <p className="animate-rise flex items-center gap-2 text-sm text-mint" role="status">
                  <CheckCircle2 className="h-4 w-4" aria-hidden />
                  Message received — thank you. We reply to everything we can.
                </p>
              )}
              {error && (
                <p className="animate-rise flex items-center gap-2 text-sm text-coral" role="alert">
                  <AlertTriangle className="h-4 w-4" aria-hidden />
                  {error}
                </p>
              )}
            </form>
          </Reveal>

          <div className="space-y-4">
            <Reveal variant="left">
              <div className="hover-lift rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary">
                <Mic className="h-5 w-5 text-primary" aria-hidden />
                <h2 className="mt-3 text-lg">Want to be a guest?</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Guest pitches have their own form so they do not get lost in here.
                </p>
                <Link to="/guest" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                  Pitch yourself or someone else →
                </Link>
              </div>
            </Reveal>
            <Reveal variant="left" delay={90}>
              <div className="hover-lift rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary">
                <Megaphone className="h-5 w-5 text-primary" aria-hidden />
                <h2 className="mt-3 text-lg">Advertising or sponsorship?</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Rates, formats, and an enquiry form live on the sponsor page.
                </p>
                <Link to="/sponsor" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                  See sponsorship options →
                </Link>
              </div>
            </Reveal>
            <Reveal variant="left" delay={180}>
              <div className="rounded-2xl border border-border bg-card p-5">
                <Mail className="h-5 w-5 text-primary" aria-hidden />
                <h2 className="mt-3 text-lg">Prefer email?</h2>
                <a
                  href={`mailto:${sponsorContact.email}?subject=Hello%20—%20The%20Money%20Playbook%20Podcast`}
                  className="mt-2 block break-all text-sm text-primary hover:underline"
                >
                  {sponsorContact.email}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
