interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}
export function PageHeader({
  eyebrow,
  title,
  description,
  className = "",
}: PageHeaderProps) {
  return (
    <div className={className}>
      <p className="text-xs font-bold tracking-[.2em] text-clay">{eyebrow}</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">{title}</h1>
      {description && (
        <p className="mt-4 max-w-xl leading-7 text-ink/60">{description}</p>
      )}
    </div>
  );
}
