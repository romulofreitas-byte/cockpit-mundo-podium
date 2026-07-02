type PodiumQuoteProps = {
  text: string;
  attribution: string;
  context: string;
  className?: string;
};

export function PodiumQuote({
  text,
  attribution,
  context,
  className,
}: PodiumQuoteProps) {
  return (
    <figure className={className}>
      <blockquote className="text-[13px] font-medium leading-relaxed text-mute">
        {text}
      </blockquote>
      <figcaption className="mt-2 space-y-1">
        <cite className="block text-[11px] not-italic text-mute-2">{attribution}</cite>
        <p className="text-[12px] leading-relaxed text-mute">{context}</p>
      </figcaption>
    </figure>
  );
}
