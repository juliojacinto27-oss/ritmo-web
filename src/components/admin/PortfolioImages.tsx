"use client";
import { useEffect, useState, useTransition } from "react";
import { mediaUrl } from "@/lib/env";
import { addPortfolioImage, deleteRow, reorderRows, saveRow } from "@/app/admin/actions";
import { Icon } from "@/components/site/Icon";
import { SortableList } from "./SortableList";
import { toast } from "./toast";
import { useImagePicker } from "./useImagePicker";

export type ImgRow = { id: string; item_id: string; path: string; kind: string; alt: string };

const KINDS = [
  { value: "despues", label: "Después" },
  { value: "antes", label: "Antes" },
  { value: "movil", label: "Captura de celular" },
  { value: "escritorio", label: "Captura de computadora" },
  { value: "otra", label: "Otra" },
];

/** Galería de un caso: subir (con recorte y WebP), reordenar arrastrando, tipo y texto alternativo. */
export function PortfolioImages({ itemId, images, title }: { itemId: string; images: ImgRow[]; title: string }) {
  const [items, setItems] = useState(images);
  const [kind, setKind] = useState("despues");
  const [, start] = useTransition();
  useEffect(() => setItems(images), [images]);

  const picker = useImagePicker({
    folder: `portafolio/${itemId}`,
    onUploaded: async (path) => {
      const label = KINDS.find((k) => k.value === kind)?.label.toLowerCase() ?? "";
      const r = await addPortfolioImage(itemId, path, kind, `${title}: ${label}`);
      if (r.ok) toast("Imagen agregada");
      else toast(r.error, "error");
    },
  });

  const update = (img: ImgRow, patch: Partial<ImgRow>) => {
    const next = { ...img, ...patch };
    setItems((v) => v.map((x) => (x.id === img.id ? next : x)));
    start(async () => {
      const r = await saveRow("portfolio_images", img.id, { kind: next.kind, alt: next.alt });
      if (!r.ok) toast(r.error, "error");
    });
  };

  const remove = (img: ImgRow) => {
    if (!window.confirm("¿Eliminar esta imagen?")) return;
    setItems((v) => v.filter((x) => x.id !== img.id));
    start(async () => {
      const r = await deleteRow("portfolio_images", img.id);
      if (!r.ok) toast(r.error, "error");
    });
  };

  return (
    <section className="mt-6 rounded-2xl border border-linea bg-nube/60 p-4 sm:p-5" aria-label="Imágenes del caso">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h4 className="font-display font-bold">Imágenes</h4>
          <p className="text-sm text-pizarra">Se comprimen a WebP al subir. Arrastra para cambiar el orden.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor={`kind-${itemId}`}>
            Tipo de la nueva imagen
          </label>
          <select id={`kind-${itemId}`} value={kind} onChange={(e) => setKind(e.target.value)} className="field w-auto py-2">
            {KINDS.map((k) => (
              <option key={k.value} value={k.value}>
                {k.label}
              </option>
            ))}
          </select>
          <button type="button" onClick={picker.open} disabled={picker.busy} className="btn-primary min-h-10 px-4 text-sm">
            <Icon name="camera" className="size-4" /> Subir imagen
          </button>
        </div>
      </div>
      {items.length === 0 ? (
        <p className="mt-4 text-sm text-pizarra">Sin imágenes. Mientras tanto se muestra una vista de ejemplo.</p>
      ) : (
        <SortableList
          items={items}
          grid
          className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          onReorder={(next) => {
            setItems(next);
            start(async () => {
              const r = await reorderRows("portfolio_images", next.map((x) => x.id));
              if (!r.ok) toast(r.error, "error");
            });
          }}
          render={(img, handle) => (
            <div className="overflow-hidden rounded-xl border border-linea bg-white">
              <div className="relative aspect-[4/3] bg-nube">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mediaUrl(img.path)!} alt={img.alt} className="size-full object-cover" loading="lazy" />
                <div className="absolute top-2 left-2 rounded-lg bg-white/95">{handle}</div>
                <button
                  type="button"
                  onClick={() => remove(img)}
                  className="absolute top-2 right-2 grid size-9 place-items-center rounded-lg bg-white/95 text-[#B42318]"
                  aria-label="Eliminar imagen"
                >
                  <Icon name="close" className="size-4" />
                </button>
              </div>
              <div className="space-y-2 p-3">
                <select
                  aria-label="Tipo de imagen"
                  value={img.kind}
                  onChange={(e) => update(img, { kind: e.target.value })}
                  className="field py-2 text-sm"
                >
                  {KINDS.map((k) => (
                    <option key={k.value} value={k.value}>
                      {k.label}
                    </option>
                  ))}
                </select>
                <input
                  aria-label="Descripción de la imagen (texto alternativo)"
                  placeholder="Describe la imagen"
                  defaultValue={img.alt}
                  onBlur={(e) => e.target.value !== img.alt && update(img, { alt: e.target.value })}
                  className="field py-2 text-sm"
                />
              </div>
            </div>
          )}
        />
      )}
      {picker.element}
    </section>
  );
}
