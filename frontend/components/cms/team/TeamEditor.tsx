"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { TranslationPanel } from "@/components/cms/LocaleEditor";
import { ImagePicker } from "@/components/cms/ImagePicker";
import {
  EXPERTISE_FIELDS,
  TEAM_FIELDS,
  blankTeamForm,
  expertiseFromView,
  newExpertise,
  teamFormFromView,
  type EditorExpertise,
} from "@/components/cms/team/model";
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
  type TeamView,
} from "@/lib/cms/types";

export function TeamEditor({ memberId }: { memberId: number | null }) {
  const isNew = memberId === null;
  const router = useRouter();
  const toast = useToast();
  const { data, loading, error, reload } = useCms<TeamView>(isNew ? null : `admin/team/${memberId}`);

  const [photoId, setPhotoId] = useState<number | null>(null);
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [status, setStatus] = useState<ContentStatus>("draft");
  const [sortOrder, setSortOrder] = useState(0);
  const [form, setForm] = useState<FormValues>(blankTeamForm());
  const [expertise, setExpertise] = useState<EditorExpertise[]>([]);
  const [snapshot, setSnapshot] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!data) return;
    setPhotoId(data.photoId ?? null);
    setLinkedinUrl(data.linkedinUrl ?? "");
    setStatus(data.status);
    setSortOrder(data.sortOrder);
    setForm(teamFormFromView(data));
    setExpertise(expertiseFromView(data));
    setSnapshot("");
  }, [data]);

  const payload = useMemo(
    () => ({
      photoId,
      linkedinUrl: linkedinUrl.trim() || null,
      status,
      sortOrder,
      translations: translationsFromForm(form),
      expertise: expertise.map((row, index) => ({
        id: row.id,
        sortOrder: index,
        translations: translationsFromForm(row.fields),
      })),
    }),
    [photoId, linkedinUrl, status, sortOrder, form, expertise],
  );

  const serialized = JSON.stringify(payload);
  const dirty = isNew || (snapshot !== "" && serialized !== snapshot);

  useEffect(() => {
    if (!isNew && snapshot === "" && data) {
      setSnapshot(serialized);
    }
  }, [isNew, snapshot, data, serialized]);

  const title = form.ka.name || form.en.name || (isNew ? "ახალი გუნდის წევრი" : "გუნდის წევრი");

  function updateField(locale: CmsLocale, name: string, value: string) {
    setForm((current) => ({ ...current, [locale]: { ...current[locale], [name]: value } }));
  }

  function updateExpertise(key: string, fields: FormValues) {
    setExpertise((current) => current.map((row) => (row.key === key ? { ...row, fields } : row)));
  }

  function moveExpertise(key: string, delta: number) {
    setExpertise((current) => {
      const position = current.findIndex((row) => row.key === key);
      const target = position + delta;
      if (position < 0 || target < 0 || target >= current.length) return current;
      const next = [...current];
      const [moved] = next.splice(position, 1);
      next.splice(target, 0, moved);
      return next;
    });
  }

  function validate(): string | null {
    for (const locale of CMS_LOCALES) {
      if (!form[locale].name?.trim()) return `სახელი სავალდებულოა: ${locale}`;
    }
    for (const locale of CMS_LOCALES) {
      for (const row of expertise) {
        if (!row.fields[locale].text?.trim()) return `ექსპერტიზის ტექსტი სავალდებულოა: ${locale}`;
      }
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
        const created = await cms<TeamView>("admin/team", { method: "POST", body: payload });
        toast.success("გუნდის წევრი შეიქმნა");
        router.replace(`/admin/team/${created.id}`);
      } else {
        await cms<TeamView>(`admin/team/${memberId}`, { method: "PUT", body: payload });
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
      await cms(`admin/team/${memberId}`, { method: "DELETE" });
      toast.success("წევრი წაიშალა");
      router.push("/admin/team");
    } catch (cause) {
      toast.error(errorMessage(cause));
      setDeleting(false);
      setConfirmDelete(false);
    }
  }

  if (!isNew && loading) {
    return <LoadingBlock label="იტვირთება…" />;
  }

  if (!isNew && error) {
    return (
      <div>
        <PageHeader
          title="გუნდის წევრი"
          actions={
            <Link href="/admin/team" className="text-[13px] text-brass-deep hover:underline">
              ← გუნდი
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
        <Link href="/admin/team" className="text-[12px] text-brass-deep hover:underline">
          ← გუნდი
        </Link>
      </div>
      <PageHeader
        title={title}
        description={isNew ? "ახალი წევრის დამატება" : `განახლდა ${formatDateTime(data?.updatedAt)}`}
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
            <Field label="სტატუსი">
              <Select value={status} onChange={(event) => setStatus(event.target.value as ContentStatus)}>
                {(Object.keys(STATUS_LABEL) as ContentStatus[]).map((value) => (
                  <option key={value} value={value}>
                    {STATUS_LABEL[value]}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="დალაგების რიგი">
              <Input
                type="number"
                value={sortOrder}
                onChange={(event) => setSortOrder(Number(event.target.value) || 0)}
              />
            </Field>
            <Field label="LinkedIn" hint="არასავალდებულო">
              <Input value={linkedinUrl} onChange={(event) => setLinkedinUrl(event.target.value)} placeholder="https://" />
            </Field>
            <div className="md:col-span-2">
              <ImagePicker label="ფოტო" value={photoId} onChange={setPhotoId} />
            </div>
            {!isNew ? (
              <Field label="გამოქვეყნდა">
                <Input value={formatDateTime(data?.publishedAt)} disabled />
              </Field>
            ) : null}
          </div>
        </Card>

        <Card className="p-4">
          <h2 className="mb-3 text-sm font-semibold text-ink">ტექსტები</h2>
          <TranslationPanel fields={TEAM_FIELDS} form={form} onChange={updateField} />
        </Card>

        <Card className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink">ექსპერტიზა ({expertise.length})</h2>
            <Button variant="secondary" size="sm" onClick={() => setExpertise((current) => [...current, newExpertise()])}>
              + ექსპერტიზა
            </Button>
          </div>
          {expertise.length === 0 ? (
            <p className="text-[12px] text-muted">ექსპერტიზის ჩანაწერები არ არის.</p>
          ) : (
            <div className="space-y-3">
              {expertise.map((row, index) => (
                <Card key={row.key} className="bg-paper/40 p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wide text-muted">#{index + 1}</span>
                    <span className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" disabled={index === 0} onClick={() => moveExpertise(row.key, -1)}>
                        ↑
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={index === expertise.length - 1}
                        onClick={() => moveExpertise(row.key, 1)}
                      >
                        ↓
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setExpertise((current) => current.filter((entry) => entry.key !== row.key))}
                      >
                        ✕
                      </Button>
                    </span>
                  </div>
                  <TranslationPanel
                    fields={EXPERTISE_FIELDS}
                    form={row.fields}
                    onChange={(locale, name, value) =>
                      updateExpertise(row.key, { ...row.fields, [locale]: { ...row.fields[locale], [name]: value } })
                    }
                  />
                </Card>
              ))}
            </div>
          )}
        </Card>

        <div className="sticky bottom-4 flex justify-end">
          <Button onClick={save} loading={saving} disabled={!dirty}>
            {isNew ? "წევრის შექმნა" : "ცვლილებების შენახვა"}
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="წევრის წაშლა"
        description="გუნდის წევრი წაიშლება სამუდამოდ."
        onConfirm={remove}
        onCancel={() => setConfirmDelete(false)}
        loading={deleting}
      />
    </div>
  );
}
