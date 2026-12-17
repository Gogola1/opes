import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { CmsShell } from "@/components/cms/Shell";
import { AT_COOKIE, RT_COOKIE } from "@/lib/cms/server";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  if (!jar.get(AT_COOKIE) && !jar.get(RT_COOKIE)) {
    redirect("/admin/login");
  }
  return <CmsShell>{children}</CmsShell>;
}
