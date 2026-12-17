import type { CmsField } from "@/components/cms/LocaleEditor";
import {
  formFromTranslations,
  type FormValues,
  type ItemView,
  type PageView,
  type SectionView,
} from "@/lib/cms/types";

export const PAGE_FIELDS: CmsField[] = [
  { name: "title", label: "სათაური", required: true, full: true },
  { name: "slug", label: "URL სეგმენტი", required: true, hint: "მაგ. about" },
  { name: "lead", label: "შესავალი ტექსტი", type: "textarea", rows: 3, maxLength: 500 },
  { name: "bodyHtml", label: "ძირითადი ტექსტი (HTML)", type: "html", rows: 10 },
  { name: "metaTitle", label: "SEO სათაური", maxLength: 200 },
  { name: "metaDescription", label: "SEO აღწერა", type: "textarea", rows: 2, maxLength: 320 },
];

// Fields shown in the simple page editor. Technical/SEO fields remain part of
// the payload, but are intentionally kept out of the first screen.
export const SIMPLE_PAGE_FIELDS: CmsField[] = [
  { name: "title", label: "სათაური", required: true, full: true },
  { name: "lead", label: "მოკლე აღწერა", type: "textarea", rows: 3, maxLength: 500 },
  { name: "bodyHtml", label: "ძირითადი ტექსტი", type: "html", rows: 8 },
];

export const SECTION_FIELDS: CmsField[] = [
  { name: "eyebrow", label: "ზედა წარწერა", maxLength: 120 },
  { name: "title", label: "სათაური", maxLength: 250 },
  { name: "lead", label: "შესავალი", type: "textarea", rows: 2, maxLength: 500 },
  { name: "bodyHtml", label: "ტექსტი (HTML)", type: "html", rows: 8 },
  { name: "quote", label: "ციტატა", type: "textarea", rows: 2, maxLength: 1000 },
  { name: "quoteSource", label: "ციტატის წყარო", maxLength: 150 },
  { name: "imageAlt", label: "სურათის აღწერა (alt)", maxLength: 255 },
  { name: "linkLabel", label: "ბმულის ტექსტი", maxLength: 120 },
  { name: "metaText", label: "მეტა ტექსტი", maxLength: 200 },
  { name: "caption", label: "წარწერა", maxLength: 300 },
  { name: "note", label: "შენიშვნა", maxLength: 300 },
];

export const ITEM_FIELDS: CmsField[] = [
  { name: "title", label: "სათაური", maxLength: 250 },
  { name: "text", label: "ტექსტი", type: "textarea", rows: 2, maxLength: 1000 },
  { name: "linkLabel", label: "ბმულის ტექსტი", maxLength: 120 },
  { name: "tags", label: "ტეგები", hint: "გამოყოფილი · სიმბოლოთი" },
];

const PAGE_KEYS = PAGE_FIELDS.map((field) => field.name);
const SECTION_KEYS = SECTION_FIELDS.map((field) => field.name);
const ITEM_KEYS = ITEM_FIELDS.map((field) => field.name);

export function uid(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `key-${Math.random().toString(36).slice(2)}`;
}

export interface EditorItem {
  key: string;
  id?: number;
  number: string;
  visible: boolean;
  linkPath: string;
  fields: FormValues;
}

export interface EditorSection {
  key: string;
  id?: number;
  sectionKey: string;
  sectionType: string;
  visible: boolean;
  imageId: number | null;
  linkPath: string;
  fields: FormValues;
  items: EditorItem[];
}

function itemFromView(item: ItemView): EditorItem {
  return {
    key: uid(),
    id: item.id,
    number: item.number ?? "",
    visible: item.visible,
    linkPath: item.linkPath ?? "",
    fields: formFromTranslations(item.translations, ITEM_KEYS),
  };
}

function sectionFromView(section: SectionView): EditorSection {
  return {
    key: uid(),
    id: section.id,
    sectionKey: section.sectionKey,
    sectionType: section.sectionType,
    visible: section.visible,
    imageId: section.imageId ?? null,
    linkPath: section.linkPath ?? "",
    fields: formFromTranslations(section.translations, SECTION_KEYS),
    items: section.items.map(itemFromView),
  };
}

export function sectionsFromView(page: PageView): EditorSection[] {
  return page.sections.map(sectionFromView);
}

export function pageFormFromView(page: PageView): FormValues {
  return formFromTranslations(page.translations, PAGE_KEYS);
}

export function newSection(index: number): EditorSection {
  return {
    key: uid(),
    sectionKey: `new-section-${index + 1}`,
    sectionType: "text",
    visible: true,
    imageId: null,
    linkPath: "",
    fields: formFromTranslations(undefined, SECTION_KEYS),
    items: [],
  };
}

export function newItem(): EditorItem {
  return {
    key: uid(),
    number: "",
    visible: true,
    linkPath: "",
    fields: formFromTranslations(undefined, ITEM_KEYS),
  };
}
