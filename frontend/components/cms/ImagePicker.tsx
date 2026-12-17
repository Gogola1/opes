"use client";

import { useEffect, useRef, useState } from "react";
import { cms, errorMessage, useCms } from "@/lib/cms/client";
import { mediaSrc, type MediaView, type PageResponse } from "@/lib/cms/types";
import { Button, EmptyState, LoadingBlock, Modal, cn } from "@/components/cms/ui";
import { useToast } from "@/components/cms/Toast";

export function ImagePicker({
  value,
  onChange,
  label = "სურათი",
}: {
  value: number | null | undefined;
  onChange: (id: number | null) => void;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const toast = useToast();

  const list = useCms<PageResponse<MediaView>>(open ? `admin/media?page=${page}&size=48` : null);
  const [selected, setSelected] = useState<MediaView | null>(null);

  useEffect(() => {
    if (!value) {
      setSelected(null);
      return;
    }
    const found = list.data?.items.find((item) => item.id === value);
    if (found) {
      setSelected(found);
    }
  }, [value, list.data]);

  async function handleUpload(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const created = await cms<MediaView>("admin/media", { method: "POST", body: form });
      toast.success("სურათი აიტვირთა");
      onChange(created.id);
      setSelected(created);
      list.reload();
      setOpen(false);
    } catch (cause) {
      toast.error(errorMessage(cause));
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div>
      <span className="mb-1 block text-[13px] font-medium text-ink">{label}</span>
      <div className="flex items-start gap-3">
        <div className="flex h-24 w-36 items-center justify-center overflow-hidden rounded-md border border-line bg-paper-deep">
          {value ? (
            selected ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={mediaSrc(selected.url)} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="text-[11px] text-muted">#{value}</span>
            )
          ) : (
            <span className="text-[11px] text-muted">სურათი არჩეული არ არის</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <Button type="button" variant="secondary" size="sm" onClick={() => setOpen(true)}>
            {value ? "შეცვლა" : "არჩევა"}
          </Button>
          {value ? (
            <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null)}>
              მოცილება
            </Button>
          ) : null}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            loading={uploading}
            onClick={() => fileRef.current?.click()}
          >
            ატვირთვა
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="hidden"
            onChange={(event) => handleUpload(event.target.files?.[0])}
          />
        </div>
      </div>

      <Modal open={open} title="მედია-ბიბლიოთეკა" onClose={() => setOpen(false)} wide>
        {list.loading ? (
          <LoadingBlock />
        ) : list.error ? (
          <p className="text-sm text-red-700">{list.error}</p>
        ) : !list.data || list.data.items.length === 0 ? (
          <EmptyState
            title="ბიბლიოთეკა ცარიელია"
            description="ატვირთეთ პირველი სურათი ღილაკით „ატვირთვა“."
          />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {list.data.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onChange(item.id);
                    setSelected(item);
                    setOpen(false);
                  }}
                  className={cn(
                    "group overflow-hidden rounded-md border bg-white text-left transition-colors",
                    value === item.id ? "border-brass-deep ring-2 ring-brass/40" : "border-line hover:border-line-strong",
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mediaSrc(item.url)} alt="" className="h-24 w-full object-cover" />
                  <span className="block truncate px-2 py-1 text-[11px] text-muted">{item.fileName}</span>
                </button>
              ))}
            </div>
            {list.data.totalPages > 1 ? (
              <div className="mt-4 flex items-center justify-between">
                <Button variant="secondary" size="sm" disabled={page <= 0} onClick={() => setPage((p) => p - 1)}>
                  წინა
                </Button>
                <span className="text-[12px] text-muted">
                  {page + 1} / {list.data.totalPages}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page >= list.data.totalPages - 1}
                  onClick={() => setPage((p) => p + 1)}
                >
                  შემდეგი
                </Button>
              </div>
            ) : null}
          </>
        )}
      </Modal>
    </div>
  );
}
