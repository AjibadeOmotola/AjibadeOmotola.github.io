export function SectionHeader({
  index,
  label,
  title,
  children,
}: {
  index: string;
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-3 font-mono text-xs tracking-wider text-accent">
          <span className="text-subtle">{"// "}</span>
          {index} — {label}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
      </div>
      {children}
    </div>
  );
}
