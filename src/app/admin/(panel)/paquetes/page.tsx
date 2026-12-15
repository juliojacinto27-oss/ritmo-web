import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/server";
import { AddonsManager, PackagesManager } from "@/components/admin/managers";
import { PageTitle } from "@/components/admin/PageTitle";

export const metadata = { title: "Paquetes" };

export default async function AdminPackagesPage() {
  await requireAdmin();
  const db = await createSessionClient();
  const [{ data: packages }, { data: addons }] = await Promise.all([
    db.from("packages").select("*").order("sort_order"),
    db.from("addons").select("*").order("sort_order"),
  ]);
  return (
    <>
      <PageTitle title="Paquetes y precios" description="Cambia precios, promociones y lo que incluye cada paquete. Arrastra para cambiar el orden." />
      <PackagesManager rows={packages ?? []} />
      <h2 className="mt-12 mb-4 font-display text-xl font-bold">Servicios adicionales</h2>
      <AddonsManager rows={addons ?? []} />
    </>
  );
}
