import mark from "@/assets/logo-mark.svg";

/**
 * Brand lockup rebuilt in the site's own display typeface (Bricolage Grotesque)
 * while keeping the original logo's layout: green "THE" speech tag, struck-through
 * "o" in Money, waveform standing in for the "o" in Playbook, and PODCAST beneath.
 *
 * Everything is sized in `em`, so the whole lockup scales from a single font size.
 */

function Waveform({ className = "" }: { className?: string }) {
  const bars = [0.34, 0.58, 0.42, 0.82, 0.62, 1, 0.7, 0.9, 0.5, 0.74, 0.4, 0.6, 0.3];
  return (
    <svg
      viewBox="0 0 100 60"
      className={className}
      role="presentation"
      aria-hidden
      preserveAspectRatio="none"
    >
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * 7.7 + 1}
          y={(60 - h * 60) / 2}
          width={4.4}
          height={h * 60}
          rx={0.6}
          fill="var(--primary)"
        />
      ))}
    </svg>
  );
}

export function Logo({ className = "text-[22px]" }: { className?: string }) {
  return (
    <span
      className={`font-display inline-block select-none leading-[0.86] tracking-[-0.03em] text-foreground ${className}`}
    >
      <span className="sr-only">The Money Playbook Podcast</span>
      <span aria-hidden className="block">
        {/* Row 1 — THE tag + Money */}
        <span className="flex items-center gap-[0.14em]">
          <span className="relative inline-flex items-center justify-center bg-primary px-[0.22em] pb-[0.1em] pt-[0.12em] font-extrabold text-[0.42em] uppercase leading-none tracking-[0.02em] text-primary-foreground">
            The
            <span
              className="absolute left-[0.55em] top-full h-[0.4em] w-[0.5em] bg-primary"
              style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
            />
          </span>
          <span className="font-extrabold text-[0.9em]">
            M
            <span className="relative inline-block">
              o
              <span className="absolute left-1/2 top-[0.08em] h-[0.86em] w-[0.07em] -translate-x-1/2 bg-current" />
            </span>
            ney
          </span>
        </span>

        {/* Row 2 — Playb + waveform + k */}
        <span className="flex items-center gap-[0.03em]">
          <span className="font-extrabold">Playb</span>
          <Waveform className="h-[0.56em] w-[0.8em]" />
          <span className="font-extrabold">k</span>
        </span>

        {/* Row 3 — PODCAST */}
        <span className="mt-[0.16em] block pr-[0.06em] text-right text-[0.26em] font-bold uppercase tracking-[0.42em]">
          Podcast
        </span>
      </span>
    </span>
  );
}

export function LogoMark({ className = "h-8 w-auto" }: { className?: string }) {
  return <img src={mark} alt="" aria-hidden className={className} decoding="async" />;
}
