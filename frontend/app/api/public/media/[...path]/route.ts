import { callBackend } from "@/lib/cms/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const upstream = await callBackend(`/media/${path.map(encodeURIComponent).join("/")}`);
  if (!upstream.ok) return new Response("Not found", { status: upstream.status });
  const headers = new Headers();
  const contentType = upstream.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const cacheControl = upstream.headers.get("cache-control");
  if (cacheControl) headers.set("cache-control", cacheControl);
  return new Response(await upstream.arrayBuffer(), { headers });
}
