import { NextResponse, type NextRequest } from "next/server";
import { applyTokens, backendUrl, type CmsUser, type TokenResponse } from "@/lib/cms/server";

export async function POST(request: NextRequest) {
  let email = "";
  let password = "";
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    email = body.email?.trim() ?? "";
    password = body.password ?? "";
  } catch {
    return NextResponse.json({ detail: "მონაცემები არასწორია" }, { status: 400 });
  }
  if (!email || !password) {
    return NextResponse.json({ detail: "შეავსეთ ელფოსტა და პაროლი" }, { status: 400 });
  }

  try {
    const upstream = await fetch(`${backendUrl()}/api/admin/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
    if (!upstream.ok) {
      const detail =
        upstream.status === 401
          ? "ელფოსტა ან პაროლი არასწორია"
          : "შესვლა ვერ მოხერხდა. სცადეთ მოგვიანებით";
      return NextResponse.json({ detail }, { status: upstream.status === 401 ? 401 : 502 });
    }
    const tokens = (await upstream.json()) as TokenResponse;
    const response = NextResponse.json({ user: tokens.user satisfies CmsUser });
    applyTokens(response, tokens);
    return response;
  } catch {
    return NextResponse.json(
      { detail: "სერვერთან კავშირი ვერ დამყარდა. შეამოწმეთ, რომ backend მუშაობს" },
      { status: 502 },
    );
  }
}
