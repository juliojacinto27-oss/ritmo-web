"use client";
import { mediaUrl } from "@/lib/env";
import { removeMedia } from "@/app/admin/actions";
import { Icon } from "@/components/site/Icon";
import { ASPECTS } from "./CropDialog";
import { useImagePicker } from "./useImagePicker";

/** Una sola imagen (por ejemplo, la foto de un testimonio). */
export function ImageField({
  value,
  onChange,
  folder,
  label,
  round,
}: {
  value: string | null;
  onChange: (path: string | null) => void;
  folder: string;
  label: string;
  round?: boolean;
}) {
  const picker = useImagePicker({
    folder,
    aspects: ASPECTS.square,
    maxSide: 600,
    onUploaded: (path) => {
      if (value) void removeMedia(value);
      onChange(path);
    },
  });
  const url = mediaUrl(value);
  return (
    <div>
      <span className="field-label">{label}</span>
      <div className="flex items-center gap-4">
        <div className={`grid size-20 shrink-0 place-items-center overflow-hidden bg-nube ${round ? "rounded-full" : "rounded-2xl"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {url ? <img src={url} alt="" className="size-full object-cover" /> : <Icon name="camera" className="size-7 text-pizarra" />}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={picker.open} className="btn-ghost min-h-10 px-4 text-sm">
            {url ? "Cambiar foto" : "Subir foto"}
          </button>
          {url && (
            <button type="button" onClick={() => onChange(null)} className="min-h-10 px-2 text-sm font-medium text-[#B42318]">
              Quitar
            </button>
          )}
        </div>
      </div>
      {picker.element}
    </div>
  );
}
