"use client";

import { useMemo, useState } from "react";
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
  PageHeader,
  Pill,
  Select,
} from "@/components/cms/ui";
import { cms, errorMessage, useCms } from "@/lib/cms/client";
import { CMS_LOCALES, LOCALE_LABEL, type CmsLocale, type UiView } from "@/lib/cms/types";

interface Group {
  groupKey: string;
  scope: string;
  key: string;
  rows: Partial<Record<CmsLocale, UiView>>;
}

type Edits = Partial<Record<CmsLocale, string>>;

function buildGroups(rows: UiView[]): Group[] {
  const map = new Map<string, Group>();
  for (const row of rows) {
    const groupKey = `${row.scope}::${row.key}`;
    let group = map.get(groupKey);
    if (!group) {
      group = { groupKey, scope: row.scope, key: row.key, rows: {} };
      map.set(groupKey, group);
    }
    if ((CMS_LOCALES as readonly string[]).includes(row.locale)) {
      group.rows[row.locale as CmsLocale] = row;
    }
  }
  return Array.from(map.values()).sort(
    (a, b) => a.scope.localeCompare(b.scope) || a.key.localeCompare(b.key),
  );
}

export default function TranslationsPage() {
  const toast = useToast();
  const { data, loading, error, reload } = useCms<UiView[]>("admin/ui-translations");
  const [search, setSearch] = useState("");
  const [scope, setScope] = useState("all");
  const [missing, setMissing] = useState("all");
  const [edits, setEdits] = useState<Record<string, Edits>>({});
  const [savingGroup, setSavingGroup] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<UiView | null>(null);
  const [deleting, setDeleting] = useState(false);

  const groups = useMemo(() => buildGroups(data ?? []), [data]);
  const scopes = useMemo(
    () => Array.from(new Set(groups.map((group) => group.scope))).sort(),
    [groups],
  );

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return groups.filter((group) => {
      if (scope !== "all" && group.scope !== scope) return false;
      if (missing !== "all" && group.rows[missing as CmsLocale]) return false;
      if (!needle) return true;
      if (group.key.toLowerCase().includes(needle) || group.scope.toLowerCase().includes(needle)) return true;
      return Object.values(group.rows).some((row) => row?.value?.toLowerCase().includes(needle));
    });
  }, [groups, search, scope, missing]);

  const incompleteCount = useMemo(
    () => groups.filter((group) => CMS_LOCALES.some((locale) => !group.rows[locale])).length,
    [groups],
  );

  function currentValue(group: Group, locale: CmsLocale): string {
    return group.rows[locale]?.value ?? "";
  }

  function draftValue(group: Group, locale: CmsLocale): string {
    const edited = edits[group.groupKey]?.[locale];
    return edited === undefined ? currentValue(group, locale) : edited;
  }

  function setDraft(group: Group, locale: CmsLocale, value: string) {
    setEdits((previous) => ({
      ...previous,
      [group.groupKey]: { ...previous[group.groupKey], [locale]: value },
    }));
  }

  function isDirty(group: Group): boolean {
    const groupEdits = edits[group.groupKey];
    if (!groupEdits) return false;
    return CMS_LOCALES.some((locale) => {
      const edited = groupEdits[locale];
      return edited !== undefined && edited !== currentValue(group, locale);
    });
  }

  async function saveGroup(group: Group) {
    const groupEdits = edits[group.groupKey] ?? {};
    const changes = CMS_LOCALES.map((locale) => ({ locale, value: groupEdits[locale] })).filter(
      (entry): entry is { locale: CmsLocale; value: string } =>
        entry.value !== undefined &&
        entry.value !== currentValue(group, entry.locale),
    );
    if (changes.length === 0) {
      setEdits((previous) => {
        const next = { ...previous };
        delete next[group.groupKey];
        return next;
      });
      return;
    }
    const blank = changes.find((change) => !change.value.trim());
    if (blank) {
      toast.error(`ცარიელი ${LOCALE_LABEL[blank.locale]} ტექსტი ვერ შეინახება. გამოიყენეთ წაშლა.`);
      return;
    }
    setSavingGroup(group.groupKey);
    try {
      for (const change of changes) {
        await cms("admin/ui-translations", {
          method: "PUT",
          body: {
            scope: group.scope,
            key: group.key,
            locale: change.locale,
            value: change.value.trim(),
          },
        });
      }
      toast.success("ტექსტები შენახულია");
      setEdits((previous) => {
        const next = { ...previous };
        delete next[group.groupKey];
        return next;
      });
      reload();
    } catch (cause) {
      toast.error(errorMessage(cause));
    } finally {
      setSavingGroup(null);
    }
  }

  async function removeTranslation() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await cms(`admin/ui-translations/${deleteTarget.id}`, { method: "DELETE" });
      toast.success("თარგმანი წაიშალა");
      setDeleteTarget(null);
      setEdits((previous) => {
        const next = { ...previous };
        delete next[`${deleteTarget.scope}::${deleteTarget.key}`];
        return next;
      });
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
    <>
      <PageHeader
        title="ინტერფეისის ტექსტები"
        description="საიტის ღილაკები, სათაურები და წარწერები სამ ენაზე. ცვლილება ჩანს მხოლოდ ინტეგრაციის შემდეგ."
        actions={
          <Pill tone={incompleteCount > 0 ? "danger" : "brass"}>
            {incompleteCount > 0 ? `${incompleteCount} არასრული` : "ყველა სრულია"}
          </Pill>
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <Field label="ძებნა">
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="key ან ტექსტი…"
          />
        </Field>
        <Field label="გვერდი / ჯგუფი">
          <Select value={scope} onChange={(event) => setScope(event.target.value)}>
            <option value="all">ყველა</option>
            {scopes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="სტატუსი">
          <Select value={missing} onChange={(event) => setMissing(event.target.value)}>
            <option value="all">ყველა</option>
            <option value="ka">მხოლოდ ქართულის გარეშე</option>
            <option value="en">მხოლოდ ინგლისურის გარეშე</option>
            <option value="ru">მხოლოდ რუსულის გარეშე</option>
          </Select>
        </Field>
      </div>

      <p className="mb-3 text-[12px] text-muted">ნაჩვენებია {filtered.length} ჩანაწერი</p>

      {filtered.length === 0 ? (
        <EmptyState title="ტექსტები ვერ მოიძებნა" description="შეცვალეთ ძებნის ან ფილტრის პარამეტრები." />
      ) : (
        <Card className="divide-y divide-line">
          {filtered.map((group) => (
            <div key={group.groupKey} className="grid gap-3 px-4 py-3 lg:grid-cols-[minmax(180px,1fr)_1fr_1fr_1fr_auto]">
              <div className="min-w-0">
                <p className="truncate font-mono text-[12px] font-medium text-ink" title={group.key}>
                  {group.key}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted">
                  {group.scope}
                  {CMS_LOCALES.map((locale) => (
                    <span
                      key={locale}
                      title={`${LOCALE_LABEL[locale]}: ${group.rows[locale] ? "თარგმანი არსებობს" : "თარგმანი აკლია"}`}
                      className={
                        group.rows[locale]
                          ? "inline-block size-1.5 rounded-full bg-brass-deep"
                          : "inline-block size-1.5 rounded-full bg-line-strong"
                      }
                    />
                  ))}
                </p>
              </div>
              {CMS_LOCALES.map((locale) => (
                <div key={locale} className="flex items-start gap-1">
                  <div className="min-w-0 flex-1">
                    <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted lg:hidden">
                      {LOCALE_LABEL[locale]}
                    </p>
                    <Input
                      value={draftValue(group, locale)}
                      onChange={(event) => setDraft(group, locale, event.target.value)}
                      placeholder={group.rows[locale] ? "" : "—"}
                      className={
                        draftValue(group, locale) !== currentValue(group, locale)
                          ? "border-brass bg-brass/5"
                          : ""
                      }
                    />
                  </div>
                  {group.rows[locale] ? (
                    <button
                      type="button"
                      title="თარგმანის წაშლა"
                      onClick={() => setDeleteTarget(group.rows[locale] ?? null)}
                      className="mt-0.5 rounded p-1 text-[12px] text-muted hover:bg-red-50 hover:text-red-700"
                    >
                      ✕
                    </button>
                  ) : null}
                </div>
              ))}
              <div className="flex items-end justify-end lg:items-center">
                {isDirty(group) ? (
                  <Button
                    size="sm"
                    onClick={() => saveGroup(group)}
                    loading={savingGroup === group.groupKey}
                  >
                    შენახვა
                  </Button>
                ) : (
                  <span className="hidden text-[11px] text-muted lg:inline">—</span>
                )}
              </div>
            </div>
          ))}
        </Card>
      )}

      <ConfirmDialog
        open={deleteTarget !== null}
        title="თარგმანის წაშლა"
        description={
          deleteTarget
            ? `${LOCALE_LABEL[deleteTarget.locale as CmsLocale] ?? deleteTarget.locale}: „${deleteTarget.value}”`
            : undefined
        }
        onConfirm={removeTranslation}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </>
  );
}
