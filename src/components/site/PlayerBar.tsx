import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AlertTriangle, Loader2, Pause, Play, RotateCcw, RotateCw, X } from "lucide-react";
import type { Episode } from "@/data/episodes";

/** Approx. rendered height of the fixed player bar, used for layout offsets. */
export const PLAYER_BAR_HEIGHT = 104;

type PlayerState = {
  current: Episode | null;
  playing: boolean;
  loading: boolean;
  error: boolean;
  currentTime: number;
  duration: number;
  play: (ep: Episode) => void;
  toggle: () => void;
  close: () => void;
  seek: (seconds: number) => void;
  skip: (delta: number) => void;
  /** Play (or continue) an episode and jump straight to a timestamp. */
  playAt: (ep: Episode, seconds: number) => void;
};

const PlayerContext = createContext<PlayerState | null>(null);

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside PlayerProvider");
  return ctx;
}

export function parseTimestamp(value: string) {
  const parts = value.split(":").map((p) => Number(p));
  if (parts.some((p) => Number.isNaN(p))) return 0;
  return parts.reduce((acc, p) => acc * 60 + p, 0);
}

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
  return `${h > 0 ? `${h}:` : ""}${mm}:${String(s).padStart(2, "0")}`;
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);
  const [current, setCurrent] = useState<Episode | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const play = useCallback((ep: Episode) => {
    if (!ep.audioUrl) return;
    setCurrent((prev) => {
      if (prev?.slug !== ep.slug) {
        setCurrentTime(0);
        setDuration(0);
        setError(false);
        setLoading(true);
      }
      return ep;
    });
    setPlaying(true);
  }, []);

  const playAt = useCallback(
    (ep: Episode, seconds: number) => {
      if (!ep.audioUrl) return;
      pendingSeekRef.current = seconds;
      play(ep);
      const audio = audioRef.current;
      if (audio && current?.slug === ep.slug && audio.readyState > 0) {
        audio.currentTime = seconds;
        pendingSeekRef.current = null;
        setCurrentTime(seconds);
      }
    },
    [current?.slug, play],
  );

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.max(0, Math.min(seconds, audio.duration || seconds));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  const skip = useCallback(
    (delta: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      seek(audio.currentTime + delta);
    },
    [seek],
  );

  const toggle = useCallback(() => setPlaying((p) => !p), []);

  const close = useCallback(() => {
    setPlaying(false);
    setCurrent(null);
    setCurrentTime(0);
    setDuration(0);
    setError(false);
    setLoading(false);
  }, []);

  // Keep the single <audio> element in sync with intent.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current?.audioUrl) return;
    if (playing) {
      void audio.play().catch(() => {
        setPlaying(false);
        setError(true);
      });
    } else {
      audio.pause();
    }
  }, [playing, current?.slug, current?.audioUrl]);

  const value = useMemo<PlayerState>(
    () => ({
      current,
      playing,
      loading,
      error,
      currentTime,
      duration,
      play,
      playAt,
      toggle,
      close,
      seek,
      skip,
    }),
    [
      current,
      playing,
      loading,
      error,
      currentTime,
      duration,
      play,
      playAt,
      toggle,
      close,
      seek,
      skip,
    ],
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      {current?.audioUrl && (
        <audio
          ref={audioRef}
          src={current.audioUrl}
          preload="metadata"
          onLoadStart={() => setLoading(true)}
          onWaiting={() => setLoading(true)}
          onCanPlay={() => setLoading(false)}
          onLoadedMetadata={(e) => {
            const audio = e.currentTarget;
            setDuration(audio.duration || 0);
            setLoading(false);
            if (pendingSeekRef.current != null) {
              audio.currentTime = pendingSeekRef.current;
              setCurrentTime(pendingSeekRef.current);
              pendingSeekRef.current = null;
            }
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onPlaying={() => {
            setLoading(false);
            setError(false);
          }}
          onEnded={() => setPlaying(false)}
          onError={() => {
            setError(true);
            setLoading(false);
            setPlaying(false);
          }}
        />
      )}
      <PlayerBar />
    </PlayerContext.Provider>
  );
}

function PlayerBar() {
  const { current, playing, loading, error, currentTime, duration, toggle, close, seek, skip } =
    usePlayer();
  if (!current?.audioUrl) return null;

  const max = duration || parseTimestamp(current.duration.replace(/[^\d:]/g, "")) || 0;
  const progress = max > 0 ? (currentTime / max) * 100 : 0;

  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 animate-rise px-2 sm:px-3">
      <div className="section-shell !py-0">
        <div className="glow-card flex items-center gap-2 rounded-2xl border border-border bg-card/95 p-2.5 sm:gap-4 sm:p-3">
          <button
            onClick={() => skip(-15)}
            aria-label="Back 15 seconds"
            className="arcade-press hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary sm:flex"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
          </button>

          <button
            onClick={toggle}
            aria-label={playing ? "Pause episode" : "Play episode"}
            className="hover-pop arcade-press flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-primary-foreground"
            style={{ backgroundColor: "var(--primary)" }}
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            ) : playing ? (
              <Pause className="h-5 w-5" aria-hidden />
            ) : (
              <Play className="h-5 w-5" aria-hidden />
            )}
          </button>

          <button
            onClick={() => skip(30)}
            aria-label="Forward 30 seconds"
            className="arcade-press hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary sm:flex"
          >
            <RotateCw className="h-4 w-4" aria-hidden />
          </button>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{current.title}</p>
            <p className="truncate text-xs text-muted-foreground">
              Episode {current.number}
              {current.guest ? ` with ${current.guest}` : ""}
            </p>

            {error ? (
              <p className="mt-1 inline-flex items-center gap-2 text-xs text-coral">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
                This audio could not be loaded.
              </p>
            ) : (
              <div className="mt-2 flex items-center gap-2">
                <span className="font-mono text-[11px] text-muted-foreground">
                  {formatTime(currentTime)}
                </span>
                <div className="relative h-4 flex-1">
                  <div className="pointer-events-none absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${progress}%`, backgroundColor: "var(--primary)" }}
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={max || 0}
                    step={1}
                    value={Math.min(currentTime, max || 0)}
                    onChange={(e) => seek(Number(e.target.value))}
                    aria-label="Seek within episode"
                    aria-valuetext={`${formatTime(currentTime)} of ${formatTime(max)}`}
                    className="absolute inset-0 h-4 w-full cursor-pointer appearance-none bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  />
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {formatTime(max)}
                </span>
              </div>
            )}
          </div>

          <div className="hidden h-5 items-end gap-1 sm:flex" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`w-1 rounded-sm bg-primary ${playing ? "animate-eq" : "origin-bottom scale-y-[0.25]"}`}
                style={{ height: "100%", animationDelay: `${i * 180}ms` }}
              />
            ))}
          </div>

          <button
            onClick={close}
            aria-label="Close player"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
