"use client";

import { useState } from "react";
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
  Pill,
  Select,
  Td,
  Th,
} from "@/components/cms/ui";
import { cms, errorMessage, useCms } from "@/lib/cms/client";
import type { RedirectView } from "@/lib/cms/types";

interface Draft {
  id?: number;
  fromPath: string;
  toPath: string;
  statusCode: number;
  active: boolean;
}

export function Redirects() {
  const toast = useToast();
  const { data, loading, error, reload } = useCms<RedirectView[]>("admin/redirects");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [target, setTarget] = useState<RedirectView | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function save() {
    if (!draft) return;
    if (!draft.fromPath.trim().startsWith("/")) {
      toast.error("ძველი მისამართი უნდა იწყებოდეს /-ით");
      return;
    }
    if (!draft.toPath.trim()) {
      toast.error("შეავსეთ ახალი მისამართი");
      return;
    }
    setSaving(true);
    try {
      const body = {
        fromPath: draft.fromPath.trim(),
        toPath: draft.toPath.trim(),
        statusCode: draft.statusCode,
        active: draft.active,
      };
      if (draft.id) {
        await cms(`admin/redirects/${draft.id}`, { method: "PUT", body });
        toast.success("გადამისამართება განახლდა");
      } else {
        await cms("admin/redirects", { method: "POST", body });
        toast.success("გადამისამართება დაემატა");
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
      await cms(`admin/redirects/${target.id}`, { method: "DELETE" });
      toast.success("წაიშალა");
      setTarget(null);
      reload();
    } catch (cause) {
      toast.error(errorMessage(cause));
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <LoadingBlock />;
  if (error) return <ErrorBlock message={error} onRetry={reload} />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-muted">
          ძველი მისამართიდან ახალზე გადამისამართება. მაგ. /old-page → /ka/new-page.
        </p>
        <Button
          variant="brass"
          onClick={() => setDraft({ fromPath: "/", toPath: "/", statusCode: 301, active: true })}
        >
          + გადამისამართება
        </Button>
      </div>

      {!data || data.length === 0 ? (
        <EmptyState title="გადამისამართებები არ არის" />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead className="border-b border-line bg-paper/60">
                <tr>
                  <Th>ძველი</Th>
                  <Th>ახალი</Th>
                  <Th>კოდი</Th>
                  <Th>სტატუსი</Th>
                  <Th className="text-right">მოქმედება</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map((redirect) => (
                  <tr key={redirect.id} className="hover:bg-paper/50">
                    <Td className="font-mono text-[12px]">{redirect.fromPath}</Td>
                    <Td className="font-mono text-[12px]">{redirect.toPath}</Td>
                    <Td>{redirect.statusCode}</Td>
                    <Td>
                      <Pill tone={redirect.active ? "brass" : "neutral"}>
                        {redirect.active ? "აქტიური" : "გამორთული"}
                      </Pill>
                    </Td>
                    <Td className="text-right">
                      <span className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          className="text-[12px] font-medium text-brass-deep hover:underline"
                          onClick={() =>
                            setDraft({
                              id: redirect.id,
                              fromPath: redirect.fromPath,
                              toPath: redirect.toPath,
                              statusCode: redirect.statusCode,
                              active: redirect.active,
                            })
                          }
                        >
                          რედაქტირება
                        </button>
                        <button
                          type="button"
                          className="text-[12px] text-red-700 hover:underline"
                          onClick={() => setTarget(redirect)}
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
        title={draft?.id ? "გადამისამართების რედაქტირება" : "ახალი გადამისამართება"}
        onClose={() => setDraft(null)}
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
            <Field label="ძველი მისამართი" required hint="იწყება /-ით">
              <Input
                value={draft.fromPath}
                onChange={(event) => setDraft({ ...draft, fromPath: event.target.value })}
                placeholder="/old-page"
              />
            </Field>
            <Field label="ახალი მისამართი" required>
              <Input
                value={draft.toPath}
                onChange={(event) => setDraft({ ...draft, toPath: event.target.value })}
                placeholder="/ka/new-page"
              />
            </Field>
            <div className="grid grid-cols-2 items-end gap-4">
              <Field label="კოდი">
                <Select
                  value={draft.statusCode}
                  onChange={(event) => setDraft({ ...draft, statusCode: Number(event.target.value) })}
                >
                  <option value={301}>301 — მუდმივი</option>
                  <option value={302}>302 — დროებითი</option>
                  <option value={308}>308 — მუდმივი (მეთოდის შენარჩუნებით)</option>
                </Select>
              </Field>
              <label className="flex items-center gap-2 pb-2 text-[13px] text-ink">
                <input
                  type="checkbox"
                  checked={draft.active}
                  onChange={(event) => setDraft({ ...draft, active: event.target.checked })}
                  className="size-4 accent-[var(--brass-deep)]"
                />
                აქტიური
              </label>
            </div>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={target !== null}
        title="გადამისამართების წაშლა"
        onConfirm={remove}
        onCancel={() => setTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
