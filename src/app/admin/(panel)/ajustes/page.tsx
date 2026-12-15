import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/server";
import { SettingsForm } from "@/components/admin/forms";
import { PageTitle } from "@/components/admin/PageTitle";

export const metadata = { title: "WhatsApp y redes" };

export default async function AdminSettingsPage() {
  await requireAdmin();
  const db = await createSessionClient();
  const { data } = await db.from("site_settings").select("*").eq("id", 1).maybeSingle();
  return (
    <>
      <PageTitle title="WhatsApp, redes y analítica" description="Estos datos se usan en todos los botones, el pie de página y el aviso de privacidad." />
      <div className="card p-5 sm:p-6">
        <SettingsForm initial={data ?? { whatsapp: "527531241652", location: "Lázaro Cárdenas, Michoacán" }} />
      </div>
    </>
  );
}
