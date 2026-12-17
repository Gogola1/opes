import type { CmsField } from "@/components/cms/LocaleEditor";
import { formFromTranslations, type FormValues, type ServiceItemKind, type ServiceView } from "@/lib/cms/types";
import { uid } from "@/components/cms/pages/model";

export const SERVICE_FIELDS: CmsField[] = [
  { name: "title", label: "სათაური", required: true, full: true },
  { name: "slug", label: "URL სეგმენტი", required: true, hint: "მაგ. financial-consulting" },
  { name: "eyebrow", label: "ზედა წარწერა", maxLength: 120 },
  { name: "summary", label: "მოკლე აღწერა", type: "textarea", rows: 2, maxLength: 600 },
  { name: "lead", label: "შესავალი", type: "textarea", rows: 3, maxLength: 1000 },
  { name: "imageAlt", label: "სურათის აღწერა (alt)", maxLength: 255 },
  { name: "metaTitle", label: "SEO სათაური", maxLength: 200 },
  { name: "metaDescription", label: "SEO აღწერა", type: "textarea", rows: 2, maxLength: 320 },
];

export const SERVICE_ITEM_FIELDS: CmsField[] = [
  { name: "title", label: "სათაური", maxLength: 250 },
  { name: "text", label: "ტექსტი", type: "textarea", rows: 2, maxLength: 1000 },
];

const SERVICE_KEYS = SERVICE_FIELDS.map((field) => field.name);
const ITEM_KEYS = SERVICE_ITEM_FIELDS.map((field) => field.name);

export interface EditorServiceItem {
  key: string;
  id?: number;
  kind: ServiceItemKind;
  number: string;
  fields: FormValues;
}

export function serviceFormFromView(service: ServiceView): FormValues {
  return formFromTranslations(service.translations, SERVICE_KEYS);
}

export function serviceItemsFromView(service: ServiceView): EditorServiceItem[] {
  return service.items.map((item) => ({
    key: uid(),
    id: item.id,
    kind: item.kind,
    number: item.number ?? "",
    fields: formFromTranslations(item.translations, ITEM_KEYS),
  }));
}

export function blankServiceForm(): FormValues {
  return formFromTranslations(undefined, SERVICE_KEYS);
}

export function newServiceItem(kind: ServiceItemKind = "offering"): EditorServiceItem {
  return {
    key: uid(),
    kind,
    number: "",
    fields: formFromTranslations(undefined, ITEM_KEYS),
  };
}
