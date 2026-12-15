"use client";
import { useMemo, useState, useTransition } from "react";
import { LEAD_STATUSES } from "@/lib/leads";
import { normalizeMxPhone, waLink } from "@/lib/whatsapp";
import { deleteLead, updateLead } from "@/app/admin/actions";
import { Icon } from "@/components/site/Icon";
import { toast } from "./toast";

export type Lead = {
  id: string;
  created_at: string;
  source: string;
  name: string;
  business_name: string | null;
  industry: string | null;
  city: string | null;
  phone: string | null;
  needs: string[];
  has_photos: string | null;
  has_prices: string | null;
  message: string | null;
  status: string;
  notes: string | null;
};

const STATUS_STYLE: Record<string, string> = {
  nuevo: "bg-pulso-dark text-white",
  contactado: "bg-[#FEF0C7] text-[#7A4B00]",
  cotizado: "bg-[#E0EAFF] text-[#2F3F9E]",
  cliente: "bg-[#D1FADF] text-[#05603A]",
  descartado: "bg-nube text-pizarra",
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("es-MX", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "America/Mexico_City" });

export function LeadsTable({ leads }: { leads: Lead[] }) {
  const [status, setStatus] = useState<string>("todos");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [, start] = useTransition();

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return leads.filter(
      (l) =>
        (status === "todos" || l.status === status) &&
        (!term || [l.name, l.business_name, l.industry, l.city, l.phone].some((v) => v?.toLowerCase().includes(term))),
    );
  }, [leads, status, q]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { todos: leads.length };
    for (const l of leads) c[l.status] = (c[l.status] ?? 0) + 1;
    return c;
  }, [leads]);

  const change = (l: Lead, patch: { status?: string; notes?: string }) =>
    start(async () => {
      const r = await updateLead(l.id, patch);
      if (r.ok) toast(patch.status ? "Estado actualizado" : "Notas guardadas");
      else toast(r.error, "error");
    });

  const remove = (l: Lead) => {
    if (!window.confirm(`¿Eliminar el prospecto de ${l.name}?`)) return;
    start(async () => {
      const r = await deleteLead(l.id);
      if (r.ok) toast("Prospecto eliminado");
      else toast(r.error, "error");
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Filtrar por estado">
          {[{ value: "todos", label: "Todos" }, ...LEAD_STATUSES].map((s) => (
            <button
              key={s.value}
              type="button"
              aria-pressed={status === s.value}
              onClick={() => setStatus(s.value)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium ${
                status === s.value ? "border-tinta bg-tinta text-white" : "border-linea bg-white hover:border-tinta/40"
              }`}
            >
              {s.label} <span className="opacity-70">{counts[s.value] ?? 0}</span>
            </button>
          ))}
        </div>
        <label className="relative block sm:w-64">
          <span className="sr-only">Buscar</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar nombre, ciudad…" className="field" />
        </label>
      </div>

      {filtered.length === 0 && <p className="card p-8 text-center text-pizarra">No hay prospectos con ese filtro.</p>}

      <ul className="space-y-3">
        {filtered.map((l) => {
          const phone = normalizeMxPhone(l.phone);
          const isOpen = open === l.id;
          return (
            <li key={l.id} className="card overflow-hidden">
              <div className="grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{l.name}</p>
                    {l.business_name && <p className="text-pizarra">· {l.business_name}</p>}
                    <span className="rounded-full bg-nube px-2 py-0.5 text-xs font-medium text-pizarra">{l.source === "contacto" ? "Formulario" : "Cotizador"}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-pizarra">
                    {fmt(l.created_at)}
                    {l.industry && ` · ${l.industry}`}
                    {l.city && ` · ${l.city}`}
                  </p>
                  {l.needs.length > 0 && <p className="mt-1 truncate text-sm">Interés: {l.needs.join(", ")}</p>}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="sr-only" htmlFor={`st-${l.id}`}>
                    Estado
                  </label>
                  <select
                    id={`st-${l.id}`}
                    value={l.status}
                    onChange={(e) => change(l, { status: e.target.value })}
                    className={`min-h-9 rounded-full border-0 px-3 text-sm font-semibold ${STATUS_STYLE[l.status] ?? ""}`}
                  >
                    {LEAD_STATUSES.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  {phone && (
                    <a
                      href={waLink(phone, `Hola ${l.name.split(" ")[0]}, te escribe Ritmo Web. Recibimos tu solicitud${l.business_name ? ` para ${l.business_name}` : ""}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-wa min-h-9 px-3 text-sm"
                    >
                      <Icon name="whatsapp" className="size-4" /> WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : l.id)}
                    aria-expanded={isOpen}
                    className="min-h-9 rounded-full bg-nube px-3 text-sm font-semibold hover:bg-linea"
                  >
                    {isOpen ? "Cerrar" : "Detalles"}
                  </button>
                </div>
              </div>
              {isOpen && (
                <div className="space-y-4 border-t border-linea bg-nube/40 p-4">
                  <dl className="grid gap-3 text-sm sm:grid-cols-2">
                    {[
                      ["WhatsApp", l.phone],
                      ["¿Tiene fotos?", l.has_photos],
                      ["¿Tiene precios?", l.has_prices],
                      ["Mensaje", l.message],
                    ]
                      .filter(([, v]) => v)
                      .map(([k, v]) => (
                        <div key={k}>
                          <dt className="font-semibold">{k}</dt>
                          <dd className="whitespace-pre-line text-pizarra">{v}</dd>
                        </div>
                      ))}
                  </dl>
                  <div>
                    <label htmlFor={`n-${l.id}`} className="field-label">
                      Notas
                    </label>
                    <textarea
                      id={`n-${l.id}`}
                      rows={3}
                      defaultValue={l.notes ?? ""}
                      onBlur={(e) => e.target.value !== (l.notes ?? "") && change(l, { notes: e.target.value })}
                      className="field"
                      placeholder="Se guardan al salir del campo"
                    />
                  </div>
                  <button type="button" onClick={() => remove(l)} className="text-sm font-semibold text-[#B42318]">
                    Eliminar prospecto
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
