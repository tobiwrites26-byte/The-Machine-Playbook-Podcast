import { Link } from "@tanstack/react-router";
import { Headphones, Instagram, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const INSTAGRAM_URL = "https://www.instagram.com/themoneyplaybookpodcast?utm_source=qr";

const nav = [
  { to: "/", label: "Home" },
  { to: "/episodes", label: "Episodes" },
  { to: "/glossary", label: "Glossary" },
  { to: "/about", label: "About" },
  { to: "/guest", label: "Be a Guest" },
  { to: "/sponsor", label: "Sponsor" },
  { to: "/faq", label: "FAQ" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="section-shell grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 lg:flex lg:justify-between lg:gap-6">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="group flex min-w-0 items-center transition-transform duration-300 hover:-translate-y-0.5"
          aria-label="The Money Playbook Podcast — home"
        >
          <Logo className="shrink-0 text-[19px] transition-transform duration-300 group-hover:scale-105 sm:text-[21px]" />
        </Link>
        <nav className="hidden items-center gap-4 text-sm lg:flex xl:gap-6">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="story-link text-muted-foreground transition-colors duration-300 hover:text-foreground"
              activeProps={{ className: "text-foreground font-medium" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow The Money Playbook Podcast on Instagram"
            className="hover-pop arcade-press inline-flex h-10 items-center gap-2 rounded-full border border-border px-3 text-sm font-semibold text-foreground transition-colors hover:border-[#C4F582] hover:text-[#C4F582] sm:px-4"
          >
            <Instagram className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">Instagram</span>
          </a>
          <Link
            to="/episodes"
            className="hover-pop arcade-press hidden items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:-translate-y-0.5 hover:scale-105 lg:inline-flex"
          >
            <Headphones className="h-4 w-4" aria-hidden />
            Listen now
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-rise border-t border-border/60 bg-background/95 backdrop-blur lg:hidden">
          <nav className="section-shell flex flex-col py-2">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-2 py-3 text-base text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                activeProps={{ className: "text-foreground font-semibold" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mb-3 mt-2 arcade-press inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-3 text-sm font-semibold text-foreground"
            >
              <Instagram className="h-4 w-4" aria-hidden />
              Follow on Instagram
            </a>
            <Link
              to="/episodes"
              onClick={() => setOpen(false)}
              className="mb-3 arcade-press inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
            >
              <Headphones className="h-4 w-4" aria-hidden />
              Listen now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
