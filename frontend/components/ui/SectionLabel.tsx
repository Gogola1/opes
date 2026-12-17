export function SectionLabel({
  index,
  label,
  tone = "dark",
}: {
  index: string;
  label: string;
  tone?: "dark" | "light";
}) {
  return (
    <p className="flex items-center gap-3">
      <span className="h-px w-7 bg-brass" aria-hidden="true" />
      <span className="eyebrow text-brass-deep">{index}</span>
      <span aria-hidden="true" className={tone === "light" ? "text-paper/30" : "text-ink/30"}>
        —
      </span>
      <span className={`eyebrow ${tone === "light" ? "text-paper/60" : "text-muted"}`}>
        {label}
      </span>
    </p>
  );
}
