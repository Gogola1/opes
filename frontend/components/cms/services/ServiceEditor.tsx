"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { TranslationPanel } from "@/components/cms/LocaleEditor";
import { ImagePicker } from "@/components/cms/ImagePicker";
import {
  SERVICE_FIELDS,
  SERVICE_ITEM_FIELDS,
  blankServiceForm,
  newServiceItem,
  serviceFormFromView,
  serviceItemsFromView,
  type EditorServiceItem,
} from "@/components/cms/services/model";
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
  SERVICE_KIND_LABEL,
  STATUS_LABEL,
  formatDateTime,
  translationsFromForm,
  type CmsLocale,
  type ContentStatus,
  type FormValues,
  type ServiceItemKind,
  type ServiceView,
} from "@/lib/cms/types";

const KINDS = Object.keys(SERVICE_KIND_LABEL) as ServiceItemKind[];

export function ServiceEditor({ serviceId }: { serviceId: number | null }) {
  const isNew = serviceId === null;
  const router = useRouter();
  const toast = useToast();
  const { data, loading, error, reload } = useCms<ServiceView>(isNew ? null : `admin/services/${serviceId}`);

  const [code, setCode] = useState("");
  const [number, setNumber] = useState("");
  const [status, setStatus] = useState<ContentStatus>("draft");
  const [sortOrder, setSortOrder] = useState(0);
  const [imageId, setImageId] = useState<number | null>(null);
  const [form, setForm] = useState<FormValues>(blankServiceForm());
  const [items, setItems] = useState<EditorServiceItem[]>([]);
  const [snapshot, setSnapshot] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [advancedOpen, setAdvancedOpen] = useState(false);

  useEffect(() => {
    if (!data) return;
    setCode(data.code);
    setNumber(data.number ?? "");
    setStatus(data.status);
    setSortOrder(data.sortOrder);
    setImageId(data.imageId ?? null);
    setForm(serviceFormFromView(data));
    setItems(serviceItemsFromView(data));
    setSnapshot("");
  }, [data]);

  const payload = useMemo(
    () => ({
      code: code.trim(),
      number: number.trim(),
      imageId,
      status,
      sortOrder,
      translations: translationsFromForm(form),
      items: items.map((item, index) => ({
        id: item.id,
        kind: item.kind,
        number: item.number.trim() || null,
        sortOrder: index,
        translations: translationsFromForm(item.fields),
      })),
    }),
    [code, number, imageId, status, sortOrder, form, items],
  );

  const serialized = JSON.stringify(payload);
  const dirty = isNew || (snapshot !== "" && serialized !== snapshot);

  useEffect(() => {
    if (!isNew && snapshot === "" && data) {
      setSnapshot(serialized);
    }
  }, [isNew, snapshot, data, serialized]);

  const title = form.ka.title || form.en.title || (isNew ? "ახალი სერვისი" : "სერვისი");

  function updateField(locale: CmsLocale, name: string, value: string) {
    setForm((current) => ({ ...current, [locale]: { ...current[locale], [name]: value } }));
  }

  function updateItem(key: string, patch: Partial<EditorServiceItem>) {
    setItems((current) => current.map((item) => (item.key === key ? { ...item, ...patch } : item)));
  }

  function validate(): string | null {
    if (!code.trim()) return "შეავსეთ სერვისის კოდი";
    if (!number.trim()) return "შეავსეთ ნომერი";
    for (const locale of CMS_LOCALES) {
      if (!form[locale].title?.trim()) return `სათაური სავალდებულოა: ${locale}`;
      if (!form[locale].slug?.trim()) return `URL სეგმენტი სავალდებულოა: ${locale}`;
    }
    return null;
  }

  async function save(nextStatus: ContentStatus = status) {
    const problem = validate();
    if (problem) {
      toast.error(problem);
      return;
    }
    setSaving(true);
    try {
      if (isNew) {
        const created = await cms<ServiceView>("admin/services", { method: "POST", body: { ...payload, status: nextStatus } });
        toast.success("სერვისი შეიქმნა");
        router.replace(`/admin/services/${created.id}`);
      } else {
        await cms<ServiceView>(`admin/services/${serviceId}`, { method: "PUT", body: { ...payload, status: nextStatus } });
        setSnapshot(serialized);
        toast.success("სერვისი შენახულია");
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
      await cms(`admin/services/${serviceId}`, { method: "DELETE" });
      toast.success("სერვისი წაიშალა");
      router.push("/admin/services");
    } catch (cause) {
      toast.error(errorMessage(cause));
      setDeleting(false);
      setConfirmDelete(false);
    }
  }

  if (!isNew && loading) {
    return <LoadingBlock label="სერვისი იტვირთება…" />;
  }

  if (!isNew && error) {
    return (
      <div>
        <PageHeader
          title="სერვისის რედაქტორი"
          actions={
            <Link href="/admin/services" className="text-[13px] text-brass-deep hover:underline">
              ← სერვისები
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
        <Link href="/admin/services" className="text-[12px] text-brass-deep hover:underline">
          ← სერვისები
        </Link>
      </div>
      <PageHeader
        title={title}
        description={
          isNew
            ? "ახალი სერვისის შექმნა — ტექსტები სამ ენაზე სავალდებულოა."
            : `კოდი: ${code} · განახლდა ${formatDateTime(data?.updatedAt)}`
        }
        actions={
          <>
            {!isNew ? (
              <Button variant="danger" onClick={() => setConfirmDelete(true)} disabled={saving}>
                წაშლა
              </Button>
            ) : null}
            <Button variant="secondary" onClick={() => save("draft")} loading={saving} disabled={!dirty}>
              დრაფტად შენახვა
            </Button>
            <Button onClick={() => save("published")} loading={saving} disabled={!dirty}>გამოქვეყნება</Button>
          </>
        }
      />

      <div className="space-y-4">
        <Card className="p-4">
          <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => setAdvancedOpen((value) => !value)}>
            <span><span className="block text-sm font-semibold text-ink">ძირითადი ინფორმაცია</span><span className="mt-1 block text-xs text-muted">სათაური, აღწერა და მთავარი სურათი</span></span>
            <span className="text-sm text-muted">{advancedOpen ? "−" : "+"}</span>
          </button>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="md:col-span-2"><ImagePicker value={imageId} onChange={setImageId} /></div>
          </div>
          {advancedOpen ? <div className="mt-5 grid grid-cols-1 gap-4 border-t border-line pt-4 md:grid-cols-4">
            <Field label="კოდი" required hint={isNew ? "ლათინურად, უნიკალური" : "არ იცვლება"}><Input value={code} onChange={(event) => setCode(event.target.value)} disabled={!isNew} /></Field>
            <Field label="ნომერი" required hint="მაგ. 01"><Input value={number} onChange={(event) => setNumber(event.target.value)} /></Field>
            <Field label="სტატუსი"><Select value={status} onChange={(event) => setStatus(event.target.value as ContentStatus)}>{(Object.keys(STATUS_LABEL) as ContentStatus[]).map((value) => <option key={value} value={value}>{STATUS_LABEL[value]}</option>)}</Select></Field>
            <Field label="დალაგების რიგი"><Input type="number" value={sortOrder} onChange={(event) => setSortOrder(Number(event.target.value) || 0)} /></Field>
            {!isNew ? <Field label="გამოქვეყნდა"><Input value={formatDateTime(data?.publishedAt)} disabled /></Field> : null}
          </div> : null}
        </Card>

        <Card className="p-4">
          <h2 className="mb-3 text-sm font-semibold text-ink">სერვისის ტექსტები</h2>
          <TranslationPanel fields={SERVICE_FIELDS} form={form} onChange={updateField} />
        </Card>

        <Card className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink">დამატებითი ბლოკები ({items.length})</h2>
            <Button variant="secondary" size="sm" onClick={() => setItems((current) => [...current, newServiceItem()])}>
              + ბლოკი
            </Button>
          </div>
          {KINDS.map((kind) => {
            const group = items.filter((item) => item.kind === kind);
            return (
              <div key={kind} className="mb-5 last:mb-0">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-[12px] font-semibold uppercase tracking-wide text-muted">
                    {SERVICE_KIND_LABEL[kind]} ({group.length})
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => setItems((current) => [...current, newServiceItem(kind)])}>
                    + დამატება
                  </Button>
                </div>
                {group.length === 0 ? (
                  <p className="text-[12px] text-muted">ცარიელია.</p>
                ) : (
                  <div className="space-y-3">
                    {group.map((item) => (
                      <Card key={item.key} className="bg-paper/40 p-3">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <Select
                            className="h-8 w-36 text-[12px]"
                            value={item.kind}
                            onChange={(event) =>
                              updateItem(item.key, { kind: event.target.value as ServiceItemKind })
                            }
                            aria-label="ბლოკის ტიპი"
                          >
                            {KINDS.map((option) => (
                              <option key={option} value={option}>
                                {SERVICE_KIND_LABEL[option]}
                              </option>
                            ))}
                          </Select>
                          <Input
                            className="h-8 w-20 text-[12px]"
                            placeholder="№"
                            value={item.number}
                            onChange={(event) => updateItem(item.key, { number: event.target.value })}
                            aria-label="ნომერი"
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            className="ml-auto"
                            onClick={() => setItems((current) => current.filter((entry) => entry.key !== item.key))}
                          >
                            ✕ წაშლა
                          </Button>
                        </div>
                        <TranslationPanel
                          fields={SERVICE_ITEM_FIELDS}
                          form={item.fields}
                          onChange={(locale, name, value) =>
                            updateItem(item.key, {
                              fields: { ...item.fields, [locale]: { ...item.fields[locale], [name]: value } },
                            })
                          }
                        />
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </Card>

        <div className="sticky bottom-4 flex justify-end">
          <div className="flex gap-2"><Button variant="secondary" onClick={() => save("draft")} loading={saving} disabled={!dirty}>დრაფტად შენახვა</Button><Button onClick={() => save("published")} loading={saving} disabled={!dirty}>გამოქვეყნება</Button></div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="სერვისის წაშლა"
        description="სერვისი და მისი ყველა ბლოკი სამუდამოდ წაიშლება."
        onConfirm={remove}
        onCancel={() => setConfirmDelete(false)}
        loading={deleting}
      />
    </div>
  );
}
