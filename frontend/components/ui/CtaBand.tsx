import Link from "next/link";
import { ArrowUpRight } from "./ArrowUpRight";
import { Reveal } from "./Reveal";

export function CtaBand({
  eyebrow,
  title,
  lead,
  primary,
  href,
  note,
  tone = "paper",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  primary: string;
  href: string;
  note?: string;
  tone?: "paper" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <section className="bg-paper-deep text-ink">
      <div className="shell section grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
        <Reveal className="lg:col-span-7">
          <p className={`eyebrow ${dark ? "text-brass" : "text-brass-deep"}`}>{eyebrow}</p>
          <h2 className="h2 mt-5 max-w-[22ch]">{title}</h2>
        </Reveal>
        <Reveal delay={90} className="lg:col-span-5">
          {lead && (
            <p className={`text-[15.5px] leading-[1.8] ${dark ? "text-paper/65" : "text-muted"}`}>
              {lead}
            </p>
          )}
          <Link
            href={href}
            className="btn mt-7 btn-primary"
          >
            {primary}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          {note && (
            <p
              className={`mt-5 text-[10.5px] uppercase tracking-[0.14em] ${
                dark ? "text-paper/40" : "text-muted"
              }`}
            >
              {note}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
