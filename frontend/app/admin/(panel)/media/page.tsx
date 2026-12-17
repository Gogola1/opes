"use client";

import { useRef, useState } from "react";
import { TranslationPanel, type CmsField } from "@/components/cms/LocaleEditor";
import { useToast } from "@/components/cms/Toast";
import {
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  ErrorBlock,
  LoadingBlock,
  Modal,
  PageHeader,
  Pagination,
  cn,
} from "@/components/cms/ui";
import { cms, errorMessage, useCms } from "@/lib/cms/client";
import {
  formFromTranslations,
  formatBytes,
  formatDateTime,
  mediaSrc,
  translationsFromForm,
  type FormValues,
  type MediaView,
  type PageResponse,
} from "@/lib/cms/types";

const MEDIA_FIELDS: CmsField[] = [
  { name: "altText", label: "ალტ. ტექსტი (alt)", maxLength: 255 },
  { name: "caption", label: "წარწერა", type: "textarea", rows: 2, maxLength: 500 },
];

export default function MediaPage() {
  const [page, setPage] = useState(0);
  const { data, loading, error, reload } = useCms<PageResponse<MediaView>>(`admin/media?page=${page}&size=24`);
  const toast = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [selected, setSelected] = useState<MediaView | null>(null);
  const [form, setForm] = useState<FormValues | null>(null);
  const [saving, setSaving] = useState(false);
  const [target, setTarget] = useState<MediaView | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function upload(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      await cms<MediaView>("admin/media", { method: "POST", body });
      toast.success("ფაილი აიტვირთა");
      reload();
    } catch (cause) {
      toast.error(errorMessage(cause));
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function openItem(item: MediaView) {
    setSelected(item);
    setForm(formFromTranslations(item.translations, MEDIA_FIELDS.map((field) => field.name)));
  }

  async function saveTranslations() {
    if (!selected || !form) return;
    setSaving(true);
    try {
      await cms<MediaView>(`admin/media/${selected.id}`, {
        method: "PUT",
        body: { translations: translationsFromForm(form) },
      });
      toast.success("შენახულია");
      setSelected(null);
      reload();
    } catch (cause) {
      toast.error(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!target) return;
    setDeleting(true);
    try {
      await cms(`admin/media/${target.id}`, { method: "DELETE" });
      toast.success("ფაილი წაიშალა");
      setTarget(null);
      reload();
    } catch (cause) {
      toast.error(errorMessage(cause));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="მედია"
        description="სურათების ბიბლიოთეკა. ატვირთვა: JPG, PNG, WebP, AVIF — მაქსიმუმ 15 მბ."
        actions={
          <>
            <Button variant="brass" loading={uploading} onClick={() => fileRef.current?.click()}>
              + სურათის ატვირთვა
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="hidden"
              onChange={(event) => upload(event.target.files?.[0])}
            />
          </>
        }
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} onRetry={reload} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="ბიბლიოთეკა ცარიელია"
          description="ატვირთეთ პირველი სურათი — ისინი გამოჩნდება გვერდების, სერვისებისა და ბლოგის რედაქტორებში."
        />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {data.items.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <button type="button" className="block w-full" onClick={() => openItem(item)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mediaSrc(item.url)}
                    alt={item.translations.ka?.altText ?? ""}
                    className="h-36 w-full bg-paper-deep object-cover"
                  />
                </button>
                <div className="space-y-1 px-3 py-2">
                  <p className="truncate text-[12px] font-medium text-ink" title={item.fileName}>
                    {item.fileName}
                  </p>
                  <p className="text-[11px] text-muted">
                    {item.width && item.height ? `${item.width}×${item.height} · ` : ""}
                    {formatBytes(item.sizeBytes)}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      className="text-[11px] text-brass-deep hover:underline"
                      onClick={() => openItem(item)}
                    >
                      რედაქტირება
                    </button>
                    <button
                      type="button"
                      className="text-[11px] text-red-700 hover:underline"
                      onClick={() => setTarget(item)}
                    >
                      წაშლა
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-4">
            <Pagination page={page} totalPages={data.totalPages} totalElements={data.totalElements} onChange={setPage} />
          </div>
        </>
      )}

      <Modal
        open={selected !== null && form !== null}
        title="სურათის დეტალები"
        onClose={() => setSelected(null)}
        wide
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)} disabled={saving}>
              გაუქმება
            </Button>
            <Button onClick={saveTranslations} loading={saving}>
              შენახვა
            </Button>
          </>
        }
      >
        {selected && form ? (
          <div className="space-y-4">
            <div className={cn("flex flex-wrap items-start gap-4")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mediaSrc(selected.url)}
                alt=""
                className="max-h-48 rounded-md border border-line object-contain"
              />
              <div className="text-[12px] text-muted">
                <p className="font-medium text-ink">{selected.fileName}</p>
                <p>{selected.mimeType}</p>
                <p>
                  {selected.width && selected.height ? `${selected.width}×${selected.height} · ` : ""}
                  {formatBytes(selected.sizeBytes)}
                </p>
                <p>ატვირთვა: {formatDateTime(selected.createdAt)}</p>
                <button
                  type="button"
                  className="mt-2 text-brass-deep hover:underline"
                  onClick={async () => {
                    await navigator.clipboard.writeText(mediaSrc(selected.url));
                    toast.success("ბმული დაკოპირებულია");
                  }}
                >
                  ბმულის კოპირება
                </button>
              </div>
            </div>
            <TranslationPanel
              fields={MEDIA_FIELDS}
              form={form}
              onChange={(locale, name, value) =>
                setForm((current) =>
                  current ? { ...current, [locale]: { ...current[locale], [name]: value } } : current,
                )
              }
            />
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={target !== null}
        title="ფაილის წაშლა"
        description="ფაილი წაიშლება ბიბლიოთეკიდან. თუ ის გამოიყენება კონტენტში, სურათი აღარ გამოჩნდება."
        onConfirm={remove}
        onCancel={() => setTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
