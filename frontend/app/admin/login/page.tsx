"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { LogoMark } from "@/components/brand/LogoMark";
import { Button, Field, Input } from "@/components/cms/ui";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    fetch("/api/cms/admin/auth/me", { credentials: "same-origin" })
      .then((response) => {
        if (response.ok) {
          router.replace("/admin");
        }
      })
      .catch(() => undefined)
      .finally(() => setChecking(false));
  }, [router]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const response = await fetch("/api/cms/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "same-origin",
      });
      const payload = (await response.json().catch(() => null)) as { detail?: string } | null;
      if (!response.ok) {
        setError(payload?.detail ?? "შესვლა ვერ მოხერხდა");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("სერვერთან კავშირი ვერ დამყარდა");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-ink px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center gap-3 text-paper">
          <LogoMark className="size-10" />
          <div>
            <p className="text-sm font-semibold tracking-[0.2em]">OPES</p>
            <p className="text-[11px] text-paper/60">მართვის პანელი</p>
          </div>
        </div>

        <div className="rounded-lg bg-surface p-6 shadow-2xl">
          <h1 className="text-lg font-semibold text-ink">შესვლა</h1>
          <p className="mt-1 text-[13px] text-muted">
            შეიყვანეთ ადმინისტრატორის ან რედაქტორის მონაცემები.
          </p>

          {checking ? (
            <p className="mt-6 text-[12px] text-muted">შემოწმება…</p>
          ) : (
            <form className="mt-5 space-y-4" onSubmit={submit}>
              <Field label="ელფოსტა" required>
                <Input
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoFocus
                />
              </Field>
              <Field label="პაროლი" required>
                <Input
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </Field>
              {error ? (
                <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-[12px] text-red-800" role="alert">
                  {error}
                </p>
              ) : null}
              <Button type="submit" className="w-full" loading={loading}>
                შესვლა
              </Button>
            </form>
          )}
        </div>

        <p className="mt-4 text-center text-[11px] text-paper/40">
          OPES — შიდა მართვის გვერდი. წვდომა მხოლოდ ავტორიზებულ პირებს.
        </p>
      </div>
    </div>
  );
}
