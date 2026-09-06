import { Link } from "@tanstack/react-router";
import { Home, Search } from "lucide-react";
import notFoundArt from "@/assets/mascot-404.png.asset.json";

const navItems = [
  { label: "Episodes", to: "/episodes" },
  { label: "Glossary", to: "/glossary" },
  { label: "About", to: "/about" },
  { label: "Be a Guest", to: "/guest" },
  { label: "Sponsor", to: "/sponsor" },
  { label: "FAQ", to: "/faq" },
] as const;

export function NotFoundPage() {
  return (
    <div className="aurora animate-aurora scanlines relative flex min-h-[78vh] items-center px-4 py-16 sm:py-20">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
        {/* Copy */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <div className="mb-6 inline-flex items-center gap-3">
            <span className="text-2xl text-coral" aria-hidden>
              ▶
            </span>
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-mint">
              Signal Lost
            </span>
            <span className="text-2xl text-coral" aria-hidden>
              ◀
            </span>
          </div>

          <h1 className="text-3xl font-bold text-foreground sm:text-5xl">
            This page dropped out of the market
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground sm:text-base lg:mx-0">
            The link you followed led nowhere — like a stock with no ticker. Let's
            get you back to something that pays off.
          </p>

          {/* Equalizer glitch bar */}
          <div
            className="mt-8 flex h-8 items-end justify-center gap-1 lg:justify-start"
            aria-hidden
          >
            {[6, 14, 22, 10, 18, 28, 12, 24, 8, 20].map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-sm"
                style={{
                  height: `${h}px`,
                  background:
                    i % 3 === 0
                      ? "var(--mint)"
                      : i % 3 === 1
                        ? "var(--violet)"
                        : "var(--coral)",
                  animationDelay: `${i * 0.12}s`,
                }}
              />
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link
              to="/"
              className="arcade-press hover-pop inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:scale-105"
            >
              <Home className="h-4 w-4" />
              Go home
            </Link>
            <Link
              to="/episodes"
              className="arcade-press hover-pop inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Search className="h-4 w-4" />
              Browse episodes
            </Link>
          </div>

          {/* Quick links grid */}
          <nav className="mt-10">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Quick warp
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="arcade-press hover-pop rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        {/* Artwork */}
        <div className="order-1 lg:order-2">
          <img
            src={notFoundArt.url}
            alt="The Money Playbook mascot searching with a magnifying glass beside a large 404"
            width={1656}
            height={922}
            className="mx-auto w-full max-w-xl select-none drop-shadow-[0_24px_60px_rgba(1,172,101,0.35)]"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}
