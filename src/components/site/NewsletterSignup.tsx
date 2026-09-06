import { useState } from "react";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setError("That email address does not look right.");
      return;
    }
    setState("loading");
    const { error: insertError } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: email.trim().toLowerCase() });

    if (insertError) {
      setState("idle");
      setError(
        insertError.code === "23505"
          ? "You're already on the list — nice."
          : "Something went wrong. Try again in a moment.",
      );
      return;
    }
    setState("done");
    setEmail("");
  };

  return (
    <div
      className="animate-gradient relative overflow-hidden rounded-3xl p-6 sm:p-10"
      style={{ backgroundImage: "var(--gradient-violet)" }}
    >
      <div className="relative max-w-xl text-background">
        <p className="font-mono text-xs uppercase tracking-[0.24em] opacity-80">The drop</p>
        <h2 className="mt-3 text-2xl sm:text-3xl">Get every episode in your inbox</h2>
        <p className="mt-3 text-sm opacity-90">
          One email a week: the new episode, the key numbers, and the one move to make.
        </p>

        {state === "done" ? (
          <p className="animate-pop mt-6 inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-semibold text-foreground">
            <CheckCircle2 className="h-4 w-4 text-mint" aria-hidden />
            You're in. Watch your inbox.
          </p>
        ) : (
          <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="relative flex-1">
              <Mail
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/50"
                aria-hidden
              />
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full rounded-full bg-background py-3 pl-11 pr-4 text-sm text-foreground outline-none ring-offset-2 focus:ring-2 focus:ring-foreground/30"
              />
            </div>
            <button
              type="submit"
              disabled={state === "loading"}
              className="hover-pop inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background disabled:opacity-70"
            >
              {state === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <Send className="h-4 w-4" aria-hidden />
              )}
              Subscribe
            </button>
          </form>
        )}
        {error && <p className="mt-3 text-sm font-medium text-background/90">{error}</p>}
      </div>
    </div>
  );
}
