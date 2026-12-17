"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { TranslationPanel } from "@/components/cms/LocaleEditor";
import { ImagePicker } from "@/components/cms/ImagePicker";
import { BLOG_FIELDS, blankBlogForm, blogFormFromView } from "@/components/cms/blog/model";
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
  type BlogView,
  type CategoryView,
  type CmsLocale,
  type ContentStatus,
  type FormValues,
} from "@/lib/cms/types";

function toLocalInput(value: string | null | undefined): string {
  if (!value) return "";
  return value.slice(0, 16);
}

export function BlogEditor({ postId }: { postId: number | null }) {
  const isNew = postId === null;
  const router = useRouter();
  const toast = useToast();
  const { data, loading, error, reload } = useCms<BlogView>(isNew ? null : `admin/blog/${postId}`);
  const categories = useCms<CategoryView[]>("admin/categories");

  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [authorId, setAuthorId] = useState<string>("");
  const [imageId, setImageId] = useState<number | null>(null);
  const [status, setStatus] = useState<ContentStatus>("draft");
  const [featured, setFeatured] = useState(false);
  const [publishedAt, setPublishedAt] = useState("");
  const [form, setForm] = useState<FormValues>(blankBlogForm());
  const [snapshot, setSnapshot] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!data) return;
    setCategoryId(data.categoryId ?? null);
    setAuthorId(data.authorId ? String(data.authorId) : "");
    setImageId(data.imageId ?? null);
    setStatus(data.status);
    setFeatured(data.featured);
    setPublishedAt(toLocalInput(data.publishedAt));
    setForm(blogFormFromView(data));
    setSnapshot("");
  }, [data]);

  const payload = useMemo(
    () => ({
      categoryId,
      authorId: authorId.trim() ? Number(authorId) : null,
      imageId,
      status,
      featured,
      publishedAt: publishedAt || null,
      translations: translationsFromForm(form),
    }),
    [categoryId, authorId, imageId, status, featured, publishedAt, form],
  );

  const serialized = JSON.stringify(payload);
  const dirty = isNew || (snapshot !== "" && serialized !== snapshot);

  useEffect(() => {
    if (!isNew && snapshot === "" && data) {
      setSnapshot(serialized);
    }
  }, [isNew, snapshot, data, serialized]);

  const title = form.ka.title || form.en.title || (isNew ? "ახალი სტატია" : "სტატია");

  function validate(): string | null {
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
        const created = await cms<BlogView>("admin/blog", { method: "POST", body: payload });
        toast.success("სტატია შეიქმნა");
        router.replace(`/admin/blog/${created.id}`);
      } else {
        await cms<BlogView>(`admin/blog/${postId}`, { method: "PUT", body: payload });
        setSnapshot(serialized);
        toast.success("სტატია შენახულია");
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
      await cms(`admin/blog/${postId}`, { method: "DELETE" });
      toast.success("სტატია წაიშალა");
      router.push("/admin/blog");
    } catch (cause) {
      toast.error(errorMessage(cause));
      setDeleting(false);
      setConfirmDelete(false);
    }
  }

  if (!isNew && loading) {
    return <LoadingBlock label="სტატია იტვირთება…" />;
  }

  if (!isNew && error) {
    return (
      <div>
        <PageHeader
          title="ბლოგის სტატია"
          actions={
            <Link href="/admin/blog" className="text-[13px] text-brass-deep hover:underline">
              ← ბლოგი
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
        <Link href="/admin/blog" className="text-[12px] text-brass-deep hover:underline">
          ← ბლოგი
        </Link>
      </div>
      <PageHeader
        title={title}
        description={isNew ? "ახალი სტატიის შექმნა" : `განახლდა ${formatDateTime(data?.updatedAt)}`}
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
            <Field label="კატეგორია">
              <Select
                value={categoryId ?? ""}
                onChange={(event) => setCategoryId(event.target.value ? Number(event.target.value) : null)}
              >
                <option value="">— არჩეული არ არის —</option>
                {(categories.data ?? []).map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.translations.ka?.name ?? category.translations.en?.name ?? category.code}
                  </option>
                ))}
              </Select>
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
            <Field label="გამოქვეყნების დრო" hint="თარიღი და დრო">
              <Input
                type="datetime-local"
                value={publishedAt}
                onChange={(event) => setPublishedAt(event.target.value)}
              />
            </Field>
            <Field label="ავტორი (ID)" hint="მომხმარებლის ID — არასავალდებულო">
              <Input
                type="number"
                value={authorId}
                onChange={(event) => setAuthorId(event.target.value)}
                placeholder="—"
              />
            </Field>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-[13px] text-ink">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(event) => setFeatured(event.target.checked)}
                  className="size-4 accent-[var(--brass-deep)]"
                />
                გამორჩეული სტატია
              </label>
            </div>
            <div className="md:col-span-3 grid gap-4 md:grid-cols-2">
              <ImagePicker label="მთავარი სურათი" value={imageId} onChange={setImageId} />
              <div className="flex items-end">
                <Link href="/admin/blog/categories" className="text-[12px] text-brass-deep hover:underline">
                  კატეგორიების მართვა →
                </Link>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <h2 className="mb-3 text-sm font-semibold text-ink">სტატიის ტექსტები</h2>
          <TranslationPanel
            fields={BLOG_FIELDS}
            form={form}
            onChange={(locale: CmsLocale, name: string, value: string) =>
              setForm((current) => ({ ...current, [locale]: { ...current[locale], [name]: value } }))
            }
          />
        </Card>

        <div className="sticky bottom-4 flex justify-end">
          <Button onClick={save} loading={saving} disabled={!dirty}>
            {isNew ? "სტატიის შექმნა" : "ცვლილებების შენახვა"}
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="სტატიის წაშლა"
        description="სტატია წაიშლება სამუდამოდ."
        onConfirm={remove}
        onCancel={() => setConfirmDelete(false)}
        loading={deleting}
      />
    </div>
  );
}
