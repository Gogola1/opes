import { NextResponse } from "next/server";

export const AT_COOKIE = "opes_cms_at";
export const RT_COOKIE = "opes_cms_rt";

const COOKIE_MAX_AGE = 14 * 24 * 60 * 60;

export interface CmsUser {
  id: number;
  email: string;
  fullName: string;
  role: string;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresInSeconds: number;
  user: CmsUser;
}

export function backendUrl(): string {
  return (process.env.OPES_API_URL ?? "http://localhost:8080").replace(/\/+$/, "");
}

export function applyTokens(response: NextResponse, tokens: TokenResponse) {
  const secure = process.env.NODE_ENV === "production";
  response.cookies.set(AT_COOKIE, tokens.accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
  response.cookies.set(RT_COOKIE, tokens.refreshToken, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

export function clearTokens(response: NextResponse) {
  response.cookies.set(AT_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  response.cookies.set(RT_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
}

export async function refreshTokens(refreshToken: string): Promise<TokenResponse | null> {
  try {
    const upstream = await fetch(`${backendUrl()}/api/admin/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    });
    if (!upstream.ok) {
      return null;
    }
    return (await upstream.json()) as TokenResponse;
  } catch {
    return null;
  }
}

export async function callBackend(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  return fetch(`${backendUrl()}${path}`, { ...init, cache: "no-store" });
}
