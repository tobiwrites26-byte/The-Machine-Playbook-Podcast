import mascotAsset from "@/assets/mascot.png.asset.json";

export function Mascot({
  className = "",
  alt = "The Money Playbook Podcast mascot",
  decorative = false,
}: {
  className?: string;
  alt?: string;
  decorative?: boolean;
}) {
  return (
    <img
      src={mascotAsset.url}
      alt={decorative ? "" : alt}
      aria-hidden={decorative || undefined}
      loading="lazy"
      decoding="async"
      className={`select-none ${className}`}
    />
  );
}
