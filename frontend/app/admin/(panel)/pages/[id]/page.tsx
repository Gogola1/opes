"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, Card, Field, Input, PageHeader, Textarea } from "@/components/cms/ui";
import { cms, errorMessage, useCms } from "@/lib/cms/client";

type Locale = "ka" | "en" | "ru";
type Translation = { title?: string | null; lead?: string | null; [key: string]: unknown };
type PageView = { id: number; code: string; status: string; sortOrder: number; publishedAt: string | null; ogImageId: number | null; translations: Record<string, Translation>; sections: unknown[] };
const labels: Record<Locale, string> = { ka: "ქართული", en: "English", ru: "Русский" };

export default function PageEditor() {
  const { id } = useParams<{ id: string }>();
  const { data, loading, error, reload } = useCms<PageView>(id ? `admin/pages/${id}` : null);
  const [locale, setLocale] = useState<Locale>("ka");
  const [title, setTitle] = useState("");
  const [lead, setLead] = useState("");
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => { const translation = data?.translations?.[locale] ?? {}; setTitle(translation.title ?? ""); setLead(translation.lead ?? ""); }, [data, locale]);

  async function save(status?: "draft" | "published") {
    if (!data) return;
    setSaving(true); setMessage(null);
    try {
      const translations = { ...data.translations, [locale]: { ...data.translations?.[locale], title, lead } };
      await cms(`admin/pages/${data.id}`, { method: "PUT", body: { status: status ?? data.status, sortOrder: data.sortOrder, publishedAt: data.publishedAt, ogImageId: data.ogImageId, translations, sections: data.sections } });
      setMessage(status === "published" ? "გვერდი გამოქვეყნდა" : "ცვლილება შენახულია"); reload();
    } catch (cause) { setMessage(errorMessage(cause)); } finally { setSaving(false); }
  }

  const pageName = data?.code === "about" ? "ჩვენ შესახებ" : "მთავარი";
  return <div>
    <div className="mb-4"><Link href="/admin/pages" className="text-sm text-brass-deep hover:underline">← გვერდები</Link></div>
    <PageHeader title={pageName} description="შეცვალე მხოლოდ გვერდის ძირითადი ტექსტები. ტექნიკური ველები დამალულია." actions={<Button variant="secondary" onClick={() => setPreview(true)}>Preview</Button>} />
    {loading ? <p className="text-sm text-muted">იტვირთება...</p> : null}
    {error ? <p className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</p> : null}
    {data ? <Card className="max-w-4xl p-5 md:p-7"><div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4"><div><h2 className="font-display text-xl text-ink">გვერდის ტექსტები</h2><p className="mt-1 text-sm text-muted">აირჩიე ენა და შეცვალე მხოლოდ საჭირო ინფორმაცია.</p></div><div className="flex rounded-md border border-line bg-paper-deep p-1">{(Object.keys(labels) as Locale[]).map((item) => <button key={item} type="button" onClick={() => setLocale(item)} className={`rounded px-3 py-1.5 text-xs ${locale === item ? "bg-burgundy text-paper" : "text-muted hover:text-ink"}`}>{labels[item]}</button>)}</div></div><div className="space-y-5"><Field label="მთავარი სათაური" required><Input value={title} onChange={(event) => setTitle(event.target.value)} /></Field><Field label="მოკლე აღწერა"><Textarea rows={5} value={lead} onChange={(event) => setLead(event.target.value)} /></Field></div><div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5"><span className="text-xs text-muted">{message ?? `სტატუსი: ${data.status === "published" ? "გამოქვეყნებული" : "დრაფტი"}`}</span><div className="flex gap-2"><Button variant="secondary" onClick={() => setPreview(true)}>Preview</Button><Button variant="secondary" disabled={saving} onClick={() => save("draft")}>დრაფტად შენახვა</Button><Button variant="brass" disabled={saving} onClick={() => save("published")}>გამოქვეყნება</Button></div></div></Card> : null}
    {preview ? <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-5" role="dialog" aria-modal="true"><div className="w-full max-w-3xl rounded-lg bg-paper p-6 shadow-2xl md:p-10"><div className="flex items-start justify-between gap-4"><p className="eyebrow text-brass-deep">Preview · {pageName}</p><button type="button" onClick={() => setPreview(false)} className="text-sm text-muted hover:text-ink">დახურვა ✕</button></div><h2 className="mt-8 max-w-2xl font-display text-3xl leading-tight text-ink md:text-5xl">{title}</h2><p className="mt-5 max-w-xl text-base leading-8 text-muted">{lead}</p></div></div> : null}
  </div>;
}
