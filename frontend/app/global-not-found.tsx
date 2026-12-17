import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "404 — OPES",
  description: "The page you are looking for does not exist.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col bg-paper text-ink antialiased">
        <main className="shell flex flex-1 flex-col items-center justify-center py-24 text-center">
          <p className="eyebrow text-brass-deep">404</p>
          <h1 className="mt-6 font-serif text-4xl font-medium">Page not found</h1>
          <p className="mt-4 text-muted">The page you are looking for has moved or does not exist.</p>
          <Link
            href="/en"
            className="mt-10 inline-flex bg-ink px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-paper"
          >
            Back to Home
          </Link>
        </main>
      </body>
    </html>
  );
}
