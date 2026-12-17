"use client";

import Link from "next/link";
import { Card, PageHeader, Pill } from "@/components/cms/ui";
import { useCms } from "@/lib/cms/client";

type PageView = { id: number; code: string; status: string };
const labels: Record<string, { title: string; description: string }> = {
  home: { title: "მთავარი", description: "მთავარი გვერდის ძირითადი ტექსტები და სექციები." },
  about: { title: "ჩვენ შესახებ", description: "კომპანიის შესახებ ძირითადი ინფორმაცია." },
};
const collections = [
  { href: "/admin/services", title: "სერვისები", description: "სერვისების ძირითადი გვერდი და ცალკეული სერვისები." },
  { href: "/admin/blog", title: "ბლოგი", description: "ბლოგის გვერდი და ცალკეული სტატიები." },
  { href: "/admin/news", title: "სიახლეები", description: "სიახლეების გვერდი და ცალკეული პუბლიკაციები." },
  { href: "/admin/inbox", title: "კონტაქტი", description: "კონტაქტის მოთხოვნები და შემოსული შეტყობინებები." },
];

export default function PagesListPage() {
  const { data, loading, error } = useCms<PageView[]>("admin/pages");
  const pages = (data ?? []).filter((page) => page.code === "home" || page.code === "about");
  return <div>
    <PageHeader title="საიტის გვერდები" description="აირჩიე ძირითადი გვერდი ან შესაბამისი განყოფილება მისი შინაარსის სამართავად." />
    {loading ? <p className="text-sm text-muted">იტვირთება...</p> : null}
    {error ? <p className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</p> : null}
    <div className="grid gap-4 md:grid-cols-2">{pages.map((page) => { const copy = labels[page.code]; return <Link key={page.id} href={`/admin/pages/${page.id}`} className="group"><Card className="h-full p-5 transition-colors group-hover:border-brass group-hover:bg-paper"><div className="flex items-start justify-between gap-4"><div><h2 className="text-lg font-semibold text-ink">{copy?.title ?? page.code}</h2><p className="mt-2 text-sm leading-6 text-muted">{copy?.description}</p></div><Pill tone="brass">{page.status === "published" ? "გამოქვეყნებული" : "დრაფტი"}</Pill></div><span className="mt-6 inline-flex text-sm font-medium text-brass-deep">რედაქტირება →</span></Card></Link>; })}</div>
    <div className="mt-8"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">კონტენტის მართვა</p><div className="grid gap-4 md:grid-cols-2">{collections.map((item) => <Link key={item.href} href={item.href} className="group"><Card className="p-5 transition-colors group-hover:border-brass group-hover:bg-paper"><h2 className="text-lg font-semibold text-ink">{item.title}</h2><p className="mt-2 text-sm leading-6 text-muted">{item.description}</p><span className="mt-5 inline-flex text-sm font-medium text-brass-deep">მართვა →</span></Card></Link>)}</div></div>
  </div>;
}
