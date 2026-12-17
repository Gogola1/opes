"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { LogoMark } from "@/components/brand/LogoMark";
import { cms } from "@/lib/cms/client";
import { cn } from "@/components/cms/ui";

interface SessionUser {
  id: number;
  email: string;
  fullName: string;
  role: string;
}

interface NavItem {
  href: string;
  label: string;
  exact?: boolean;
  adminOnly?: boolean;
}

const CONTENT_NAV: NavItem[] = [
  { href: "/admin", label: "მთავარი", exact: true },
  { href: "/admin/pages", label: "საიტის გვერდები" },
  { href: "/admin/services", label: "სერვისები" },
  { href: "/admin/team", label: "გუნდი" },
  { href: "/admin/blog", label: "ბლოგი" },
  { href: "/admin/news", label: "სიახლეები" },
  { href: "/admin/media", label: "მედია" },
];

const SYSTEM_NAV: NavItem[] = [
  { href: "/admin/inbox", label: "მოთხოვნები" },
  { href: "/admin/settings", label: "პარამეტრები" },
  { href: "/admin/translations", label: "ინტერფეისის ტექსტები" },
  { href: "/admin/users", label: "მომხმარებლები", adminOnly: true },
  { href: "/admin/audit", label: "ჟურნალი", adminOnly: true },
];

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((part) => part.charAt(0).toUpperCase()).join("");
}

function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-[13px] transition-colors",
        active
          ? "bg-paper/10 text-paper shadow-[inset_2px_0_0_var(--brass)]"
          : "text-paper/70 hover:bg-paper/5 hover:text-paper",
      )}
    >
      {item.label}
    </Link>
  );
}

export function CmsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    cms<SessionUser>("admin/auth/me")
      .then(setUser)
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  async function logout() {
    setLoggingOut(true);
    try {
      await fetch("/api/cms/auth/logout", { method: "POST", credentials: "same-origin" });
    } finally {
      window.location.href = "/admin/login";
    }
  }

  const isActive = (item: NavItem) =>
    item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);

  const visibleSystem = SYSTEM_NAV.filter((item) => !item.adminOnly || user?.role === "admin");

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-paper/10 px-5 py-5">
        <LogoMark className="size-9 text-paper" />
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-paper">OPES</p>
          <p className="text-[11px] text-paper/60">მართვის პანელი</p>
        </div>
      </div>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        <div>
          <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/40">კონტენტი</p>
          <div className="space-y-0.5">
            {CONTENT_NAV.map((item) => (
              <NavLink key={item.href} item={item} active={isActive(item)} />
            ))}
          </div>
        </div>
        <div>
          <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/40">სისტემა</p>
          <div className="space-y-0.5">
            {visibleSystem.map((item) => (
              <NavLink key={item.href} item={item} active={isActive(item)} />
            ))}
          </div>
        </div>
      </nav>
      <div className="border-t border-paper/10 px-3 py-3">
        <Link
          href="/ka"
          target="_blank"
          className="flex items-center justify-between rounded-md px-3 py-2 text-[12px] text-paper/60 hover:bg-paper/5 hover:text-paper"
        >
          საიტის ნახვა
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh bg-paper">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 bg-ink lg:block">{sidebar}</aside>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="მენიუს დახურვა"
            className="absolute inset-0 bg-ink/50"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-64 bg-ink shadow-2xl">{sidebar}</aside>
        </div>
      ) : null}

      <div className="flex min-h-dvh flex-col lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
          <div className="flex h-14 items-center justify-between gap-3 px-4 lg:px-8">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-md border border-line px-2.5 py-1.5 text-sm text-ink lg:hidden"
              aria-label="მენიუ"
            >
              ☰
            </button>
            <div className="hidden text-[12px] text-muted lg:block">
              {user ? `შესული ხართ როგორც ${user.fullName}` : "იტვირთება…"}
            </div>
            <div className="flex items-center gap-2">
              {user ? (
                <Link
                  href="/admin/profile"
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-paper-deep"
                  title="პროფილი"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-paper">
                    {initials(user.fullName)}
                  </span>
                  <span className="hidden text-left sm:block">
                    <span className="block text-[12px] font-medium leading-tight text-ink">{user.fullName}</span>
                    <span className="block text-[10px] uppercase tracking-wide text-muted">
                      {user.role === "admin" ? "ადმინისტრატორი" : "რედაქტორი"}
                    </span>
                  </span>
                </Link>
              ) : null}
              <button
                type="button"
                onClick={logout}
                disabled={loggingOut}
                className="rounded-md border border-line px-3 py-1.5 text-[12px] text-ink hover:border-line-strong hover:bg-paper disabled:opacity-50"
              >
                {loggingOut ? "გასვლა…" : "გასვლა"}
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
