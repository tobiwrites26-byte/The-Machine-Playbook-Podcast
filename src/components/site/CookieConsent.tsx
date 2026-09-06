import { Cookie, Sparkles, X } from "lucide-react";
import { useConsent } from "@/lib/consent";
import { PLAYER_BAR_HEIGHT, usePlayer } from "./PlayerBar";

export function CookieConsent() {
  const { bannerOpen, status, accept, reject, dismiss } = useConsent();
  const { current } = usePlayer();

  if (!bannerOpen) return null;

  const playerVisible = Boolean(current?.audioUrl);

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 sm:px-4 sm:pb-4"
      style={playerVisible ? { paddingBottom: PLAYER_BAR_HEIGHT + 12 } : undefined}
    >
      <div className="scanlines aurora animate-rise mx-auto flex max-w-3xl flex-col items-start gap-4 rounded-2xl border border-border bg-card/95 p-5 shadow-2xl backdrop-blur sm:flex-row sm:items-center sm:p-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-background">
          <Cookie className="h-5 w-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Cookies & analytics.</span>{" "}
            We use cookies to understand what’s working and keep the show rolling. You can
            accept analytics or keep things private — your call, and you can change it anytime
            from “Cookie settings” in the footer.
            {status !== "unset" && (
              <span className="mt-1 block font-mono text-xs uppercase tracking-[0.16em] text-primary">
                Current choice: analytics {status === "accepted" ? "on" : "off"}
              </span>
            )}
          </p>
        </div>
        <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
          <button
            type="button"
            onClick={reject}
            className="arcade-press flex-1 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:border-primary hover:text-foreground sm:flex-none"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={accept}
            className="arcade-press sheen inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-background transition-transform duration-300 hover:scale-105 sm:flex-none"
            style={{ backgroundImage: "linear-gradient(90deg, #C4F582, #01AC65)" }}
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            Accept
          </button>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close without changing your choice"
            title="Close — nothing is tracked until you accept"
            className="shrink-0 rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
