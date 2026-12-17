export const CMS_LOCALES = ["ka", "en", "ru"] as const;
export type CmsLocale = (typeof CMS_LOCALES)[number];

export const LOCALE_LABEL: Record<CmsLocale, string> = {
  ka: "ქართული",
  en: "English",
  ru: "Русский",
};

export type ContentStatus = "draft" | "published" | "archived";

export const STATUS_LABEL: Record<ContentStatus, string> = {
  draft: "დრაფტი",
  published: "გამოქვეყნებული",
  archived: "არქივი",
};

export interface PageResponse<T> {
  items: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export type TranslationMap<T> = Partial<Record<CmsLocale, T>>;

export interface PageTranslation {
  slug?: string | null;
  title?: string | null;
  lead?: string | null;
  bodyHtml?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
}

export interface PageSectionTranslation {
  eyebrow?: string | null;
  title?: string | null;
  lead?: string | null;
  bodyHtml?: string | null;
  quote?: string | null;
  quoteSource?: string | null;
  imageAlt?: string | null;
  linkLabel?: string | null;
  metaText?: string | null;
  caption?: string | null;
  note?: string | null;
}

export interface PageSectionItemTranslation {
  title?: string | null;
  text?: string | null;
  linkLabel?: string | null;
  tags?: string | null;
}

export interface ItemView {
  id: number;
  number?: string | null;
  sortOrder: number;
  visible: boolean;
  linkPath?: string | null;
  translations: TranslationMap<PageSectionItemTranslation>;
}

export interface SectionView {
  id: number;
  sectionKey: string;
  sectionType: string;
  sortOrder: number;
  visible: boolean;
  imageId?: number | null;
  linkPath?: string | null;
  translations: TranslationMap<PageSectionTranslation>;
  items: ItemView[];
}

export interface PageView {
  id: number;
  code: string;
  status: ContentStatus;
  system: boolean;
  sortOrder: number;
  publishedAt?: string | null;
  ogImageId?: number | null;
  updatedAt?: string | null;
  translations: TranslationMap<PageTranslation>;
  sections: SectionView[];
}

export interface ServiceTranslation {
  slug?: string | null;
  title?: string | null;
  eyebrow?: string | null;
  summary?: string | null;
  lead?: string | null;
  imageAlt?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
}

export interface ServiceItemTranslation {
  title?: string | null;
  text?: string | null;
}

export type ServiceItemKind = "audience" | "offering" | "outcome" | "process";

export const SERVICE_KIND_LABEL: Record<ServiceItemKind, string> = {
  audience: "აუდიტორია",
  offering: "რას ვთავაზობთ",
  outcome: "შედეგი",
  process: "პროცესი",
};

export interface ServiceItemView {
  id: number;
  kind: ServiceItemKind;
  number?: string | null;
  sortOrder: number;
  translations: TranslationMap<ServiceItemTranslation>;
}

export interface ServiceView {
  id: number;
  code: string;
  number?: string | null;
  status: ContentStatus;
  sortOrder: number;
  publishedAt?: string | null;
  imageId?: number | null;
  updatedAt?: string | null;
  translations: TranslationMap<ServiceTranslation>;
  items: ServiceItemView[];
}

export interface TeamMemberTranslation {
  initials?: string | null;
  name?: string | null;
  role?: string | null;
  bio?: string | null;
  photoAlt?: string | null;
}

export interface ExpertiseTranslation {
  text?: string | null;
}

export interface ExpertiseView {
  id: number;
  sortOrder: number;
  translations: TranslationMap<ExpertiseTranslation>;
}

export interface TeamView {
  id: number;
  status: ContentStatus;
  sortOrder: number;
  publishedAt?: string | null;
  photoId?: number | null;
  linkedinUrl?: string | null;
  updatedAt?: string | null;
  translations: TranslationMap<TeamMemberTranslation>;
  expertise: ExpertiseView[];
}

export interface BlogPostTranslation {
  slug?: string | null;
  title?: string | null;
  excerpt?: string | null;
  bodyHtml?: string | null;
  pullQuote?: string | null;
  imageAlt?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
}

export interface BlogView {
  id: number;
  status: ContentStatus;
  featured: boolean;
  publishedAt?: string | null;
  categoryId?: number | null;
  authorId?: number | null;
  imageId?: number | null;
  updatedAt?: string | null;
  translations: TranslationMap<BlogPostTranslation>;
}

export interface BlogCategoryTranslation {
  slug?: string | null;
  name?: string | null;
}

export interface CategoryView {
  id: number;
  code: string;
  sortOrder: number;
  translations: TranslationMap<BlogCategoryTranslation>;
}

export interface NewsItemTranslation {
  slug?: string | null;
  title?: string | null;
  excerpt?: string | null;
  bodyHtml?: string | null;
  imageAlt?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
}

export interface NewsView {
  id: number;
  status: ContentStatus;
  featured: boolean;
  publishedOn?: string | null;
  newsTypeId?: number | null;
  imageId?: number | null;
  videoUrl?: string | null;
  videoDuration?: string | null;
  updatedAt?: string | null;
  translations: TranslationMap<NewsItemTranslation>;
}

export interface NewsTypeTranslation {
  name?: string | null;
}

export interface NewsTypeView {
  id: number;
  code: string;
  sortOrder: number;
  translations: TranslationMap<NewsTypeTranslation>;
}

export interface SettingView {
  id: number;
  key: string;
  locale?: string | null;
  value?: string | null;
  updatedAt?: string | null;
}

export interface SocialView {
  id: number;
  platform: string;
  url: string;
  sortOrder: number;
  active: boolean;
}

export interface RedirectView {
  id: number;
  fromPath: string;
  toPath: string;
  statusCode: number;
  active: boolean;
}

export interface UiView {
  id: number;
  scope: string;
  key: string;
  locale: string;
  value: string;
  updatedAt?: string | null;
}

export interface MediaTranslation {
  altText?: string | null;
  caption?: string | null;
}

export interface MediaView {
  id: number;
  fileName: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  width?: number | null;
  height?: number | null;
  createdAt?: string | null;
  translations: TranslationMap<MediaTranslation>;
}

export type ConsultationStatus = "new" | "confirmed" | "declined" | "completed" | "spam";
export type ContactStatus = "new" | "read" | "replied" | "archived";

export const CONSULTATION_STATUS_LABEL: Record<ConsultationStatus, string> = {
  new: "ახალი",
  confirmed: "დადასტურებული",
  declined: "უარი",
  completed: "დასრულებული",
  spam: "სპამი",
};

export const CONTACT_STATUS_LABEL: Record<ContactStatus, string> = {
  new: "ახალი",
  read: "წაკითხული",
  replied: "პასუხგაცემული",
  archived: "არქივი",
};

export interface ConsultationView {
  id: number;
  fullName: string;
  company?: string | null;
  email: string;
  phone?: string | null;
  serviceId?: number | null;
  serviceCode?: string | null;
  preferredDate?: string | null;
  preferredTime?: string | null;
  message?: string | null;
  localeCode?: string | null;
  status: ConsultationStatus;
  internalNote?: string | null;
  processedBy?: number | null;
  processedAt?: string | null;
  sourcePage?: string | null;
  createdAt: string;
}

export interface ContactView {
  id: number;
  name: string;
  email: string;
  company?: string | null;
  message?: string | null;
  localeCode?: string | null;
  status: ContactStatus;
  internalNote?: string | null;
  createdAt: string;
}

export interface CmsUserView {
  id: number;
  email: string;
  fullName: string;
  roleCode: string;
  active: boolean;
  lastLoginAt?: string | null;
  createdAt?: string | null;
}

export interface AuditView {
  id: number;
  userId?: number | null;
  userEmail?: string | null;
  action: string;
  entityType?: string | null;
  entityId?: number | null;
  details?: string | null;
  ipAddress?: string | null;
  createdAt: string;
}

export interface StatsView {
  pages: number;
  services: number;
  teamMembers: number;
  blogPosts: number;
  newsItems: number;
  mediaFiles: number;
  newConsultations: number;
  newContactMessages: number;
}

export type FormValues = Record<CmsLocale, Record<string, string>>;

export function blankForm(fields: readonly string[]): FormValues {
  const form = {} as FormValues;
  for (const locale of CMS_LOCALES) {
    form[locale] = Object.fromEntries(fields.map((field) => [field, ""]));
  }
  return form;
}

export function formFromTranslations<T extends object>(
  map: TranslationMap<T> | undefined,
  fields: readonly string[],
): FormValues {
  const form = blankForm(fields);
  if (!map) {
    return form;
  }
  for (const locale of CMS_LOCALES) {
    const source = (map[locale] ?? {}) as Record<string, unknown>;
    for (const field of fields) {
      const value = source[field];
      form[locale][field] = value === null || value === undefined ? "" : String(value);
    }
  }
  return form;
}

export function translationsFromForm(form: FormValues): TranslationMap<Record<string, string | null>> {
  const map: Partial<Record<CmsLocale, Record<string, string | null>>> = {};
  for (const locale of CMS_LOCALES) {
    const fields: Record<string, string | null> = {};
    for (const [key, raw] of Object.entries(form[locale] ?? {})) {
      fields[key] = raw.trim().length ? raw : null;
    }
    map[locale] = fields;
  }
  return map as TranslationMap<Record<string, string | null>>;
}

export function mediaSrc(url: string | null | undefined): string {
  if (!url) {
    return "";
  }
  if (/^https?:\/\//i.test(url)) {
    return url;
  }
  const base = (process.env.NEXT_PUBLIC_OPES_API_URL ?? "http://localhost:8080").replace(/\/+$/, "");
  return `${base}${url}`;
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) {
    return "—";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat("ka-GE", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Tbilisi",
  }).format(date);
}

export function formatDate(value: string | null | undefined): string {
  if (!value) {
    return "—";
  }
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat("ka-GE", { dateStyle: "medium", timeZone: "Asia/Tbilisi" }).format(date);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} ბ`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} კბ`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} მბ`;
}
