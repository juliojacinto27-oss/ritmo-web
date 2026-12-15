"use client";
import { useId, useState, useTransition } from "react";
import type { SectionDef } from "@/lib/content-schema";
import type { SectionContent } from "@/lib/types";
import { saveContent } from "@/app/admin/actions";
import { Icon } from "@/components/site/Icon";
import { toast } from "./toast";

/** Formulario de una sección de textos, generado a partir de CONTENT_SCHEMA. */
export function ContentSection({ section, initial }: { section: SectionDef; initial: SectionContent }) {
  const [values, setValues] = useState<SectionContent>(initial);
  const [pending, start] = useTransition();
  const idp = useId();

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    start(async () => {
      const r = await saveContent(section.key, values);
      if (r.ok) toast(`“${section.label}” guardado`);
      else toast(r.error, "error");
    });
  };

  return (
    <details className="group card">
      <summary className="flex items-center justify-between gap-3 p-4 sm:p-5">
        <span>
          <span className="block font-display font-bold">{section.label}</span>
          <span className="block text-sm text-pizarra">{section.description}</span>
        </span>
        <Icon name="plus" className="size-5 shrink-0 text-pulso-dark transition group-open:rotate-45" />
      </summary>
      <form onSubmit={save} className="space-y-4 border-t border-linea p-4 sm:p-5">
        {section.fields.map((f) => {
          const id = `${idp}-${f.name}`;
          if (f.type === "list") {
            const items = (Array.isArray(values[f.name]) ? values[f.name] : []) as Record<string, string>[];
            const setItems = (next: Record<string, string>[]) => setValues((v) => ({ ...v, [f.name]: next }));
            return (
              <fieldset key={f.name} className="space-y-3">
                <legend className="field-label">{f.label}</legend>
                {items.map((it, i) => (
                  <div key={i} className="rounded-2xl border border-linea bg-nube/50 p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-semibold">
                        {f.itemLabel} {i + 1}
                      </span>
                      <span className="flex gap-1">
                        <button
                          type="button"
                          disabled={i === 0}
                          onClick={() => {
                            const n = [...items];
                            [n[i - 1], n[i]] = [n[i], n[i - 1]];
                            setItems(n);
                          }}
                          className="grid size-8 place-items-center rounded-lg hover:bg-white disabled:opacity-30"
                          aria-label="Subir"
                        >
                          <Icon name="arrow" className="size-4 -rotate-90" />
                        </button>
                        <button
                          type="button"
                          disabled={i === items.length - 1}
                          onClick={() => {
                            const n = [...items];
                            [n[i + 1], n[i]] = [n[i], n[i + 1]];
                            setItems(n);
                          }}
                          className="grid size-8 place-items-center rounded-lg hover:bg-white disabled:opacity-30"
                          aria-label="Bajar"
                        >
                          <Icon name="arrow" className="size-4 rotate-90" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setItems(items.filter((_, j) => j !== i))}
                          className="grid size-8 place-items-center rounded-lg text-[#B42318] hover:bg-white"
                          aria-label={`Quitar ${f.itemLabel.toLowerCase()} ${i + 1}`}
                        >
                          <Icon name="close" className="size-4" />
                        </button>
                      </span>
                    </div>
                    <div className="space-y-2">
                      {f.itemFields.map((sub) => {
                        const sid = `${id}-${i}-${sub.name}`;
                        const common = {
                          id: sid,
                          className: "field",
                          value: it[sub.name] ?? "",
                          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                            setItems(items.map((x, j) => (j === i ? { ...x, [sub.name]: e.target.value } : x))),
                        };
                        return (
                          <div key={sub.name}>
                            <label htmlFor={sid} className="mb-1 block text-xs font-medium text-pizarra">
                              {sub.label}
                            </label>
                            {sub.type === "textarea" ? <textarea rows={2} {...common} /> : <input {...common} />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setItems([...items, Object.fromEntries(f.itemFields.map((s) => [s.name, ""]))])}
                  className="btn-ghost min-h-10 px-4 text-sm"
                >
                  <Icon name="plus" className="size-4" /> Agregar {f.itemLabel.toLowerCase()}
                </button>
              </fieldset>
            );
          }
          const val = typeof values[f.name] === "string" ? (values[f.name] as string) : "";
          return (
            <div key={f.name}>
              <label htmlFor={id} className="field-label">
                {f.label}
              </label>
              {f.type === "textarea" ? (
                <textarea id={id} rows={3} className="field" value={val} onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))} />
              ) : (
                <input id={id} className="field" value={val} onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))} />
              )}
              {f.help && <p className="mt-1 text-xs text-pizarra">{f.help}</p>}
              {section.key === "seo" && <p className="mt-1 text-xs text-pizarra">{val.length} caracteres</p>}
            </div>
          );
        })}
        <div className="flex justify-end border-t border-linea pt-4">
          <button type="submit" disabled={pending} className="btn-primary min-h-11">
            {pending ? "Guardando…" : "Guardar sección"}
          </button>
        </div>
      </form>
    </details>
  );
}
