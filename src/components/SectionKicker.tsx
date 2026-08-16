export function SectionKicker({
  eyebrow,
  title,
  title2,
}: {
  eyebrow: string;
  title: string;
  title2?: string;
}) {
  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-foreground/60">
        <span className="w-8 h-px bg-foreground/40" />
        {eyebrow}
      </div>
      <h2 className="text-display text-[clamp(2.5rem,6vw,6rem)] mt-4">
        {title}
        {title2 && (
          <>
            <br />
            <em className="not-italic text-foreground/50">{title2}</em>
          </>
        )}
      </h2>
    </div>
  );
}
