import { NextResponse, type NextRequest } from "next/server";
import {
  AT_COOKIE,
  RT_COOKIE,
  applyTokens,
  backendUrl,
  clearTokens,
  refreshTokens,
  type TokenResponse,
} from "@/lib/cms/server";

const ALLOWED_ROOTS = new Set([
  "pages",
  "services",
  "team",
  "blog",
  "news",
  "categories",
  "news-types",
  "site-settings",
  "social-links",
  "redirects",
  "ui-translations",
  "media",
  "inbox",
  "users",
  "audit",
  "stats",
]);

type Context = { params: Promise<{ path: string[] }> };

function isAllowed(segments: string[]): boolean {
  if (segments[0] !== "admin" || segments.length < 2) {
    return false;
  }
  if (!segments.every((segment) => /^[A-Za-z0-9-]+$/.test(segment))) {
    return false;
  }
  if (segments[1] === "auth") {
    return segments.length === 3 && (segments[2] === "me" || segments[2] === "password");
  }
  return ALLOWED_ROOTS.has(segments[1]);
}

async function handle(request: NextRequest, context: Context): Promise<NextResponse> {
  const { path } = await context.params;
  if (!isAllowed(path)) {
    return NextResponse.json({ detail: "უცნობი მისამართი" }, { status: 404 });
  }

  const search = request.nextUrl.search;
  const target = `${backendUrl()}/api/${path.join("/")}${search}`;
  const method = request.method;
  const body = ["GET", "HEAD"].includes(method) ? undefined : await request.arrayBuffer();
  const contentType = request.headers.get("content-type") ?? undefined;

  let accessToken = request.cookies.get(AT_COOKIE)?.value;
  const refreshToken = request.cookies.get(RT_COOKIE)?.value;
  let rotated: TokenResponse | null = null;

  const send = (token: string | undefined) =>
    fetch(target, {
      method,
      headers: {
        Accept: "application/json",
        ...(contentType ? { "Content-Type": contentType } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body,
      cache: "no-store",
    });

  let upstream: Response;
  try {
    upstream = await send(accessToken);
    if (upstream.status === 401 && refreshToken) {
      const tokens = await refreshTokens(refreshToken);
      if (tokens) {
        rotated = tokens;
        accessToken = tokens.accessToken;
        upstream = await send(accessToken);
      }
    }
  } catch {
    return NextResponse.json(
      { detail: "სერვერთან კავშირი ვერ დამყარდა. შეამოწმეთ, რომ backend მუშაობს" },
      { status: 502 },
    );
  }

  const payload = upstream.status === 204 ? null : await upstream.arrayBuffer();
  const response = new NextResponse(payload, {
    status: upstream.status,
    headers: {
      "Content-Type": upstream.headers.get("content-type") ?? "application/json",
      "Cache-Control": "no-store",
    },
  });

  if (rotated) {
    applyTokens(response, rotated);
  } else if (upstream.status === 401) {
    clearTokens(response);
  }
  return response;
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const PATCH = handle;
export const DELETE = handle;
