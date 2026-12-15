/**
 * Genera supabase/seed.sql a partir de src/lib/seed.ts
 * Uso: npm run seed:sql
 */
import { writeFileSync } from "node:fs";
import { SEED } from "../src/lib/seed";

const q = (v: unknown): string => {
  if (v === null || v === undefined) return "null";
  if (typeof v === "number") return String(v);
  if (typeof v === "boolean") return v ? "true" : "false";
  if (Array.isArray(v)) return `array[${v.map(q).join(", ")}]::text[]`;
  if (typeof v === "object") return `${q(JSON.stringify(v))}::jsonb`;
  return `'${String(v).replace(/'/g, "''")}'`;
};

const insert = (table: string, rows: Record<string, unknown>[], conflict = "id") => {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]);
  const values = rows.map((r) => `  (${cols.map((c) => q(r[c])).join(", ")})`).join(",\n");
  return `insert into public.${table} (${cols.join(", ")}) values\n${values}\non conflict (${conflict}) do nothing;\n\n`;
};

const s = SEED;
let sql = `-- Datos iniciales de Ritmo Web (generado por scripts/generate-seed.ts).
-- Ejecutar DESPUÉS de migrations/0001_init.sql. Es seguro correrlo dos veces.
-- Los precios son de EJEMPLO: cámbialos desde el panel.

`;

sql += insert("site_settings", [{ id: 1, ...s.settings }]);
sql += insert("promo_banner", [{ id: 1, ...s.banner }]);
sql += insert(
  "site_content",
  Object.entries(s.content).map(([key, data]) => ({ key, data })),
  "key",
);
sql += insert(
  "services",
  s.services.map((x) => ({ ...x, is_visible: true })),
);
sql += insert(
  "packages",
  s.packages.map((x) => ({ ...x, is_visible: true })),
);
sql += insert(
  "addons",
  s.addons.map((x) => ({ ...x, is_visible: true })),
);
sql += insert(
  "faqs",
  s.faqs.map((x, i) => ({ ...x, sort_order: i + 1, is_visible: true })),
);
sql += insert(
  "portfolio_items",
  s.portfolio.map(({ service_name, service_slug, testimonial, images, ...x }) => {
    void service_name; void service_slug; void testimonial; void images;
    return { ...x, is_visible: true };
  }),
);

sql += `-- Primera versión publicada del sitio (equivale a presionar "Publicar").
insert into public.site_snapshots (data)
select public.build_site_data()
where not exists (select 1 from public.site_snapshots);
`;

writeFileSync(new URL("../supabase/seed.sql", import.meta.url), sql);
console.log("supabase/seed.sql generado");
