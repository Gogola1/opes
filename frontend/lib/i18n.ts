export const locales = ["en", "ka", "ru"] as const;

export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "English",
  ka: "ქართული",
  ru: "Русский",
};

export const localeShort: Record<Locale, string> = {
  en: "EN",
  ka: "KA",
  ru: "RU",
};

export const intlLocale: Record<Locale, string> = {
  en: "en-US",
  ka: "ka-GE",
  ru: "ru-RU",
};

const envDefault = process.env.NEXT_PUBLIC_DEFAULT_LOCALE;

export const DEFAULT_LOCALE: Locale =
  envDefault && (locales as readonly string[]).includes(envDefault)
    ? (envDefault as Locale)
    : "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
