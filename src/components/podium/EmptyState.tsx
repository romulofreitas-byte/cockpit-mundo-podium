import { PodiumCta } from "./PodiumCta";

export function EmptyState({
  message,
  ctaLabel,
  ctaHref,
}: {
  message: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <div className="py-16 text-center">
      <p className="mx-auto max-w-sm text-[13px] leading-relaxed text-mute">{message}</p>
      {ctaLabel && ctaHref && (
        <div className="mt-8 flex justify-center">
          <PodiumCta href={ctaHref}>{ctaLabel}</PodiumCta>
        </div>
      )}
    </div>
  );
}
