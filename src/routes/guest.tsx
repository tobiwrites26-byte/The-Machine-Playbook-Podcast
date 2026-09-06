import { Reveal } from "@/components/site/Reveal";
import { Mascot } from "@/components/site/Mascot";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/guest")({
  head: () =>
    pageHead({
      title: "Be a Guest — The Money Playbook Podcast",
      description:
        "Pitch yourself or someone else as a guest on The Money Playbook Podcast and share your money story.",
      path: "/guest",
      ogDescription: "Share your money story with our listeners.",
    }),
  component: Guest,
});

const inputClass =
  "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/30";

function Guest() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and what you would talk about.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setError("That email address does not look right.");
      return;
    }

    setState("loading");
    const { error: insertError } = await supabase.from("guest_pitches").insert({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
    });

    if (insertError) {
      setState("idle");
      setError("We could not send your pitch just now. Please try again in a moment.");
      return;
    }

    setState("done");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="aurora animate-aurora scanlines">
      <div className="section-shell relative py-14 sm:py-20">
        <Mascot
          decorative
          className="pointer-events-none absolute right-0 top-8 hidden h-64 w-auto lg:block"
        />
        <p className="eyebrow animate-rise"><span className="inline-block" aria-hidden>◆</span> Collaborate</p>
        <h1 className="animate-rise mt-4 max-w-2xl text-4xl sm:text-5xl">
          Building something <span className="gradient-text animate-gradient">worth talking about?</span>
        </h1>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          Founders, investors, advisors, and operators with unfiltered insight into how money
          really moves — tell us what you would cover.
        </p>

        <Reveal variant="zoom">
        <form
          className="glow-card mt-10 max-w-xl space-y-4 rounded-3xl border border-border bg-card p-6 sm:p-8"
          onSubmit={submit}
        >
          <label htmlFor="pitch-name" className="sr-only">Name</label>
          <input
            id="pitch-name"
            className={inputClass}
            placeholder="Name"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label htmlFor="pitch-email" className="sr-only">Email</label>
          <input
            id="pitch-email"
            className={inputClass}
            placeholder="Email"
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="pitch-message" className="sr-only">What would you talk about?</label>
          <textarea
            id="pitch-message"
            className={`${inputClass} min-h-32`}
            placeholder="What would you talk about?"
            name="message"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button
            type="submit"
            disabled={state === "loading"}
            className="animate-gradient hover-pop inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-background hover:scale-105 disabled:opacity-70"
            style={{ backgroundImage: "var(--gradient-hero)" }}
          >
            {state === "loading" ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <Send className="h-4 w-4" aria-hidden />
            )}
            {state === "loading" ? "Sending…" : "Send pitch"}
          </button>
          {state === "done" && (
            <p className="animate-rise flex items-center gap-2 text-sm text-mint" role="status">
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              Pitch received — thank you. We read every one and reply if it is a fit.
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
      </div>
    </div>
  );
}
