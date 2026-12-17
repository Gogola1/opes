import type { CmsField } from "@/components/cms/LocaleEditor";
import { formFromTranslations, type FormValues, type NewsView, type NewsTypeTranslation } from "@/lib/cms/types";

export const NEWS_FIELDS: CmsField[] = [
  { name: "title", label: "სათაური", required: true, full: true, maxLength: 250 },
  { name: "slug", label: "URL სეგმენტი", required: true },
  { name: "excerpt", label: "მოკლე აღწერა", type: "textarea", rows: 2, maxLength: 700 },
  { name: "bodyHtml", label: "ტექსტი (HTML)", type: "html", rows: 12 },
  { name: "imageAlt", label: "სურათის აღწერა (alt)", maxLength: 255 },
  { name: "metaTitle", label: "SEO სათაური", maxLength: 200 },
  { name: "metaDescription", label: "SEO აღწერა", type: "textarea", rows: 2, maxLength: 320 },
];

export const NEWS_TYPE_FIELDS: CmsField[] = [
  { name: "name", label: "დასახელება", required: true, full: true, maxLength: 100 },
];

const NEWS_KEYS = NEWS_FIELDS.map((field) => field.name);

export function newsFormFromView(item: NewsView): FormValues {
  return formFromTranslations(item.translations, NEWS_KEYS);
}

export function blankNewsForm(): FormValues {
  return formFromTranslations(undefined, NEWS_KEYS);
}

export function newsTypeForm(map: Record<string, NewsTypeTranslation | undefined>): FormValues {
  return formFromTranslations(map, ["name"]);
}
