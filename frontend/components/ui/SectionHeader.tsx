import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";

export function SectionHeader({
  index,
  label,
  title,
  lead,
  tone = "light",
}: {
  index: string;
  label: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <SectionLabel index={index} label={label} tone={tone} />
      </div>
      <Reveal className="lg:col-span-8">
        <h2 className="h2 max-w-[22ch]">{title}</h2>
        {lead && (
          <p
            className={`mt-5 max-w-[52ch] text-[15.5px] leading-[1.8] ${
              tone === "dark" ? "text-paper/60" : "text-muted"
            }`}
          >
            {lead}
          </p>
        )}
      </Reveal>
    </div>
  );
}
