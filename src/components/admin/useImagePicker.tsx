"use client";
import { useRef, useState } from "react";
import { processImage, uploadImage, type CropArea } from "@/lib/image-client";
import { CropDialog, type AspectOption } from "./CropDialog";
import { toast } from "./toast";

/** Selector de archivo + recorte + compresión WebP + subida. */
export function useImagePicker({
  folder,
  aspects,
  maxSide,
  onUploaded,
}: {
  folder: string;
  aspects?: AspectOption[];
  maxSide?: number;
  onUploaded: (path: string) => void | Promise<void>;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const close = () => {
    if (src) URL.revokeObjectURL(src);
    setSrc(null);
    if (input.current) input.current.value = "";
  };

  const confirm = async (area: CropArea) => {
    if (!src) return;
    setBusy(true);
    try {
      const { blob, ext } = await processImage(src, area, maxSide);
      const path = await uploadImage(blob, ext, folder);
      await onUploaded(path);
      close();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(false);
    }
  };

  const element = (
    <>
      <input
        ref={input}
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          if (f.size > 25 * 1024 * 1024) return toast("La imagen pesa más de 25 MB", "error");
          setSrc(URL.createObjectURL(f));
        }}
      />
      {src && <CropDialog src={src} aspects={aspects} onCancel={close} onConfirm={confirm} busy={busy} />}
    </>
  );

  return { open: () => input.current?.click(), element, busy };
}
