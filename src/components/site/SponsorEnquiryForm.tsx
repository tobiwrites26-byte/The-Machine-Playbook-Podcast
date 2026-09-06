import { useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { sponsorTiers } from "@/data/site";

const inputClass =
  "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/30";

const budgets = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "Not sure yet",
];

export function SponsorEnquiryForm() {
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [placement, setPlacement] = useState(sponsorTiers[0]?.name ?? "");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!company.trim() || !contactName.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your company, name, email, and a short message.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setError("That email address does not look right.");
      return;
    }
    if (!placement) {
      setError("Please choose the placement you are interested in.");
      return;
    }

    setState("loading");
    const { error: insertError } = await supabase.from("sponsor_enquiries").insert({
      company: company.trim(),
      contact_name: contactName.trim(),
      email: email.trim().toLowerCase(),
      placement,
      budget: budget.trim() || null,
      message: message.trim(),
    });

    if (insertError) {
      setState("idle");
      setError("We could not send your enquiry just now. Please try again in a moment.");
      return;
    }

    setState("done");
    setCompany("");
    setContactName("");
    setEmail("");
    setBudget("");
    setMessage("");
  }

  return (
    <form className="mt-6 space-y-4" onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sp-company" className="mb-1.5 block text-sm text-muted-foreground">
            Company or brand
          </label>
          <input
            id="sp-company"
            className={inputClass}
            name="company"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="sp-name" className="mb-1.5 block text-sm text-muted-foreground">
            Your name
          </label>
          <input
            id="sp-name"
            className={inputClass}
            name="contact_name"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="sp-email" className="mb-1.5 block text-sm text-muted-foreground">
            Email
          </label>
          <input
            id="sp-email"
            className={inputClass}
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="sp-placement" className="mb-1.5 block text-sm text-muted-foreground">
            Placement of interest
          </label>
          <select
            id="sp-placement"
            className={inputClass}
            name="placement"
            required
            value={placement}
            onChange={(e) => setPlacement(e.target.value)}
          >
            {sponsorTiers.map((t) => (
              <option key={t.name} value={t.name}>
                {t.name}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sp-budget" className="mb-1.5 block text-sm text-muted-foreground">
            Budget range <span className="text-xs">(optional)</span>
          </label>
          <select
            id="sp-budget"
            className={inputClass}
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          >
            <option value="">Prefer not to say</option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="sp-message" className="mb-1.5 block text-sm text-muted-foreground">
          What are you promoting, and who is it for?
        </label>
        <textarea
          id="sp-message"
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
        {state === "loading" ? "Sending…" : "Send enquiry"}
      </button>
      {state === "done" && (
        <p className="animate-rise flex items-center gap-2 text-sm text-mint" role="status">
          <CheckCircle2 className="h-4 w-4" aria-hidden />
          Enquiry received — thank you. We will come back to you with availability.
        </p>
      )}
      {error && (
        <p className="animate-rise flex items-center gap-2 text-sm text-coral" role="alert">
          <AlertTriangle className="h-4 w-4" aria-hidden />
          {error}
        </p>
      )}
    </form>
  );
}
