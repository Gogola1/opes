"use client";

import { useCallback, useEffect, useState } from "react";

export class CmsError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "CmsError";
    this.status = status;
  }
}

interface CmsRequest {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
}

function georgianMessage(status: number, detail: string | undefined): string {
  if (status === 403) {
    return "ამ მოქმედების უფლება არ გაქვთ";
  }
  if (status === 404) {
    return detail ?? "ჩანაწერი ვერ მოიძებნა";
  }
  if (status === 409) {
    return "შენახვა ვერ მოხერხდა: ჩანაწერი დაკავშირებულია სხვა მონაცემებთან";
  }
  if (status === 413) {
    return "ფაილი ძალიან დიდია (მაქსიმუმ 15 მბ)";
  }
  return detail ?? "მოთხოვნა ვერ შესრულდა";
}

export async function cms<T>(path: string, request: CmsRequest = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" };
  let body: BodyInit | undefined;
  if (request.body instanceof FormData) {
    body = request.body;
  } else if (request.body !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(request.body);
  }

  const response = await fetch(`/api/cms/${path}`, {
    method: request.method ?? "GET",
    headers,
    body,
    credentials: "same-origin",
  });

  if (response.status === 401) {
    if (typeof window !== "undefined" && !window.location.pathname.startsWith("/admin/login")) {
      window.location.href = "/admin/login";
    }
    throw new CmsError("სესია დასრულდა — გაიარეთ ავტორიზაცია", 401);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    const detail =
      payload && typeof payload === "object" && "detail" in payload
        ? String((payload as { detail?: unknown }).detail ?? "")
        : undefined;
    throw new CmsError(georgianMessage(response.status, detail || undefined), response.status);
  }

  return payload as T;
}

export function useCms<T>(path: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(path !== null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (path === null) {
      setData(null);
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    cms<T>(path)
      .then((result) => {
        if (active) setData(result);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "ჩატვირთვა ვერ მოხერხდა");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [path, version]);

  const reload = useCallback(() => setVersion((current) => current + 1), []);

  return { data, error, loading, reload };
}

export function errorMessage(cause: unknown): string {
  return cause instanceof Error ? cause.message : "დაფიქსირდა შეცდომა";
}
