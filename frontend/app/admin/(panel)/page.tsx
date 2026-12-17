"use client";

import Link from "next/link";
import { useCms } from "@/lib/cms/client";
import {
  Card,
  ErrorBlock,
  LoadingBlock,
  PageHeader,
  Pill,
} from "@/components/cms/ui";
import {
  CONSULTATION_STATUS_LABEL,
  CONTACT_STATUS_LABEL,
  formatDateTime,
  type ContactView,
  type ConsultationView,
  type PageResponse,
  type StatsView,
} from "@/lib/cms/types";

const QUICK_LINKS = [
  { href: "/admin/pages", label: "გვერდების რედაქტორი" },
  { href: "/admin/services", label: "სერვისები" },
  { href: "/admin/blog", label: "ბლოგი" },
  { href: "/admin/news", label: "სიახლეები" },
  { href: "/admin/media", label: "მედია" },
  { href: "/admin/translations", label: "ინტერფეისის ტექსტები" },
];

export default function DashboardPage() {
  const stats = useCms<StatsView>("admin/stats");
  const consultations = useCms<PageResponse<ConsultationView>>("admin/inbox/consultations?page=0&size=5");
  const messages = useCms<PageResponse<ContactView>>("admin/inbox/messages?page=0&size=5");

  return (
    <div>
      <PageHeader
        title="მთავარი"
        description="საიტის მონაცემების მიმოხილვა და ბოლო მიღებული მოთხოვნები."
      />

      {stats.loading ? (
        <LoadingBlock />
      ) : stats.error ? (
        <ErrorBlock message={stats.error} onRetry={stats.reload} />
      ) : stats.data ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="გვერდები" value={stats.data.pages} />
          <StatCard label="სერვისები" value={stats.data.services} />
          <StatCard label="გუნდის წევრები" value={stats.data.teamMembers} />
          <StatCard label="ბლოგის სტატიები" value={stats.data.blogPosts} />
          <StatCard label="სიახლეები" value={stats.data.newsItems} />
          <StatCard label="მედია-ფაილები" value={stats.data.mediaFiles} />
          <StatCard
            label="ახალი კონსულტაციები"
            value={stats.data.newConsultations}
            href="/admin/inbox?tab=consultations&status=new"
            highlight={stats.data.newConsultations > 0}
          />
          <StatCard
            label="ახალი შეტყობინებები"
            value={stats.data.newContactMessages}
            href="/admin/inbox?tab=messages&status=new"
            highlight={stats.data.newContactMessages > 0}
          />
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink">ბოლო კონსულტაციები</h2>
            <Link href="/admin/inbox" className="text-[12px] text-brass-deep hover:underline">
              ყველა →
            </Link>
          </div>
          {consultations.loading ? (
            <p className="text-[12px] text-muted">იტვირთება…</p>
          ) : consultations.error ? (
            <p className="text-[12px] text-red-700">{consultations.error}</p>
          ) : (consultations.data?.items.length ?? 0) === 0 ? (
            <p className="text-[12px] text-muted">ჯერ არავითარი მოთხოვნა.</p>
          ) : (
            <ul className="divide-y divide-line">
              {consultations.data?.items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-ink">{item.fullName}</p>
                    <p className="truncate text-[11px] text-muted">
                      {item.email} · {formatDateTime(item.createdAt)}
                    </p>
                  </div>
                  <Pill tone={item.status === "new" ? "brass" : "neutral"}>
                    {CONSULTATION_STATUS_LABEL[item.status] ?? item.status}
                  </Pill>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink">ბოლო შეტყობინებები</h2>
            <Link href="/admin/inbox?tab=messages" className="text-[12px] text-brass-deep hover:underline">
              ყველა →
            </Link>
          </div>
          {messages.loading ? (
            <p className="text-[12px] text-muted">იტვირთება…</p>
          ) : messages.error ? (
            <p className="text-[12px] text-red-700">{messages.error}</p>
          ) : (messages.data?.items.length ?? 0) === 0 ? (
            <p className="text-[12px] text-muted">ჯერ არავითარი შეტყობინება.</p>
          ) : (
            <ul className="divide-y divide-line">
              {messages.data?.items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-ink">{item.name}</p>
                    <p className="truncate text-[11px] text-muted">
                      {item.email} · {formatDateTime(item.createdAt)}
                    </p>
                  </div>
                  <Pill tone={item.status === "new" ? "brass" : "neutral"}>
                    {CONTACT_STATUS_LABEL[item.status] ?? item.status}
                  </Pill>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card className="mt-4 p-4">
        <h2 className="mb-3 text-sm font-semibold text-ink">სწრაფი ბმულები</h2>
        <div className="flex flex-wrap gap-2">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md border border-line bg-white px-3 py-1.5 text-[12px] text-ink hover:border-line-strong hover:bg-paper"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </Card>

      <p className="mt-6 text-[11px] text-muted">
        შენიშვნა: ცვლილებები ინახება ბაზაში. საჯარო საიტზე მათი გამოჩენა ინტეგრაციის ეტაპზე ჩაირთვება.
      </p>
    </div>
  );
}

function StatCard({
  label,
  value,
  href,
  highlight = false,
}: {
  label: string;
  value: number;
  href?: string;
  highlight?: boolean;
}) {
  const body = (
    <div
      className={
        "rounded-lg border bg-surface p-4 transition-colors " +
        (highlight ? "border-brass/50 bg-brass/5" : "border-line")
      }
    >
      <p className="text-[11px] uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-ink">{value}</p>
    </div>
  );
  return href ? (
    <Link href={href} className="block hover:opacity-90">
      {body}
    </Link>
  ) : (
    body
  );
}
