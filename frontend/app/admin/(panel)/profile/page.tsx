"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/cms/Toast";
import { Button, Card, ErrorBlock, Field, Input, LoadingBlock, PageHeader } from "@/components/cms/ui";
import { cms, errorMessage, useCms } from "@/lib/cms/client";

interface Me {
  id: number;
  email: string;
  fullName: string;
  role: string;
}

export default function ProfilePage() {
  const toast = useToast();
  const router = useRouter();
  const { data, loading, error, reload } = useCms<Me>("admin/auth/me");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit() {
    if (!currentPassword) {
      toast.error("შეიყვანეთ მიმდინარე პაროლი");
      return;
    }
    if (newPassword.length < 10) {
      toast.error("ახალი პაროლი უნდა შედგებოდეს მინიმუმ 10 სიმბოლოსგან");
      return;
    }
    if (newPassword !== confirm) {
      toast.error("ახალი პაროლები არ ემთხვევა");
      return;
    }
    setSaving(true);
    try {
      await cms("admin/auth/password", {
        method: "POST",
        body: { currentPassword, newPassword },
      });
      toast.success("პაროლი შეიცვალა. ხელახლა შესვლისთვის გადამისამართება…");
      await cms("auth/logout", { method: "POST" }).catch(() => undefined);
      router.replace("/admin/login");
    } catch (cause) {
      toast.error(errorMessage(cause));
      setSaving(false);
    }
  }

  return (
    <>
      <PageHeader title="ჩემი პროფილი" description="ანგარიშის მონაცემები და პაროლის შეცვლა." />

      {loading ? <LoadingBlock /> : null}
      {error ? <ErrorBlock message={error} onRetry={reload} /> : null}

      {data ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-5">
            <h2 className="text-sm font-semibold text-ink">ანგარიში</h2>
            <dl className="mt-3 space-y-2 text-[13px]">
              <div>
                <dt className="text-[11px] uppercase tracking-wide text-muted">სახელი</dt>
                <dd className="text-graphite">{data.fullName}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide text-muted">ელფოსტა</dt>
                <dd className="text-graphite">{data.email}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide text-muted">როლი</dt>
                <dd className="text-graphite">{data.role === "admin" ? "ადმინისტრატორი" : "რედაქტორი"}</dd>
              </div>
            </dl>
          </Card>

          <Card className="p-5">
            <h2 className="text-sm font-semibold text-ink">პაროლის შეცვლა</h2>
            <div className="mt-3 space-y-3">
              <Field label="მიმდინარე პაროლი" required>
                <Input
                  type="password"
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  autoComplete="current-password"
                />
              </Field>
              <Field label="ახალი პაროლი" required hint="მინიმუმ 10 სიმბოლო">
                <Input
                  type="password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  autoComplete="new-password"
                />
              </Field>
              <Field label="ახალი პაროლის გამეორება" required>
                <Input
                  type="password"
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                  autoComplete="new-password"
                />
              </Field>
              <p className="text-[11px] text-muted">
                პაროლის შეცვლის შემდეგ სისტემა გასახლებთ და ხელახლა უნდა შეხვიდეთ.
              </p>
              <Button onClick={submit} loading={saving}>
                პაროლის შეცვლა
              </Button>
            </div>
          </Card>
        </div>
      ) : null}
    </>
  );
}
