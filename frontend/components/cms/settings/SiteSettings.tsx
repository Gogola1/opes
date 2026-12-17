"use client";

import { useEffect, useMemo, useState } from "react";
import { useToast } from "@/components/cms/Toast";
import {
  Button,
  Card,
  ErrorBlock,
  Field,
  Input,
  LoadingBlock,
  Select,
} from "@/components/cms/ui";
import { cms, errorMessage, useCms } from "@/lib/cms/client";
import { CMS_LOCALES, LOCALE_LABEL, type CmsLocale, type SettingView } from "@/lib/cms/types";

interface Row {
  key: string;
  locale: string | null;
  value: string;
}

const LOCALE_ORDER: Array<string | null> = [null, "ka", "en", "ru"];

function localeLabel(locale: string | null): string {
  if (!locale) return "საერთო";
  return LOCALE_LABEL[locale as CmsLocale] ?? locale;
}

export function SiteSettings() {
  const toast = useToast();
  const { data, loading, error, reload } = useCms<SettingView[]>("admin/site-settings");
  const [rows, setRows] = useState<Row[]>([]);
  const [snapshot, setSnapshot] = useState("");
  const [saving, setSaving] = useState(false);
  const [newKey, setNewKey] = useState("");
  const [newLocale, setNewLocale] = useState("");

  useEffect(() => {
    if (!data) return;
    const initial = data.map((row) => ({
      key: row.key,
      locale: row.locale && row.locale.trim() ? row.locale.trim() : null,
      value: row.value ?? "",
    }));
    setRows(initial);
    setSnapshot(JSON.stringify(initial));
  }, [data]);

  const grouped = useMemo(() => {
    const map = new Map<string, Row[]>();
    for (const row of rows) {
      const list = map.get(row.key) ?? [];
      list.push(row);
      map.set(row.key, list);
    }
    return Array.from(map.entries());
  }, [rows]);

  const dirty = snapshot !== "" && JSON.stringify(rows) !== snapshot;

  function setValue(index: number, value: string) {
    setRows((current) => current.map((row, position) => (position === index ? { ...row, value } : row)));
  }

  function addLocale(key: string, locale: string | null) {
    if (rows.some((row) => row.key === key && row.locale === locale)) return;
    setRows((current) => [...current, { key, locale, value: "" }]);
  }

  function addKey() {
    const key = newKey.trim();
    if (!key) {
      toast.error("შეავსეთ პარამეტრის გასაღები");
      return;
    }
    if (rows.some((row) => row.key === key)) {
      toast.error("ამ გასაღებით პარამეტრი უკვე არსებობს");
      return;
    }
    setRows((current) => [...current, { key, locale: newLocale || null, value: "" }]);
    setNewKey("");
    setNewLocale("");
  }

  async function save() {
    setSaving(true);
    try {
      await cms("admin/site-settings", {
        method: "PUT",
        body: { values: rows.map((row) => ({ key: row.key, locale: row.locale, value: row.value })) },
      });
      toast.success("პარამეტრები შენახულია");
      reload();
    } catch (cause) {
      toast.error(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <LoadingBlock />;
  if (error) return <ErrorBlock message={error} onRetry={reload} />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-muted">
          ცარიელი მნიშვნელობები ჩაიწერება როგორც ცარიელი ტექსტი. პარამეტრის წაშლა მხოლოდ ბაზის საშუალებით შეიძლება.
        </p>
        <Button onClick={save} loading={saving} disabled={!dirty}>
          ყველას შენახვა
        </Button>
      </div>

      {grouped.map(([key, list]) => {
        const missing = LOCALE_ORDER.filter(
          (locale) => !list.some((row) => row.locale === locale),
        );
        return (
          <Card key={key} className="p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-[12px] font-semibold text-ink">{key}</h3>
              <div className="flex items-center gap-1">
                {missing.length > 0 ? <span className="text-[11px] text-muted">დამატება:</span> : null}
                {missing.map((locale) => (
                  <button
                    key={locale ?? "global"}
                    type="button"
                    onClick={() => addLocale(key, locale)}
                    className="rounded border border-line px-1.5 py-0.5 text-[11px] text-graphite hover:border-line-strong hover:bg-paper"
                  >
                    {localeLabel(locale)}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              {list.map((row) => {
                const index = rows.indexOf(row);
                return (
                  <div key={`${row.key}-${row.locale ?? "global"}`} className="flex items-center gap-3">
                    <span className="w-20 shrink-0 text-[11px] uppercase tracking-wide text-muted">
                      {localeLabel(row.locale)}
                    </span>
                    <Input value={row.value} onChange={(event) => setValue(index, event.target.value)} />
                  </div>
                );
              })}
            </div>
          </Card>
        );
      })}

      <Card className="p-4">
        <h3 className="mb-3 text-sm font-semibold text-ink">ახალი პარამეტრი</h3>
        <div className="grid grid-cols-1 items-end gap-3 md:grid-cols-4">
          <Field label="გასაღები" hint="მაგ. contact.map_url">
            <Input value={newKey} onChange={(event) => setNewKey(event.target.value)} />
          </Field>
          <Field label="ენა">
            <Select value={newLocale} onChange={(event) => setNewLocale(event.target.value)}>
              <option value="">საერთო</option>
              {CMS_LOCALES.map((locale) => (
                <option key={locale} value={locale}>
                  {LOCALE_LABEL[locale]}
                </option>
              ))}
            </Select>
          </Field>
          <Button variant="secondary" onClick={addKey}>
            სიაში დამატება
          </Button>
        </div>
      </Card>
    </div>
  );
}
