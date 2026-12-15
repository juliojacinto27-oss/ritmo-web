"use client";
import { useId, useState, useTransition } from "react";
import type { ActionResult } from "@/app/admin/actions";
import { FieldInput, type Field } from "./EntityManager";
import { toast } from "./toast";

/** Formulario de una sola fila (ajustes o banner). */
export function SimpleForm({
  fields,
  initial,
  action,
  submitLabel = "Guardar",
  successText = "Guardado",
}: {
  fields: Field[];
  initial: Record<string, unknown>;
  action: (values: Record<string, unknown>) => Promise<ActionResult>;
  submitLabel?: string;
  successText?: string;
}) {
  const [values, setValues] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const idp = useId();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        start(async () => {
          const r = await action(values);
          if (r.ok) toast(successText);
          else setError(r.error);
        });
      }}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.wide || f.type === "textarea" ? "sm:col-span-2" : ""}>
            <FieldInput field={f} value={values[f.name]} onChange={(v) => setValues((s) => ({ ...s, [f.name]: v }))} idPrefix={idp} />
          </div>
        ))}
      </div>
      {error && (
        <p role="alert" className="rounded-xl bg-[#FEF3F2] px-4 py-3 text-sm font-medium text-[#B42318]">
          {error}
        </p>
      )}
      <div className="flex justify-end border-t border-linea pt-4">
        <button type="submit" disabled={pending} className="btn-primary min-h-11">
          {pending ? "Guardando…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
