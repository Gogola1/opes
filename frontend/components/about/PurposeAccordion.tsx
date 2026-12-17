type PurposeItem = { title: string; text: string };

export function PurposeAccordion({ items }: { items: PurposeItem[] }) {
  return (
    <div className="mt-10 border-t border-line">
      {items.map((item, index) => (
        <details key={item.title} className="group border-b border-line" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 marker:hidden">
            <span className="flex items-center gap-5">
              <span className="text-[10px] tracking-[0.2em] text-brass-deep">0{index + 1}</span>
              <span className="font-display text-[1.2rem]">{item.title}</span>
            </span>
            <span className="text-xl font-light text-muted transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="max-w-[58ch] pb-7 pl-10 text-[15px] leading-[1.8] text-muted">
            {item.text}
          </p>
        </details>
      ))}
    </div>
  );
}
