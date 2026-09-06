import { Clock, Play } from "lucide-react";
import type { Episode } from "@/data/episodes";
import { listenLinks } from "@/data/site";
import { usePlayer } from "./PlayerBar";

type Props = {
  episode: Episode;
  size?: "sm" | "lg";
};

/**
 * Renders a real play button only when the episode has audio.
 * Without audio it offers the platform listen links instead — never a
 * control that silently does nothing.
 */
export function EpisodePlayButton({ episode, size = "lg" }: Props) {
  const { play, current, playing, toggle } = usePlayer();
  const isCurrent = current?.slug === episode.slug;

  const pad = size === "lg" ? "px-6 py-3 text-sm" : "px-4 py-2 text-xs";
  const icon = size === "lg" ? "h-4 w-4" : "h-3.5 w-3.5";

  if (episode.audioUrl) {
    return (
      <button
        onClick={() => (isCurrent ? toggle() : play(episode))}
        className={`hover-pop arcade-press inline-flex items-center gap-2 rounded-full font-semibold text-background ${pad}`}
        style={{ backgroundImage: "var(--gradient-hero)" }}
      >
        <Play className={icon} aria-hidden />
        {isCurrent && playing ? "Pause" : size === "lg" ? "Play episode" : "Play"}
      </button>
    );
  }

  if (listenLinks.length > 0) {
    return (
      <>
        <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          <Clock className="h-3.5 w-3.5" aria-hidden />
          Audio coming soon
        </span>
        {listenLinks.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`hover-pop arcade-press inline-flex items-center gap-2 rounded-full font-semibold text-background ${pad}`}
            style={{ backgroundImage: "var(--gradient-hero)" }}
          >
            <l.icon className={icon} aria-hidden />
            Listen on {l.label}
          </a>
        ))}
      </>
    );
  }

  return (
    <span
      aria-disabled="true"
      className={`inline-flex items-center gap-2 rounded-full border border-border font-semibold text-muted-foreground opacity-70 ${pad}`}
    >
      <Clock className={icon} aria-hidden />
      Audio coming soon
    </span>
  );
}
