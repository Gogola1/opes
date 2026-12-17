"use client";

import { useState } from "react";
import { useToast } from "@/components/cms/Toast";
import {
  Button,
  Card,
  ErrorBlock,
  Field,
  Input,
  LoadingBlock,
  Modal,
  PageHeader,
  Pill,
  Select,
  Td,
  Th,
} from "@/components/cms/ui";
import { cms, errorMessage, useCms } from "@/lib/cms/client";
import { formatDateTime, type CmsUserView } from "@/lib/cms/types";

const ROLE_LABEL: Record<string, string> = {
  admin: "ადმინისტრატორი",
  editor: "რედაქტორი",
};

type Dialog =
  | { kind: "create"; fullName: string; email: string; roleCode: string; password: string; confirm: string }
  | { kind: "edit"; user: CmsUserView; fullName: string; roleCode: string; active: boolean }
  | { kind: "password"; user: CmsUserView; password: string; confirm: string };

export default function UsersPage() {
  const toast = useToast();
  const { data, loading, error, reload } = useCms<CmsUserView[]>("admin/users");
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit() {
    if (!dialog) return;
    setSaving(true);
    try {
      if (dialog.kind === "create") {
        if (!dialog.fullName.trim() || !dialog.email.trim()) {
          toast.error("შეავსეთ სახელი და ელფოსტა");
          return;
        }
        if (dialog.password.length < 10) {
          toast.error("პაროლი უნდა შედგებოდეს მინიმუმ 10 სიმბოლოსგან");
          return;
        }
        if (dialog.password !== dialog.confirm) {
          toast.error("პაროლები არ ემთხვევა");
          return;
        }
        await cms("admin/users", {
          method: "POST",
          body: {
            email: dialog.email.trim(),
            fullName: dialog.fullName.trim(),
            roleCode: dialog.roleCode,
            password: dialog.password,
          },
        });
        toast.success("მომხმარებელი შეიქმნა");
      } else if (dialog.kind === "edit") {
        if (!dialog.fullName.trim()) {
          toast.error("შეავსეთ სახელი");
          return;
        }
        await cms(`admin/users/${dialog.user.id}`, {
          method: "PUT",
          body: {
            fullName: dialog.fullName.trim(),
            roleCode: dialog.roleCode,
            active: dialog.active,
          },
        });
        toast.success("მომხმარებელი განახლდა");
      } else {
        if (dialog.password.length < 10) {
          toast.error("პაროლი უნდა შედგებოდეს მინიმუმ 10 სიმბოლოსგან");
          return;
        }
        if (dialog.password !== dialog.confirm) {
          toast.error("პაროლები არ ემთხვევა");
          return;
        }
        await cms(`admin/users/${dialog.user.id}/password`, {
          method: "PUT",
          body: { password: dialog.password },
        });
        toast.success("პაროლი შეიცვალა. მომხმარებელს მოუწევს ხელახლა შესვლა.");
      }
      setDialog(null);
      reload();
    } catch (cause) {
      toast.error(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <PageHeader
        title="მომხმარებლები"
        description="პანელზე შემსვლელი ანგარიშები. მხოლოდ ადმინისტრატორს აქვს წვდომა."
        actions={
          <Button
            variant="brass"
            onClick={() =>
              setDialog({ kind: "create", fullName: "", email: "", roleCode: "editor", password: "", confirm: "" })
            }
          >
            + მომხმარებელი
          </Button>
        }
      />

      {loading ? <LoadingBlock /> : null}
      {error ? <ErrorBlock message={error} onRetry={reload} /> : null}

      {data ? (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse">
              <thead className="border-b border-line bg-paper/60">
                <tr>
                  <Th>სახელი</Th>
                  <Th>ელფოსტა</Th>
                  <Th>როლი</Th>
                  <Th>სტატუსი</Th>
                  <Th>ბოლო შესვლა</Th>
                  <Th className="text-right">მოქმედება</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map((user) => (
                  <tr key={user.id} className="hover:bg-paper/50">
                    <Td className="font-medium text-ink">{user.fullName}</Td>
                    <Td className="text-[12px]">{user.email}</Td>
                    <Td>
                      <Pill tone={user.roleCode === "admin" ? "brass" : "neutral"}>
                        {ROLE_LABEL[user.roleCode] ?? user.roleCode}
                      </Pill>
                    </Td>
                    <Td>
                      <Pill tone={user.active ? "info" : "neutral"}>{user.active ? "აქტიური" : "გამორთული"}</Pill>
                    </Td>
                    <Td className="text-[12px] text-muted">
                      {user.lastLoginAt ? formatDateTime(user.lastLoginAt) : "—"}
                    </Td>
                    <Td className="text-right">
                      <span className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          className="text-[12px] font-medium text-brass-deep hover:underline"
                          onClick={() =>
                            setDialog({
                              kind: "edit",
                              user,
                              fullName: user.fullName,
                              roleCode: user.roleCode,
                              active: user.active,
                            })
                          }
                        >
                          რედაქტირება
                        </button>
                        <button
                          type="button"
                          className="text-[12px] text-graphite hover:underline"
                          onClick={() => setDialog({ kind: "password", user, password: "", confirm: "" })}
                        >
                          პაროლი
                        </button>
                      </span>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : null}

      <Modal
        open={dialog !== null}
        title={
          dialog?.kind === "create"
            ? "ახალი მომხმარებელი"
            : dialog?.kind === "edit"
              ? "მომხმარებლის რედაქტირება"
              : "პაროლის შეცვლა"
        }
        onClose={() => setDialog(null)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDialog(null)} disabled={saving}>
              გაუქმება
            </Button>
            <Button onClick={submit} loading={saving}>
              შენახვა
            </Button>
          </>
        }
      >
        {dialog?.kind === "create" ? (
          <div className="space-y-4">
            <Field label="სრული სახელი" required>
              <Input
                value={dialog.fullName}
                onChange={(event) => setDialog({ ...dialog, fullName: event.target.value })}
              />
            </Field>
            <Field label="ელფოსტა" required>
              <Input
                type="email"
                value={dialog.email}
                onChange={(event) => setDialog({ ...dialog, email: event.target.value })}
              />
            </Field>
            <Field label="როლი">
              <Select
                value={dialog.roleCode}
                onChange={(event) => setDialog({ ...dialog, roleCode: event.target.value })}
              >
                <option value="editor">რედაქტორი</option>
                <option value="admin">ადმინისტრატორი</option>
              </Select>
            </Field>
            <Field label="პაროლი" required hint="მინიმუმ 10 სიმბოლო">
              <Input
                type="password"
                value={dialog.password}
                onChange={(event) => setDialog({ ...dialog, password: event.target.value })}
                autoComplete="new-password"
              />
            </Field>
            <Field label="პაროლის გამეორება" required>
              <Input
                type="password"
                value={dialog.confirm}
                onChange={(event) => setDialog({ ...dialog, confirm: event.target.value })}
                autoComplete="new-password"
              />
            </Field>
          </div>
        ) : null}

        {dialog?.kind === "edit" ? (
          <div className="space-y-4">
            <p className="text-[12px] text-muted">{dialog.user.email}</p>
            <Field label="სრული სახელი" required>
              <Input
                value={dialog.fullName}
                onChange={(event) => setDialog({ ...dialog, fullName: event.target.value })}
              />
            </Field>
            <Field label="როლი">
              <Select
                value={dialog.roleCode}
                onChange={(event) => setDialog({ ...dialog, roleCode: event.target.value })}
              >
                <option value="editor">რედაქტორი</option>
                <option value="admin">ადმინისტრატორი</option>
              </Select>
            </Field>
            <label className="flex items-center gap-2 text-[13px] text-ink">
              <input
                type="checkbox"
                checked={dialog.active}
                onChange={(event) => setDialog({ ...dialog, active: event.target.checked })}
                className="size-4 accent-[var(--brass-deep)]"
              />
              აქტიური (გამორთვისას მომხმარებელი დაუყოვნებლივ გავა სისტემიდან)
            </label>
          </div>
        ) : null}

        {dialog?.kind === "password" ? (
          <div className="space-y-4">
            <p className="text-[12px] text-muted">{dialog.user.email}</p>
            <Field label="ახალი პაროლი" required hint="მინიმუმ 10 სიმბოლო">
              <Input
                type="password"
                value={dialog.password}
                onChange={(event) => setDialog({ ...dialog, password: event.target.value })}
                autoComplete="new-password"
              />
            </Field>
            <Field label="პაროლის გამეორება" required>
              <Input
                type="password"
                value={dialog.confirm}
                onChange={(event) => setDialog({ ...dialog, confirm: event.target.value })}
                autoComplete="new-password"
              />
            </Field>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
