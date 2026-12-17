"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/brand/LogoMark";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { Locale } from "@/lib/i18n";
import type { HomeContent } from "@/lib/content";
import type { ServicesContent } from "@/lib/content/services";

export function Header({
  locale,
  nav,
  ui,
  services,
}: {
  locale: Locale;
  nav: HomeContent["nav"];
  ui: HomeContent["ui"];
  services: ServicesContent["services"];
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    const target = `/${locale}${href}`;
    return pathname === target || pathname?.startsWith(`${target}/`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b bg-burgundy transition-colors duration-300 ${
          scrolled || open ? "border-burgundy-soft" : "border-transparent"
        }`}
      >
        <div className="shell flex h-[76px] items-center justify-between gap-6">
          <Link href={`/${locale}`} aria-label={ui.home} className="flex shrink-0 items-center gap-3">
            <LogoMark className="h-[30px] w-[30px] text-brass" />
            <span className="font-display text-[20px] font-semibold leading-none tracking-[0.24em] text-brass">
              OPES
            </span>
          </Link>

          <div className="ml-auto flex items-center gap-8">
            <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
              {nav.map((item) => {
                const serviceItem = item.href === "/services";
                const linkClass = `relative text-[12.5px] tracking-[0.04em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-brass after:transition-transform hover:text-brass-hover hover:after:origin-left hover:after:scale-x-100 ${isActive(item.href) ? "text-brass after:origin-left after:scale-x-100" : "text-paper"}`;

                if (!serviceItem) {
                  return <Link key={item.label} href={`/${locale}${item.href}`} aria-current={isActive(item.href) ? "page" : undefined} className={linkClass}>{item.label}</Link>;
                }

                return (
                  <div key={item.label} className="group relative py-7">
                    <Link href={`/${locale}${item.href}`} aria-current={isActive(item.href) ? "page" : undefined} className={linkClass}>{item.label}</Link>
                    <div className="invisible absolute right-0 top-full z-50 w-72 translate-y-2 border border-burgundy-soft bg-burgundy p-3 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      {Object.values(services).map((service) => (
                        <Link key={service.slug} href={`/${locale}/services/${service.slug}`} className="block border-b border-burgundy-soft px-4 py-3 last:border-b-0 hover:bg-burgundy-soft">
                          <span className="block font-display text-[1rem] text-paper">{service.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </nav>

            <div className="flex items-center gap-5">
              <div className="hidden md:block">
                <LanguageSwitcher active={locale} label={ui.language} inverted />
              </div>
              <Link href={`/${locale}/contact`} className="btn btn-primary hidden lg:inline-flex">
                {ui.contact}
              </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? ui.close : ui.menu}
              className="flex h-11 w-11 items-center justify-center xl:hidden"
            >
              <span className="relative block h-3.5 w-6" aria-hidden="true">
                <span
                    className={`absolute left-0 top-0 h-px w-6 bg-paper transition-transform duration-300 ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                    className={`absolute left-0 top-[6px] h-px w-6 bg-paper transition-opacity duration-300 ${
                    open ? "opacity-0" : ""
                  }`}
                />
                <span
                    className={`absolute left-0 top-[12px] h-px w-6 bg-paper transition-transform duration-300 ${
                    open ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-nav"
          className="menu-in fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto border-t border-burgundy-soft bg-burgundy xl:hidden"
        >
          <div className="shell flex min-h-full flex-col py-8">
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((item, index) => item.href === "/services" ? (
                <details key={item.label} className="border-b border-burgundy-soft">
                  <summary className="flex cursor-pointer list-none items-baseline justify-between py-4 font-display text-[1.6rem] text-paper">
                    <span>{item.label}</span>
                    <span className="text-[10px] tracking-[0.2em] text-brass">0{index + 1}</span>
                  </summary>
                  <div className="pb-3 pl-4">
                    {Object.values(services).map((service) => (
                      <Link key={service.slug} href={`/${locale}/services/${service.slug}`} onClick={() => setOpen(false)} className="block py-2 text-[14px] text-paper/75 hover:text-brass">
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <Link key={item.label} href={`/${locale}${item.href}`} onClick={() => setOpen(false)} aria-current={isActive(item.href) ? "page" : undefined} className={`flex items-baseline justify-between border-b border-line py-4 font-display text-[1.6rem] ${isActive(item.href) ? "text-brass" : "text-paper"}`}>
                  <span>{item.label}</span>
                  <span className="text-[10px] tracking-[0.2em] text-muted">0{index + 1}</span>
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-10">
              <LanguageSwitcher active={locale} label={ui.language} inverted />
              <Link
                href={`/${locale}/contact`}
                onClick={() => setOpen(false)}
                className="btn btn-primary mt-6 w-full"
              >
                {ui.contact}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
