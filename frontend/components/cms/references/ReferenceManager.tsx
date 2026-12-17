"use client";

import { useState } from "react";
import { TranslationPanel, type CmsField } from "@/components/cms/LocaleEditor";
import { useToast } from "@/components/cms/Toast";
import {
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  ErrorBlock,
  Field,
  Input,
  LoadingBlock,
  Modal,
  PageHeader,
  Td,
  Th,
} from "@/components/cms/ui";
import { cms, errorMessage, useCms } from "@/lib/cms/client";
import { CMS_LOCALES, formFromTranslations, translationsFromForm, type FormValues } from "@/lib/cms/types";

export interface ReferenceItem {
  id: number;
  code: string;
  sortOrder: number;
  translations: Record<string, Record<string, string | null> | undefined>;
}

interface Draft {
  id?: number;
  code: string;
  sortOrder: number;
  form: FormValues;
}

export function ReferenceManager({
  title,
  description,
  endpoint,
  fields,
  codeHint,
}: {
  title: string;
  description: string;
  endpoint: string;
  fields: CmsField[];
  codeHint: string;
}) {
  const toast = useToast();
  const { data, loading, error, reload } = useCms<ReferenceItem[]>(endpoint);
  const keys = fields.map((field) => field.name);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [target, setTarget] = useState<ReferenceItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  function openCreate() {
    setDraft({
      code: "",
      sortOrder: data?.length ?? 0,
      form: formFromTranslations(undefined, keys),
    });
  }

  function openEdit(item: ReferenceItem) {
    setDraft({
      id: item.id,
      code: item.code,
      sortOrder: item.sortOrder,
      form: formFromTranslations(item.translations, keys),
    });
  }

  function validate(current: Draft): string | null {
    if (!current.code.trim()) return "შეავსეთ კოდი";
    for (const locale of CMS_LOCALES) {
      for (const field of fields) {
        if (!current.form[locale][field.name]?.trim()) {
          return `${field.label} სავალდებულოა: ${locale}`;
        }
      }
    }
    return null;
  }

  async function save() {
    if (!draft) return;
    const problem = validate(draft);
    if (problem) {
      toast.error(problem);
      return;
    }
    setSaving(true);
    try {
      const body = {
        code: draft.code.trim(),
        sortOrder: draft.sortOrder,
        translations: translationsFromForm(draft.form),
      };
      if (draft.id) {
        await cms(`${endpoint}/${draft.id}`, { method: "PUT", body });
        toast.success("შენახულია");
      } else {
        await cms(endpoint, { method: "POST", body });
        toast.success("დამატებულია");
      }
      setDraft(null);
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
      await cms(`${endpoint}/${target.id}`, { method: "DELETE" });
      toast.success("წაიშალა");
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
        title={title}
        description={description}
        actions={<Button variant="brass" onClick={openCreate}>+ დამატება</Button>}
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} onRetry={reload} />
      ) : !data || data.length === 0 ? (
        <EmptyState title="ჩანაწერები ვერ მოიძებნა" />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead className="border-b border-line bg-paper/60">
                <tr>
                  <Th>კოდი</Th>
                  <Th>დასახელება</Th>
                  <Th>რიგი</Th>
                  <Th className="text-right">მოქმედება</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map((item) => (
                  <tr key={item.id} className="hover:bg-paper/50">
                    <Td className="font-mono text-[12px] text-muted">{item.code}</Td>
                    <Td className="font-medium text-ink">
                      {item.translations.ka?.[keys[0]] ?? item.translations.en?.[keys[0]] ?? "—"}
                    </Td>
                    <Td>{item.sortOrder}</Td>
                    <Td className="text-right">
                      <span className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          className="text-[12px] font-medium text-brass-deep hover:underline"
                          onClick={() => openEdit(item)}
                        >
                          რედაქტირება
                        </button>
                        <button
                          type="button"
                          className="text-[12px] text-red-700 hover:underline"
                          onClick={() => setTarget(item)}
                        >
                          წაშლა
                        </button>
                      </span>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Modal
        open={draft !== null}
        title={draft?.id ? "ჩანაწერის რედაქტირება" : "ახალი ჩანაწერი"}
        onClose={() => setDraft(null)}
        wide
        footer={
          <>
            <Button variant="secondary" onClick={() => setDraft(null)} disabled={saving}>
              გაუქმება
            </Button>
            <Button onClick={save} loading={saving}>
              შენახვა
            </Button>
          </>
        }
      >
        {draft ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field label="კოდი" required hint={codeHint}>
                <Input value={draft.code} onChange={(event) => setDraft({ ...draft, code: event.target.value })} />
              </Field>
              <Field label="დალაგების რიგი">
                <Input
                  type="number"
                  value={draft.sortOrder}
                  onChange={(event) => setDraft({ ...draft, sortOrder: Number(event.target.value) || 0 })}
                />
              </Field>
            </div>
            <TranslationPanel
              fields={fields}
              form={draft.form}
              onChange={(locale, name, value) =>
                setDraft({
                  ...draft,
                  form: { ...draft.form, [locale]: { ...draft.form[locale], [name]: value } },
                })
              }
            />
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={target !== null}
        title="ჩანაწერის წაშლა"
        description="თუ ჩანაწერი გამოიყენება სტატიებში ან სიახლეებში, წაშლა შეიძლება ვერ მოხერხდეს."
        onConfirm={remove}
        onCancel={() => setTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
