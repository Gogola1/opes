"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { TranslationPanel } from "@/components/cms/LocaleEditor";
import { ImagePicker } from "@/components/cms/ImagePicker";
import { NEWS_FIELDS, blankNewsForm, newsFormFromView } from "@/components/cms/news/model";
import { useToast } from "@/components/cms/Toast";
import {
  Button,
  Card,
  ConfirmDialog,
  ErrorBlock,
  Field,
  Input,
  LoadingBlock,
  PageHeader,
  Select,
} from "@/components/cms/ui";
import { cms, errorMessage, useCms } from "@/lib/cms/client";
import {
  CMS_LOCALES,
  STATUS_LABEL,
  formatDateTime,
  translationsFromForm,
  type CmsLocale,
  type ContentStatus,
  type FormValues,
  type NewsTypeView,
  type NewsView,
} from "@/lib/cms/types";

export function NewsEditor({ itemId }: { itemId: number | null }) {
  const isNew = itemId === null;
  const router = useRouter();
  const toast = useToast();
  const { data, loading, error, reload } = useCms<NewsView>(isNew ? null : `admin/news/${itemId}`);
  const types = useCms<NewsTypeView[]>("admin/news-types");

  const [newsTypeId, setNewsTypeId] = useState<number | null>(null);
  const [imageId, setImageId] = useState<number | null>(null);
  const [publishedOn, setPublishedOn] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoDuration, setVideoDuration] = useState("");
  const [status, setStatus] = useState<ContentStatus>("draft");
  const [featured, setFeatured] = useState(false);
  const [form, setForm] = useState<FormValues>(blankNewsForm());
  const [snapshot, setSnapshot] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!data) return;
    setNewsTypeId(data.newsTypeId ?? null);
    setImageId(data.imageId ?? null);
    setPublishedOn(data.publishedOn ?? "");
    setVideoUrl(data.videoUrl ?? "");
    setVideoDuration(data.videoDuration ?? "");
    setStatus(data.status);
    setFeatured(data.featured);
    setForm(newsFormFromView(data));
    setSnapshot("");
  }, [data]);

  useEffect(() => {
    if (isNew && newsTypeId === null && types.data && types.data.length > 0) {
      const first = types.data[0];
      setNewsTypeId(first.id);
    }
  }, [isNew, newsTypeId, types.data]);

  const payload = useMemo(
    () => ({
      newsTypeId,
      imageId,
      publishedOn: publishedOn || null,
      videoUrl: videoUrl.trim() || null,
      videoDuration: videoDuration.trim() || null,
      status,
      featured,
      translations: translationsFromForm(form),
    }),
    [newsTypeId, imageId, publishedOn, videoUrl, videoDuration, status, featured, form],
  );

  const serialized = JSON.stringify(payload);
  const dirty = isNew || (snapshot !== "" && serialized !== snapshot);

  useEffect(() => {
    if (!isNew && snapshot === "" && data) {
      setSnapshot(serialized);
    }
  }, [isNew, snapshot, data, serialized]);

  const title = form.ka.title || form.en.title || (isNew ? "ახალი სიახლე" : "სიახლე");

  function validate(): string | null {
    if (!newsTypeId) return "აირჩიეთ სიახლის ტიპი";
    for (const locale of CMS_LOCALES) {
      if (!form[locale].title?.trim()) return `სათაური სავალდებულოა: ${locale}`;
      if (!form[locale].slug?.trim()) return `URL სეგმენტი სავალდებულოა: ${locale}`;
    }
    return null;
  }

  async function save() {
    const problem = validate();
    if (problem) {
      toast.error(problem);
      return;
    }
    setSaving(true);
    try {
      if (isNew) {
        const created = await cms<NewsView>("admin/news", { method: "POST", body: payload });
        toast.success("სიახლე შეიქმნა");
        router.replace(`/admin/news/${created.id}`);
      } else {
        await cms<NewsView>(`admin/news/${itemId}`, { method: "PUT", body: payload });
        setSnapshot(serialized);
        toast.success("შენახულია");
        reload();
      }
    } catch (cause) {
      toast.error(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (isNew) return;
    setDeleting(true);
    try {
      await cms(`admin/news/${itemId}`, { method: "DELETE" });
      toast.success("სიახლე წაიშალა");
      router.push("/admin/news");
    } catch (cause) {
      toast.error(errorMessage(cause));
      setDeleting(false);
      setConfirmDelete(false);
    }
  }

  if (!isNew && loading) {
    return <LoadingBlock label="სიახლე იტვირთება…" />;
  }

  if (!isNew && error) {
    return (
      <div>
        <PageHeader
          title="სიახლე"
          actions={
            <Link href="/admin/news" className="text-[13px] text-brass-deep hover:underline">
              ← სიახლეები
            </Link>
          }
        />
        <ErrorBlock message={error} onRetry={reload} />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <Link href="/admin/news" className="text-[12px] text-brass-deep hover:underline">
          ← სიახლეები
        </Link>
      </div>
      <PageHeader
        title={title}
        description={isNew ? "ახალი სიახლის შექმნა" : `განახლდა ${formatDateTime(data?.updatedAt)}`}
        actions={
          <>
            {!isNew ? (
              <Button variant="danger" onClick={() => setConfirmDelete(true)} disabled={saving}>
                წაშლა
              </Button>
            ) : null}
            <Button onClick={save} loading={saving} disabled={!dirty}>
              {isNew ? "შექმნა" : "შენახვა"}
            </Button>
          </>
        }
      />

      <div className="space-y-4">
        <Card className="p-4">
          <h2 className="mb-3 text-sm font-semibold text-ink">პარამეტრები</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Field label="ტიპი" required>
              <Select
                value={newsTypeId ?? ""}
                onChange={(event) => setNewsTypeId(event.target.value ? Number(event.target.value) : null)}
              >
                <option value="">— აირჩიეთ —</option>
                {(types.data ?? []).map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.translations.ka?.name ?? type.translations.en?.name ?? type.code}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="თარიღი">
              <Input type="date" value={publishedOn} onChange={(event) => setPublishedOn(event.target.value)} />
            </Field>
            <Field label="სტატუსი">
              <Select value={status} onChange={(event) => setStatus(event.target.value as ContentStatus)}>
                {(Object.keys(STATUS_LABEL) as ContentStatus[]).map((value) => (
                  <option key={value} value={value}>
                    {STATUS_LABEL[value]}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="ვიდეოს ბმული" hint="YouTube/Vimeo — არასავალდებულო">
              <Input value={videoUrl} onChange={(event) => setVideoUrl(event.target.value)} placeholder="https://" />
            </Field>
            <Field label="ვიდეოს ხანგრძლივობა" hint="მაგ. 12:30">
              <Input value={videoDuration} onChange={(event) => setVideoDuration(event.target.value)} />
            </Field>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-[13px] text-ink">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(event) => setFeatured(event.target.checked)}
                  className="size-4 accent-[var(--brass-deep)]"
                />
                გამორჩეული
              </label>
            </div>
            <div className="md:col-span-3">
              <ImagePicker label="სურათი" value={imageId} onChange={setImageId} />
            </div>
          </div>
          <p className="mt-2 text-[11px] text-muted">
            ტიპები იმართება{" "}
            <Link href="/admin/news/types" className="text-brass-deep hover:underline">
              აქ
            </Link>
            .
          </p>
        </Card>

        <Card className="p-4">
          <h2 className="mb-3 text-sm font-semibold text-ink">ტექსტები</h2>
          <TranslationPanel
            fields={NEWS_FIELDS}
            form={form}
            onChange={(locale: CmsLocale, name: string, value: string) =>
              setForm((current) => ({ ...current, [locale]: { ...current[locale], [name]: value } }))
            }
          />
        </Card>

        <div className="sticky bottom-4 flex justify-end">
          <Button onClick={save} loading={saving} disabled={!dirty}>
            {isNew ? "სიახლის შექმნა" : "ცვლილებების შენახვა"}
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="სიახლის წაშლა"
        description="სიახლე წაიშლება სამუდამოდ."
        onConfirm={remove}
        onCancel={() => setConfirmDelete(false)}
        loading={deleting}
      />
    </div>
  );
}
