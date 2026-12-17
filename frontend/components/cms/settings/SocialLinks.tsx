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
  Td,
  Th,
} from "@/components/cms/ui";
import { cms, errorMessage, useCms } from "@/lib/cms/client";
import type { SocialView } from "@/lib/cms/types";

interface Draft {
  id?: number;
  platform: string;
  url: string;
  sortOrder: number;
  active: boolean;
}

const PLATFORMS = ["linkedin", "facebook", "instagram", "youtube", "x", "tiktok"];

export function SocialLinks() {
  const toast = useToast();
  const { data, loading, error, reload } = useCms<SocialView[]>("admin/social-links");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [target, setTarget] = useState<SocialView | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function save() {
    if (!draft) return;
    if (!draft.platform.trim() || !draft.url.trim()) {
      toast.error("შეავსეთ პლატფორმა და ბმული");
      return;
    }
    setSaving(true);
    try {
      const body = {
        platform: draft.platform.trim(),
        url: draft.url.trim(),
        sortOrder: draft.sortOrder,
        active: draft.active,
      };
      if (draft.id) {
        await cms(`admin/social-links/${draft.id}`, { method: "PUT", body });
        toast.success("ბმული განახლდა");
      } else {
        await cms("admin/social-links", { method: "POST", body });
        toast.success("ბმული დაემატა");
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
      await cms(`admin/social-links/${target.id}`, { method: "DELETE" });
      toast.success("ბმული წაიშალა");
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
        <p className="text-[12px] text-muted">სოციალური ქსელების ბმულები, რომლებიც საიტის ფუტერში გამოჩნდება.</p>
        <Button
          variant="brass"
          onClick={() => setDraft({ platform: "", url: "", sortOrder: data?.length ?? 0, active: true })}
        >
          + ბმული
        </Button>
      </div>

      {!data || data.length === 0 ? (
        <EmptyState title="ბმულები ვერ მოიძებნა" />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead className="border-b border-line bg-paper/60">
                <tr>
                  <Th>პლატფორმა</Th>
                  <Th>ბმული</Th>
                  <Th>რიგი</Th>
                  <Th>სტატუსი</Th>
                  <Th className="text-right">მოქმედება</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map((link) => (
                  <tr key={link.id} className="hover:bg-paper/50">
                    <Td className="font-medium text-ink">{link.platform}</Td>
                    <Td className="max-w-[320px] truncate text-[12px]">
                      <a href={link.url} target="_blank" rel="noreferrer" className="text-brass-deep hover:underline">
                        {link.url}
                      </a>
                    </Td>
                    <Td>{link.sortOrder}</Td>
                    <Td>
                      <Pill tone={link.active ? "brass" : "neutral"}>{link.active ? "აქტიური" : "გამორთული"}</Pill>
                    </Td>
                    <Td className="text-right">
                      <span className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          className="text-[12px] font-medium text-brass-deep hover:underline"
                          onClick={() =>
                            setDraft({
                              id: link.id,
                              platform: link.platform,
                              url: link.url,
                              sortOrder: link.sortOrder,
                              active: link.active,
                            })
                          }
                        >
                          რედაქტირება
                        </button>
                        <button
                          type="button"
                          className="text-[12px] text-red-700 hover:underline"
                          onClick={() => setTarget(link)}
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
        title={draft?.id ? "ბმულის რედაქტირება" : "ახალი ბმული"}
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
            <Field label="პლატფორმა" required hint="მაგ. linkedin">
              <Input
                value={draft.platform}
                onChange={(event) => setDraft({ ...draft, platform: event.target.value })}
                list="social-platforms"
              />
              <datalist id="social-platforms">
                {PLATFORMS.map((platform) => (
                  <option key={platform} value={platform} />
                ))}
              </datalist>
            </Field>
            <Field label="ბმული" required>
              <Input
                value={draft.url}
                onChange={(event) => setDraft({ ...draft, url: event.target.value })}
                placeholder="https://"
              />
            </Field>
            <div className="grid grid-cols-2 items-end gap-4">
              <Field label="რიგი">
                <Input
                  type="number"
                  value={draft.sortOrder}
                  onChange={(event) => setDraft({ ...draft, sortOrder: Number(event.target.value) || 0 })}
                />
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
        title="ბმულის წაშლა"
        onConfirm={remove}
        onCancel={() => setTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
