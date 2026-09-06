import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Mascot } from "./Mascot";
import { listenLinks, socialLinks } from "@/data/site";
import { useConsent } from "@/lib/consent";

export function SiteFooter() {
  const { openBanner } = useConsent();

  return (
    <footer className="safe-bottom mt-16 border-t border-border/60 py-10 sm:mt-24 sm:py-12">
      <div className="section-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <Mascot decorative className="h-16 w-auto shrink-0 sm:h-20" />
          <div className="min-w-0">
            <Logo className="text-[22px] sm:text-[26px]" />
            <p className="mt-1 text-sm text-muted-foreground">
              Real conversations about building, growing, and keeping wealth.
            </p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <Link to="/episodes" className="hover:text-foreground">
            Episodes
          </Link>
          <Link to="/about" className="hover:text-foreground">
            About
          </Link>
          <Link to="/guest" className="hover:text-foreground">
            Be a Guest
          </Link>
          <Link to="/sponsor" className="hover:text-foreground">
            Sponsor
          </Link>
          <Link to="/faq" className="hover:text-foreground">
            FAQ
          </Link>
          <Link to="/contact" className="hover:text-foreground">
            Contact
          </Link>
        </nav>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <div className="flex gap-3">
            {listenLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                aria-label={l.label}
                className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <l.icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
          <div className="flex gap-3">
            {socialLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={l.label}
                className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <l.icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="section-shell mt-8 flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} The Money Playbook Podcast. All rights reserved.</p>
        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <Link to="/terms" className="story-link hover:text-foreground">
            Terms of Service
          </Link>
          <Link to="/disclaimer" className="story-link hover:text-foreground">
            Disclaimer
          </Link>
          <button
            type="button"
            onClick={openBanner}
            className="story-link hover:text-foreground"
          >
            Cookie settings
          </button>
        </nav>
      </div>
    </footer>
  );
}
