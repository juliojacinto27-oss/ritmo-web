import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/server";
import { LeadsTable, type Lead } from "@/components/admin/LeadsTable";
import { PageTitle } from "@/components/admin/PageTitle";

export const metadata = { title: "Prospectos" };

export default async function AdminLeadsPage() {
  await requireAdmin();
  const db = await createSessionClient();
  const { data } = await db
    .from("leads")
    .select("id, created_at, source, name, business_name, industry, city, phone, needs, has_photos, has_prices, message, status, notes")
    .order("created_at", { ascending: false })
    .limit(1000);
  return (
    <>
      <PageTitle
        title="Prospectos"
        description="Personas que llenaron el cotizador o el formulario de contacto."
        actions={
          <div className="flex gap-2">
            <a href="/api/admin/leads?format=xlsx" className="btn-ghost min-h-10 px-4 text-sm">
              Descargar Excel
            </a>
            <a href="/api/admin/leads?format=csv" className="btn-ghost min-h-10 px-4 text-sm">
              CSV
            </a>
          </div>
        }
      />
      <LeadsTable leads={(data ?? []) as Lead[]} />
    </>
  );
}
