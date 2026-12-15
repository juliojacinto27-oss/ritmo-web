"use client";
import { useEffect, useRef, useState } from "react";
import Cropper from "react-easy-crop";
import type { CropArea } from "@/lib/image-client";

export type AspectOption = { label: string; value: number | "original" };

export const ASPECTS: Record<string, AspectOption[]> = {
  default: [
    { label: "Original", value: "original" },
    { label: "Computadora 16:10", value: 16 / 10 },
    { label: "Celular 9:16", value: 9 / 16 },
    { label: "4:3", value: 4 / 3 },
    { label: "Cuadrada", value: 1 },
  ],
  square: [{ label: "Cuadrada", value: 1 }],
};

/** Ventana para recortar una imagen antes de subirla. */
export function CropDialog({
  src,
  aspects = ASPECTS.default,
  initialAspect,
  onCancel,
  onConfirm,
  busy,
}: {
  src: string;
  aspects?: AspectOption[];
  initialAspect?: AspectOption["value"];
  onCancel: () => void;
  onConfirm: (area: CropArea) => void;
  busy?: boolean;
}) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspectSel, setAspectSel] = useState<AspectOption["value"]>(initialAspect ?? aspects[0].value);
  const [natural, setNatural] = useState(1);
  const [area, setArea] = useState<CropArea | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const aspect = aspectSel === "original" ? natural : aspectSel;

  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      className="m-auto w-[min(44rem,calc(100vw-1.5rem))] rounded-3xl bg-white p-0 backdrop:bg-tinta/70"
      aria-label="Recortar imagen"
    >
      <div className="p-5">
        <h2 className="font-display text-lg font-bold">Recorta tu imagen</h2>
        <p className="text-sm text-pizarra">Arrastra para acomodar y usa el control para acercar.</p>
      </div>
      <div className="relative h-[55vh] max-h-[28rem] bg-tinta">
        <Cropper
          image={src}
          crop={crop}
          zoom={zoom}
          aspect={aspect}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={(_, px) => setArea(px)}
          onMediaLoaded={(m) => setNatural(m.naturalWidth / m.naturalHeight)}
          objectFit="contain"
        />
      </div>
      <div className="space-y-4 p-5">
        {aspects.length > 1 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Proporción">
            {aspects.map((a) => (
              <button
                key={a.label}
                type="button"
                onClick={() => setAspectSel(a.value)}
                aria-pressed={aspectSel === a.value}
                className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
                  aspectSel === a.value ? "border-pulso-dark bg-pulso-dark text-white" : "border-linea hover:border-tinta/40"
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
        )}
        <label className="flex items-center gap-3 text-sm font-medium">
          Acercar
          <input type="range" min={1} max={4} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="flex-1 accent-pulso-dark" />
        </label>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onCancel} className="btn-ghost min-h-11">
            Cancelar
          </button>
          <button type="button" disabled={!area || busy} onClick={() => area && onConfirm(area)} className="btn-primary min-h-11">
            {busy ? "Subiendo…" : "Usar imagen"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
