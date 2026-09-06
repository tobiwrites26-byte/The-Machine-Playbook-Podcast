import { useState } from "react";
import { Play } from "lucide-react";

type Props = {
  youtubeId: string;
  title: string;
};

/**
 * Click-to-play YouTube embed. Nothing from youtube.com loads (and no
 * third-party cookies are set) until the visitor explicitly presses play, so
 * the embed can't bypass the site's cookie consent gate. The poster frame is
 * served by YouTube's cookieless image host.
 */
export function YouTubeEmbed({ youtubeId, title }: Props) {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      className="group relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-secondary"
      aria-label={`Play video: ${title}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-background/40">
        <span
          className="flex h-16 w-16 items-center justify-center rounded-full text-background shadow-lg"
          style={{ backgroundImage: "var(--gradient-hero)" }}
        >
          <Play className="h-7 w-7" aria-hidden />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 bg-background/80 px-4 py-2 text-left text-xs text-muted-foreground">
        Watch on YouTube — the video only loads after you press play.
      </span>
    </button>
  );
}
