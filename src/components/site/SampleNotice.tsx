import { AlertTriangle } from "lucide-react";
import { SHOW_SAMPLE_CONTENT_NOTICE } from "@/data/site";

type Props = {
  /** Main sentence. Keep it short and unambiguous. */
  children: React.ReactNode;
  className?: string;
};

/**
 * Visible "this is sample content" notice. Every instance disappears when
 * SHOW_SAMPLE_CONTENT_NOTICE is set to false in src/data/site.ts at launch.
 */
export function SampleNotice({ children, className = "" }: Props) {
  if (!SHOW_SAMPLE_CONTENT_NOTICE) return null;
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-2xl border-2 border-coral/70 bg-coral/10 p-4 text-base font-medium text-foreground sm:p-5 ${className}`}
    >
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-coral" aria-hidden />
      <p className="leading-relaxed">{children}</p>
    </div>
  );
}

/** Inline marker for invented names / attributions. */
export function SampleTag({ className = "" }: { className?: string }) {
  if (!SHOW_SAMPLE_CONTENT_NOTICE) return null;
  return (
    <span
      className={`inline-flex items-center rounded-full border border-coral/70 bg-coral/10 px-2 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-coral ${className}`}
    >
      Sample
    </span>
  );
}
