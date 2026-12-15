import type { Site } from "@/lib/types";

export function PreviewBar({ site }: { site: Site }) {
  if (!site.isPreview) return null;
  return (
    <div role="status" className="sticky top-0 z-[60] bg-cian text-tinta">
      <div className="container-rw flex flex-wrap items-center justify-between gap-2 py-2 text-sm font-medium">
        <span>
          <strong>Vista previa:</strong> estás viendo los cambios sin publicar.
        </span>
        <span className="flex gap-3">
          <a href="/admin" className="underline underline-offset-2">
            Volver al panel
          </a>
          <a href="/api/preview?off=1" className="underline underline-offset-2">
            Salir de la vista previa
          </a>
        </span>
      </div>
    </div>
  );
}
