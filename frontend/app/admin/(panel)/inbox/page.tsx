"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useToast } from "@/components/cms/Toast";
import {
  Button,
  Card,
  EmptyState,
  ErrorBlock,
  Field,
  LoadingBlock,
  PageHeader,
  Pagination,
  Pill,
  Select,
  Tabs,
  Textarea,
} from "@/components/cms/ui";
import { cms, errorMessage, useCms } from "@/lib/cms/client";
import {
  CONSULTATION_STATUS_LABEL,
  CONTACT_STATUS_LABEL,
  formatDate,
  formatDateTime,
  type ConsultationStatus,
  type ConsultationView,
  type ContactStatus,
  type ContactView,
  type PageResponse,
} from "@/lib/cms/types";

const CONSULTATION_STATUSES: ConsultationStatus[] = ["new", "confirmed", "declined", "completed", "spam"];
const CONTACT_STATUSES: ContactStatus[] = ["new", "read", "replied", "archived"];

const PAGE_SIZE = 20;

type InboxItem = ConsultationView | ContactView;

function statusLabel(tab: string, status: string): string {
  if (tab === "consultations") {
    return CONSULTATION_STATUS_LABEL[status as ConsultationStatus] ?? status;
  }
  return CONTACT_STATUS_LABEL[status as ContactStatus] ?? status;
}

function statusTone(status: string): "neutral" | "brass" | "danger" | "info" {
  if (status === "new" || status === "spam") return "danger";
  if (status === "confirmed" || status === "replied" || status === "completed") return "brass";
  return "neutral";
}

function InboxContent() {
  const toast = useToast();
  const searchParams = useSearchParams();
  const [tab, setTab] = useState<"consultations" | "messages">(
    searchParams.get("tab") === "messages" ? "messages" : "consultations",
  );
  const [status, setStatus] = useState(searchParams.get("status") ?? "all");
  const [page, setPage] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [nextStatus, setNextStatus] = useState("new");
  const [saving, setSaving] = useState(false);

  const query = useMemo(() => {
    const params = new URLSearchParams({ page: String(page), size: String(PAGE_SIZE) });
    if (status !== "all") params.set("status", status);
    return params.toString();
  }, [page, status]);

  const path = `admin/inbox/${tab}?${query}` as const;
  const { data, loading, error, reload } = useCms<PageResponse<InboxItem>>(path);

  const statuses = tab === "consultations" ? CONSULTATION_STATUSES : CONTACT_STATUSES;
  const selected: InboxItem | null =
    data?.items.find((item) => item.id === selectedId) ?? data?.items[0] ?? null;

  useEffect(() => {
    if (selected) {
      setNextStatus(selected.status);
      setNote(selected.internalNote ?? "");
    } else {
      setNextStatus("new");
      setNote("");
    }
  }, [selected]);

  function switchTab(next: "consultations" | "messages") {
    setTab(next);
    setStatus("all");
    setPage(0);
    setSelectedId(null);
  }

  async function save() {
    if (!selected) return;
    setSaving(true);
    try {
      await cms(`admin/inbox/${tab}/${selected.id}`, {
        method: "PATCH",
        body: { status: nextStatus, internalNote: note.trim() || null },
      });
      toast.success("შენახულია");
      reload();
    } catch (cause) {
      toast.error(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  const isNew = selected !== null && selected.status === "new" && nextStatus === selected.status;

  return (
    <>
      <PageHeader
        title="შემოსული"
        description="კონსულტაციის მოთხოვნები და საკონტაქტო შეტყობინებები. საიტის ფორმები აქ ავტომატურად გამოჩნდება ინტეგრაციის შემდეგ."
      />

      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <Tabs
          tabs={[
            { id: "consultations", label: "კონსულტაციები" },
            { id: "messages", label: "შეტყობინებები" },
          ]}
          active={tab}
          onChange={(id) => switchTab(id as "consultations" | "messages")}
        />
        <div className="w-48">
          <Field label="სტატუსი">
            <Select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(0);
                setSelectedId(null);
              }}
            >
              <option value="all">ყველა</option>
              {statuses.map((item) => (
                <option key={item} value={item}>
                  {statusLabel(tab, item)}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </div>

      {loading ? <LoadingBlock /> : null}
      {error ? <ErrorBlock message={error} onRetry={reload} /> : null}

      {data && data.items.length === 0 ? (
        <EmptyState
          title="ცარიელია"
          description={
            tab === "consultations"
              ? "კონსულტაციის მოთხოვნები ჯერ არ არის."
              : "საკონტაქტო შეტყობინებები ჯერ არ არის."
          }
        />
      ) : null}

      {data && data.items.length > 0 ? (
        <div className="grid gap-4 lg:grid-cols-[minmax(280px,380px)_1fr]">
          <Card className="max-h-[70vh] divide-y divide-line overflow-y-auto">
            {data.items.map((item) => {
              const title = "fullName" in item ? item.fullName : item.name;
              const active = selected?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={
                    "block w-full px-4 py-3 text-left transition-colors " +
                    (active ? "bg-brass/10" : "hover:bg-paper/70")
                  }
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-[13px] font-medium text-ink">{title}</span>
                    <Pill tone={statusTone(item.status)}>{statusLabel(tab, item.status)}</Pill>
                  </span>
                  <span className="mt-0.5 block truncate text-[12px] text-muted">{item.email}</span>
                  <span className="mt-0.5 block text-[11px] text-muted">{formatDate(item.createdAt)}</span>
                </button>
              );
            })}
          </Card>

          <div className="space-y-3">
            {selected ? (
              <Card className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-ink">
                      {"fullName" in selected ? selected.fullName : selected.name}
                    </h2>
                    <p className="mt-0.5 text-[12px] text-muted">
                      {formatDateTime(selected.createdAt)}
                      {selected.localeCode ? ` · ${selected.localeCode.toUpperCase()}` : ""}
                    </p>
                  </div>
                  <Pill tone={statusTone(selected.status)}>{statusLabel(tab, selected.status)}</Pill>
                </div>

                <dl className="mt-4 grid gap-x-6 gap-y-2 text-[13px] sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] uppercase tracking-wide text-muted">ელფოსტა</dt>
                    <dd>
                      <a href={`mailto:${selected.email}`} className="text-brass-deep hover:underline">
                        {selected.email}
                      </a>
                    </dd>
                  </div>
                  {"phone" in selected && selected.phone ? (
                    <div>
                      <dt className="text-[11px] uppercase tracking-wide text-muted">ტელეფონი</dt>
                      <dd className="text-graphite">{selected.phone}</dd>
                    </div>
                  ) : null}
                  {selected.company ? (
                    <div>
                      <dt className="text-[11px] uppercase tracking-wide text-muted">კომპანია</dt>
                      <dd className="text-graphite">{selected.company}</dd>
                    </div>
                  ) : null}
                  {"serviceCode" in selected && selected.serviceCode ? (
                    <div>
                      <dt className="text-[11px] uppercase tracking-wide text-muted">სერვისი</dt>
                      <dd className="text-graphite">{selected.serviceCode}</dd>
                    </div>
                  ) : null}
                  {"preferredDate" in selected && selected.preferredDate ? (
                    <div>
                      <dt className="text-[11px] uppercase tracking-wide text-muted">სასურველი დრო</dt>
                      <dd className="text-graphite">
                        {selected.preferredDate}
                        {selected.preferredTime ? ` · ${selected.preferredTime}` : ""}
                      </dd>
                    </div>
                  ) : null}
                  {"sourcePage" in selected && selected.sourcePage ? (
                    <div>
                      <dt className="text-[11px] uppercase tracking-wide text-muted">გვერდი</dt>
                      <dd className="truncate font-mono text-[12px] text-graphite">{selected.sourcePage}</dd>
                    </div>
                  ) : null}
                </dl>

                {selected.message ? (
                  <div className="mt-4 rounded-md border border-line bg-paper/60 px-4 py-3 text-[13px] leading-relaxed text-graphite whitespace-pre-line">
                    {selected.message}
                  </div>
                ) : null}

                <div className="mt-5 grid gap-4 border-t border-line pt-4 sm:grid-cols-[200px_1fr]">
                  <Field label="სტატუსი">
                    <Select value={nextStatus} onChange={(event) => setNextStatus(event.target.value)}>
                      {statuses.map((item) => (
                        <option key={item} value={item}>
                          {statusLabel(tab, item)}
                        </option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="შიდა შენიშვნა" hint="საიტზე არ ჩანს">
                    <Textarea
                      rows={3}
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      placeholder="მაგ. დაუკავშირდა ნინო, 25 ნოემბერი…"
                    />
                  </Field>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="text-[11px] text-muted">
                    {isNew ? "ახალი მოთხოვნა — შეცვალეთ სტატუსი დამუშავებისას" : " "}
                  </p>
                  <Button onClick={save} loading={saving}>
                    შენახვა
                  </Button>
                </div>
              </Card>
            ) : null}

            <Pagination
              page={data.page}
              totalPages={data.totalPages}
              totalElements={data.totalElements}
              onChange={(next) => {
                setPage(next);
                setSelectedId(null);
              }}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

export default function InboxPage() {
  return (
    <Suspense fallback={<LoadingBlock />}>
      <InboxContent />
    </Suspense>
  );
}
