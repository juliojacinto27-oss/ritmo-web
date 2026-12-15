"use client";
import { useEffect, useId, useState, useTransition, type ReactNode } from "react";
import type { TableName } from "@/lib/admin-schemas";
import { deleteRow, reorderRows, saveRow, setVisible } from "@/app/admin/actions";
import { Icon, type AnyIcon } from "@/components/site/Icon";
import { ImageField } from "./ImageField";
import { SortableList } from "./SortableList";
import { toast } from "./toast";

export type Row = { id: string; is_visible?: boolean } & Record<string, unknown>;

export type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "money" | "date" | "checkbox" | "select" | "lines" | "image" | "icon" | "url";
  options?: { value: string; label: string }[];
  help?: string;
  placeholder?: string;
  required?: boolean;
  wide?: boolean;
  rows?: number;
  folder?: string;
};

function toForm(row: Row | null, fields: Field[], defaults: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    const v = row ? row[f.name] : defaults[f.name];
    if (f.type === "lines") out[f.name] = Array.isArray(v) ? v.join("\n") : (v ?? "");
    else if (f.type === "checkbox") out[f.name] = Boolean(v ?? (f.name === "is_visible" ? true : false));
    else if (f.type === "image") out[f.name] = v ?? null;
    else out[f.name] = v == null ? "" : String(v);
  }
  return out;
}

export function FieldInput({
  field,
  value,
  onChange,
  idPrefix,
  iconChoices,
}: {
  field: Field;
  value: unknown;
  onChange: (v: unknown) => void;
  idPrefix: string;
  iconChoices?: readonly string[];
}) {
  const id = `${idPrefix}-${field.name}`;
  const help = field.help ? <p className="mt-1 text-xs text-pizarra">{field.help}</p> : null;
  const label = (
    <label htmlFor={id} className="field-label">
      {field.label}
      {field.required && <span className="text-pulso-dark"> *</span>}
    </label>
  );

  switch (field.type) {
    case "checkbox":
      return (
        <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-linea bg-white px-3.5 py-2.5">
          <input id={id} type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-pulso-dark" />
          <span className="text-[15px] font-medium">{field.label}</span>
          {field.help && <span className="text-xs text-pizarra">· {field.help}</span>}
        </label>
      );
    case "textarea":
    case "lines":
      return (
        <div>
          {label}
          <textarea
            id={id}
            rows={field.rows ?? (field.type === "lines" ? 5 : 3)}
            className="field resize-y"
            value={String(value ?? "")}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
          {field.type === "lines" && !field.help ? <p className="mt-1 text-xs text-pizarra">Un elemento por renglón.</p> : help}
        </div>
      );
    case "select":
      return (
        <div>
          {label}
          <select id={id} className="field" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}>
            {field.options?.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {help}
        </div>
      );
    case "icon":
      return (
        <fieldset>
          <legend className="field-label">{field.label}</legend>
          <div className="flex flex-wrap gap-2">
            {(iconChoices ?? []).map((ic) => (
              <label
                key={ic}
                className={`grid size-11 cursor-pointer place-items-center rounded-xl border has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-pulso ${
                  value === ic ? "border-pulso-dark bg-pulso-dark text-white" : "border-linea bg-white text-tinta hover:border-tinta/40"
                }`}
              >
                <input type="radio" name={id} value={ic} checked={value === ic} onChange={() => onChange(ic)} className="sr-only" />
                <Icon name={ic as AnyIcon} className="size-5" />
                <span className="sr-only">{ic}</span>
              </label>
            ))}
          </div>
        </fieldset>
      );
    case "image":
      return <ImageField label={field.label} value={(value as string) ?? null} onChange={onChange} folder={field.folder ?? "general"} round />;
    case "money":
      return (
        <div>
          {label}
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-pizarra">$</span>
            <input
              id={id}
              inputMode="decimal"
              className="field pl-7"
              value={String(value ?? "")}
              placeholder={field.placeholder ?? "Vacío = no mostrar"}
              onChange={(e) => onChange(e.target.value)}
            />
          </div>
          {help}
        </div>
      );
    default:
      return (
        <div>
          {label}
          <input
            id={id}
            type={field.type === "date" ? "date" : field.type === "url" ? "url" : "text"}
            className="field"
            value={String(value ?? "")}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
            required={field.required}
          />
          {help}
        </div>
      );
  }
}

export function EntityForm({
  table,
  row,
  fields,
  defaults = {},
  onDone,
  iconChoices,
  extra,
}: {
  table: TableName;
  row: Row | null;
  fields: Field[];
  defaults?: Record<string, unknown>;
  onDone: () => void;
  iconChoices?: readonly string[];
  extra?: ReactNode;
}) {
  const [values, setValues] = useState(() => toForm(row, fields, defaults));
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const idPrefix = useId();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    start(async () => {
      const r = await saveRow(table, row?.id ?? null, values);
      if (r.ok) {
        toast(row ? "Cambios guardados" : "Agregado");
        onDone();
      } else setError(r.error);
    });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.wide || f.type === "textarea" || f.type === "lines" || f.type === "icon" ? "sm:col-span-2" : ""}>
            <FieldInput field={f} value={values[f.name]} onChange={(v) => setValues((s) => ({ ...s, [f.name]: v }))} idPrefix={idPrefix} iconChoices={iconChoices} />
          </div>
        ))}
      </div>
      {extra}
      {error && (
        <p role="alert" className="rounded-xl bg-[#FEF3F2] px-4 py-3 text-sm font-medium text-[#B42318]">
          {error}
        </p>
      )}
      <div className="flex flex-wrap justify-end gap-2 border-t border-linea pt-4">
        <button type="button" onClick={onDone} className="btn-ghost min-h-11">
          Cancelar
        </button>
        <button type="submit" disabled={pending} className="btn-primary min-h-11">
          {pending ? "Guardando…" : "Guardar"}
        </button>
      </div>
    </form>
  );
}

/** Lista administrable: agregar, editar, ocultar, borrar y reordenar arrastrando. */
export function EntityManager({
  table,
  rows: initialRows,
  fields,
  title,
  subtitle,
  badges,
  addLabel,
  defaults,
  iconChoices,
  extra,
  emptyText = "Todavía no hay elementos.",
  hideVisibility,
}: {
  table: TableName;
  rows: Row[];
  fields: Field[];
  title: (r: Row) => string;
  subtitle?: (r: Row) => string | null;
  badges?: (r: Row) => string[];
  addLabel: string;
  defaults?: Record<string, unknown>;
  iconChoices?: readonly string[];
  extra?: (r: Row) => ReactNode;
  emptyText?: string;
  hideVisibility?: boolean;
}) {
  const [rows, setRows] = useState(initialRows);
  const [editing, setEditing] = useState<string | "new" | null>(null);
  const [, start] = useTransition();
  useEffect(() => setRows(initialRows), [initialRows]);

  const reorder = (next: Row[]) => {
    setRows(next);
    start(async () => {
      const r = await reorderRows(table, next.map((x) => x.id));
      if (!r.ok) toast(r.error, "error");
      else toast("Orden guardado");
    });
  };

  const toggle = (row: Row) =>
    start(async () => {
      const r = await setVisible(table, row.id, !row.is_visible);
      if (r.ok) toast(row.is_visible ? "Oculto" : "Visible de nuevo");
      else toast(r.error, "error");
    });

  const remove = (row: Row) => {
    if (!window.confirm(`¿Eliminar “${title(row)}”? Esta acción no se puede deshacer.`)) return;
    start(async () => {
      const r = await deleteRow(table, row.id);
      if (r.ok) toast("Eliminado");
      else toast(r.error, "error");
    });
  };

  return (
    <div className="space-y-4">
      {editing === "new" ? (
        <div className="card p-5 sm:p-6">
          <h3 className="mb-4 font-display text-lg font-bold">{addLabel}</h3>
          <EntityForm table={table} row={null} fields={fields} defaults={defaults} onDone={() => setEditing(null)} iconChoices={iconChoices} />
        </div>
      ) : (
        <button type="button" onClick={() => setEditing("new")} className="btn-primary min-h-11">
          <Icon name="plus" className="size-4" /> {addLabel}
        </button>
      )}

      {rows.length === 0 && editing !== "new" && <p className="card p-6 text-center text-pizarra">{emptyText}</p>}

      <SortableList
        items={rows}
        onReorder={reorder}
        render={(row, handle) => (
          <div className={`card overflow-hidden ${row.is_visible === false ? "border-dashed bg-white/60" : ""}`}>
            <div className="flex items-center gap-2 p-3 sm:p-4">
              {handle}
              <div className="min-w-0 flex-1">
                <p className={`truncate font-semibold ${row.is_visible === false ? "text-pizarra" : ""}`}>{title(row)}</p>
                <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                  {row.is_visible === false && <span className="rounded-full bg-nube px-2 py-0.5 text-xs font-semibold text-pizarra">Oculto</span>}
                  {badges?.(row).map((b) => (
                    <span key={b} className="rounded-full bg-pulso-dark/10 px-2 py-0.5 text-xs font-semibold text-pulso-dark">
                      {b}
                    </span>
                  ))}
                  {subtitle?.(row) && <span className="truncate text-sm text-pizarra">{subtitle(row)}</span>}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {!hideVisibility && "is_visible" in row && (
                  <button
                    type="button"
                    onClick={() => toggle(row)}
                    className="hidden min-h-9 rounded-lg px-2.5 text-sm font-medium text-pizarra hover:bg-nube sm:block"
                  >
                    {row.is_visible ? "Ocultar" : "Mostrar"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setEditing(editing === row.id ? null : row.id)}
                  aria-expanded={editing === row.id}
                  className="min-h-9 rounded-lg bg-nube px-3 text-sm font-semibold hover:bg-linea"
                >
                  {editing === row.id ? "Cerrar" : "Editar"}
                </button>
              </div>
            </div>
            {editing === row.id && (
              <div className="border-t border-linea p-4 sm:p-6">
                <EntityForm
                  table={table}
                  row={row}
                  fields={fields}
                  onDone={() => setEditing(null)}
                  iconChoices={iconChoices}
                />
                {extra?.(row)}
                <div className="mt-4 flex flex-wrap gap-4 border-t border-linea pt-4">
                  {!hideVisibility && "is_visible" in row && (
                    <button type="button" onClick={() => toggle(row)} className="text-sm font-semibold text-pizarra sm:hidden">
                      {row.is_visible ? "Ocultar de la página" : "Mostrar en la página"}
                    </button>
                  )}
                  <button type="button" onClick={() => remove(row)} className="text-sm font-semibold text-[#B42318]">
                    Eliminar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      />
    </div>
  );
}
