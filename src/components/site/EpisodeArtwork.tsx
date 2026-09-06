import { Headphones } from "lucide-react";
import type { Episode } from "@/data/episodes";

type Props = {
  episode: Episode;
  className?: string;
  /** Detail-page hero renders larger and eagerly. */
  priority?: boolean;
};

/**
 * Fixed 16:9 container so the layout never shifts, with a branded placeholder
 * when an episode has no artwork yet.
 */
export function EpisodeArtwork({ episode, className = "", priority = false }: Props) {
  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-secondary ${className}`}
    >
      {episode.image ? (
        <img
          src={episode.image}
          alt={`Artwork for episode ${episode.number}: ${episode.title}`}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 text-center"
          style={{ backgroundImage: "var(--gradient-card)" }}
          aria-hidden
        >
          <Headphones className="h-7 w-7 text-primary" />
          <span className="eyebrow">Episode {episode.number}</span>
        </div>
      )}
    </div>
  );
}
