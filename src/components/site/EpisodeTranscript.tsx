import { useEffect, useRef, useState } from "react";
import { ChevronDown, FileText } from "lucide-react";
import type { Episode } from "@/data/episodes";
import { parseTimestamp, usePlayer } from "./PlayerBar";

/**
 * Full transcript, always present in the server-rendered HTML so search
 * engines index every word. The <details> element collapses it visually
 * without hiding it from crawlers, and no content is fetched on click.
 */
export function EpisodeTranscript({ episode }: { episode: Episode }) {
  const transcript = episode.transcript;
  if (!transcript || transcript.length === 0) return null;

  return (
    <details className="glow-card mt-14 rounded-2xl border border-border bg-card p-6" open>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
        <h2 className="flex items-center gap-2 text-xl">
          <FileText className="h-5 w-5 text-mint" aria-hidden />
          Transcript
        </h2>
        <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
      </summary>
      <TranscriptBody episode={episode} />
    </details>
  );
}

function TranscriptBody({ episode }: { episode: Episode }) {
  const transcript = episode.transcript!;
  const { playAt, current, currentTime } = usePlayer();
  const [follow, setFollow] = useState(true);
  const activeRef = useRef<HTMLLIElement | null>(null);

  const isCurrent = current?.slug === episode.slug;
  const starts = transcript.map((s) => parseTimestamp(s.time));
  const activeIndex = isCurrent
    ? starts.reduce((acc, start, i) => (currentTime >= start ? i : acc), -1)
    : -1;
  const seekable = Boolean(episode.audioUrl);

  // Jump to current position: keep the active line in view while playing.
  useEffect(() => {
    if (!follow || activeIndex < 0) return;
    activeRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [activeIndex, follow]);

  return (
    <div className="mt-5">
      {seekable && (
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={follow}
            onChange={(e) => setFollow(e.target.checked)}
            className="h-4 w-4 accent-[hsl(var(--primary))]"
          />
          Jump to current position while playing
        </label>
      )}

      <ol className="mt-5 max-h-[32rem] space-y-5 overflow-y-auto pr-2">
        {transcript.map((segment, i) => {
          const active = activeIndex === i;
          return (
            <li
              key={`${segment.time}-${i}`}
              ref={active ? activeRef : null}
              className={`rounded-lg px-3 py-2 transition-colors ${active ? "bg-secondary" : ""}`}
            >
              <div className="flex flex-wrap items-center gap-3">
                {seekable ? (
                  <button
                    type="button"
                    onClick={() => playAt(episode, starts[i] ?? 0)}
                    className={`font-mono text-xs transition-colors hover:text-mint ${
                      active ? "text-mint" : "text-primary"
                    }`}
                    aria-label={`Play from ${segment.time}`}
                  >
                    {segment.time}
                  </button>
                ) : (
                  <span className="font-mono text-xs text-primary">{segment.time}</span>
                )}
                <span className="text-sm font-semibold">{segment.speaker}</span>
              </div>
              <p
                className={`mt-1.5 max-w-[65ch] text-sm leading-relaxed ${
                  active ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {segment.text}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
