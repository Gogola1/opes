export function Capabilities({ items }: { items: string[] }) {
  return (
    <div className="border-y border-line">
      <div className="shell">
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 py-5">
          {items.map((item, index) => (
            <li key={item} className="flex items-center gap-8">
              {index > 0 && (
                <span
                  className="hidden h-1 w-1 rotate-45 bg-brass sm:block"
                  aria-hidden="true"
                />
              )}
              <span className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-graphite">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
