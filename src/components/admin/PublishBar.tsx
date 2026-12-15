"use client";
import { useState, useTransition } from "react";
import { publishSite } from "@/app/admin/actions";
import { Icon } from "@/components/site/Icon";
import { toast } from "./toast";

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Mexico_City" });

export function PublishBar({ lastPublished }: { lastPublished: string | null }) {
  const [pending, start] = useTransition();
  const [last, setLast] = useState(lastPublished);

  const publish = () =>
    start(async () => {
      const r = await publishSite();
      if (r.ok) {
        setLast(r.data?.at ?? new Date().toISOString());
        toast("¡Publicado! Los cambios ya están en tu página.");
      } else toast(r.error, "error");
    });

  return (
    <div className="sticky top-14 z-30 border-b border-linea bg-white/95 backdrop-blur lg:top-0">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <p className="text-sm text-pizarra">
          {last ? (
            <>
              Última publicación: <strong className="text-tinta">{fmt(last)}</strong>
            </>
          ) : (
            "Aún no has publicado cambios."
          )}
          <span className="hidden sm:inline"> · Tus cambios se guardan, pero se ven en la página hasta que publiques.</span>
        </p>
        <div className="flex gap-2">
          <a href="/api/preview?path=/" target="_blank" rel="noopener" className="btn-ghost min-h-10 px-4 text-sm">
            <Icon name="external" className="size-4" /> Vista previa
          </a>
          <button type="button" onClick={publish} disabled={pending} className="btn-primary min-h-10 px-5 text-sm">
            {pending ? "Publicando…" : "Publicar"}
          </button>
        </div>
      </div>
    </div>
  );
}
