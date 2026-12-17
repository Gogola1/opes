"use client";

import { useState } from "react";
import { TranslationPanel } from "@/components/cms/LocaleEditor";
import { ImagePicker } from "@/components/cms/ImagePicker";
import { newItem, ITEM_FIELDS, SECTION_FIELDS, type EditorItem, type EditorSection } from "@/components/cms/pages/model";
import { Button, Card, ConfirmDialog, Field, Input } from "@/components/cms/ui";
import type { CmsLocale } from "@/lib/cms/types";

const SECTION_LABELS: Record<string, string> = {
  hero: "მთავარი ბლოკი",
  capabilities: "შესაძლებლობები",
  about: "ჩვენ შესახებ",
  quote: "ციტატა",
  services: "სერვისები",
  why: "რატომ OPES",
  team: "გუნდი",
  insights: "ბლოგი და სიახლეები",
  engagement: "კონტაქტი",
};

export function SectionEditor({
  section,
  index,
  total,
  onChange,
  onMove,
  onRemove,
}: {
  section: EditorSection;
  index: number;
  total: number;
  onChange: (next: EditorSection) => void;
  onMove: (delta: number) => void;
  onRemove: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);

  const set = (patch: Partial<EditorSection>) => onChange({ ...section, ...patch });
  const title = SECTION_LABELS[section.sectionKey] || section.fields.ka?.title || section.fields.en?.title || "სექცია";

  const updateField = (locale: CmsLocale, name: string, value: string) =>
    set({ fields: { ...section.fields, [locale]: { ...section.fields[locale], [name]: value } } });

  const updateItem = (key: string, next: EditorItem) =>
    set({ items: section.items.map((item) => (item.key === key ? next : item)) });

  const moveItem = (key: string, delta: number) => {
    const position = section.items.findIndex((item) => item.key === key);
    const target = position + delta;
    if (position < 0 || target < 0 || target >= section.items.length) return;
    const items = [...section.items];
    const [moved] = items.splice(position, 1);
    items.splice(target, 0, moved);
    set({ items });
  };

  return (
    <Card>
      <div className="flex flex-wrap items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="flex size-7 shrink-0 items-center justify-center rounded border border-line text-[12px] text-graphite hover:bg-paper"
          aria-expanded={open}
          aria-label={open ? "ჩაკეცვა" : "გაშლა"}
        >
          {open ? "−" : "+"}
        </button>
        <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-ink">{title}</p>
            <p className="truncate text-[11px] text-muted">{section.fields.ka?.title || section.fields.en?.title || "ტექსტი ჯერ არ არის დამატებული"}</p>
        </div>
        {!section.visible ? <span className="text-[11px] text-muted">დამალული</span> : null}
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" disabled={index === 0} onClick={() => onMove(-1)} title="ზემოთ">
            ↑
          </Button>
          <Button variant="ghost" size="sm" disabled={index === total - 1} onClick={() => onMove(1)} title="ქვემოთ">
            ↓
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setConfirmRemove(true)} title="წაშლა">
            ✕
          </Button>
        </div>
      </div>

      {open ? (
        <div className="space-y-5 border-t border-line px-4 py-4">
          <TranslationPanel fields={SECTION_FIELDS} form={section.fields} onChange={updateField} />

          <div>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-[13px] font-semibold text-ink">სექციის პუნქტები ({section.items.length})</h3>
              <Button variant="secondary" size="sm" onClick={() => set({ items: [...section.items, newItem()] })}>
                + პუნქტი
              </Button>
            </div>
            {section.items.length === 0 ? (
              <p className="text-[12px] text-muted">ამ სექციას პუნქტები არ აქვს.</p>
            ) : (
              <div className="space-y-3">
                {section.items.map((item, itemIndex) => (
                  <Card key={item.key} className="bg-paper/40 p-3">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] uppercase tracking-wide text-muted">პუნქტი {itemIndex + 1}</span>
                      <label className="flex items-center gap-1.5 text-[11px] text-graphite">
                        <input
                          type="checkbox"
                          checked={item.visible}
                          onChange={(event) => updateItem(item.key, { ...item, visible: event.target.checked })}
                          className="size-3.5 accent-[var(--brass-deep)]"
                        />
                        ხილვადი
                      </label>
                      <Input
                        className="h-7 w-20 text-[12px]"
                        placeholder="№"
                        value={item.number}
                        onChange={(event) => updateItem(item.key, { ...item, number: event.target.value })}
                        aria-label="ნომერი"
                      />
                      <Input
                        className="h-7 max-w-[220px] text-[12px]"
                        placeholder="ბმული (/services/...)"
                        value={item.linkPath}
                        onChange={(event) => updateItem(item.key, { ...item, linkPath: event.target.value })}
                        aria-label="ბმული"
                      />
                      <span className="ml-auto flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={itemIndex === 0}
                          onClick={() => moveItem(item.key, -1)}
                        >
                          ↑
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={itemIndex === section.items.length - 1}
                          onClick={() => moveItem(item.key, 1)}
                        >
                          ↓
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            set({ items: section.items.filter((entry) => entry.key !== item.key) })
                          }
                          title="პუნქტის წაშლა"
                        >
                          ✕
                        </Button>
                      </span>
                    </div>
                    <TranslationPanel
                      fields={ITEM_FIELDS}
                      form={item.fields}
                      onChange={(locale, name, value) =>
                        updateItem(item.key, {
                          ...item,
                          fields: { ...item.fields, [locale]: { ...item.fields[locale], [name]: value } },
                        })
                      }
                    />
                  </Card>
                ))}
              </div>
            )}
          </div>

          <details className="rounded-md border border-line bg-paper/40 px-3 py-2">
            <summary className="cursor-pointer text-[12px] font-medium text-graphite">ტექნიკური პარამეტრები</summary>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field label="სექციის კოდი" hint="ტექნიკური">
                <Input value={section.sectionKey} onChange={(event) => set({ sectionKey: event.target.value })} />
              </Field>
              <Field label="სექციის ტიპი" hint="ტექნიკური">
                <Input value={section.sectionType} onChange={(event) => set({ sectionType: event.target.value })} />
              </Field>
              <Field label="ბმულის მისამართი" hint="მაგ. /services">
                <Input value={section.linkPath} onChange={(event) => set({ linkPath: event.target.value })} />
              </Field>
              <label className="flex items-center gap-2 pb-2 text-[13px] text-ink">
                <input type="checkbox" checked={section.visible} onChange={(event) => set({ visible: event.target.checked })} className="size-4 accent-[var(--brass-deep)]" />
                ხილვადი საიტზე
              </label>
              <div className="md:col-span-2">
                <ImagePicker label="სექციის სურათი" value={section.imageId} onChange={(imageId) => set({ imageId })} />
              </div>
            </div>
          </details>
        </div>
      ) : null}

      <ConfirmDialog
        open={confirmRemove}
        title="სექციის წაშლა"
        description="სექცია და მისი ყველა პუნქტი წაიშლება გვერდის შენახვისას."
        onConfirm={() => {
          setConfirmRemove(false);
          onRemove();
        }}
        onCancel={() => setConfirmRemove(false)}
      />
    </Card>
  );
}
