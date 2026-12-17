import type { CmsField } from "@/components/cms/LocaleEditor";
import { formFromTranslations, type BlogCategoryTranslation, type BlogView, type CategoryView, type FormValues } from "@/lib/cms/types";

export const BLOG_FIELDS: CmsField[] = [
  { name: "title", label: "სათაური", required: true, full: true, maxLength: 250 },
  { name: "slug", label: "URL სეგმენტი", required: true },
  { name: "excerpt", label: "მოკლე აღწერა", type: "textarea", rows: 2, maxLength: 600 },
  { name: "pullQuote", label: "გამოკვეთილი ციტატა", type: "textarea", rows: 2, maxLength: 500 },
  { name: "bodyHtml", label: "სტატიის ტექსტი (HTML)", type: "html", rows: 16 },
  { name: "imageAlt", label: "სურათის აღწერა (alt)", maxLength: 255 },
  { name: "metaTitle", label: "SEO სათაური", maxLength: 200 },
  { name: "metaDescription", label: "SEO აღწერა", type: "textarea", rows: 2, maxLength: 320 },
];

export const CATEGORY_FIELDS: CmsField[] = [
  { name: "name", label: "დასახელება", required: true, full: true, maxLength: 100 },
  { name: "slug", label: "URL სეგმენტი", required: true, maxLength: 160 },
];

const BLOG_KEYS = BLOG_FIELDS.map((field) => field.name);

export function blogFormFromView(post: BlogView): FormValues {
  return formFromTranslations(post.translations, BLOG_KEYS);
}

export function blankBlogForm(): FormValues {
  return formFromTranslations(undefined, BLOG_KEYS);
}

export function categoryFormFromView(category: CategoryView): FormValues {
  return formFromTranslations<BlogCategoryTranslation>(
    category.translations,
    CATEGORY_FIELDS.map((field) => field.name),
  );
}
