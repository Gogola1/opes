import type { Metadata } from "next";
import "../globals.css";
import { ToastProvider } from "@/components/cms/Toast";

export const metadata: Metadata = {
  title: "OPES — მართვის პანელი",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ka">
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
