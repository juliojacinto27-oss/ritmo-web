import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/server";
import { ServicesManager } from "@/components/admin/managers";
import { PageTitle } from "@/components/admin/PageTitle";

export const metadata = { title: "Servicios" };

export default async function AdminServicesPage() {
  await requireAdmin();
  const db = await createSessionClient();
  const { data } = await db.from("services").select("*").order("sort_order");
  return (
    <>
      <PageTitle title="Servicios" description="Cada servicio tiene su tarjeta en la portada y su propia página. Arrastra para reordenar." />
      <ServicesManager rows={data ?? []} />
    </>
  );
}
