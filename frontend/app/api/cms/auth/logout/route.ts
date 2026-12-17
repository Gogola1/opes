import { NextResponse, type NextRequest } from "next/server";
import { RT_COOKIE, backendUrl, clearTokens } from "@/lib/cms/server";

export async function POST(request: NextRequest) {
  const refreshToken = request.cookies.get(RT_COOKIE)?.value;
  if (refreshToken) {
    try {
      await fetch(`${backendUrl()}/api/admin/auth/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
        cache: "no-store",
      });
    } catch {
      // cookie is cleared regardless; the backend will expire the token itself
    }
  }
  const response = new NextResponse(null, { status: 204 });
  clearTokens(response);
  return response;
}
