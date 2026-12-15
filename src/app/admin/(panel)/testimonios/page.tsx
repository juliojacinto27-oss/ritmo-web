import { requireStaff } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/server";
import { TestimonialsManager } from "@/components/admin/managers";
import { PageTitle } from "@/components/admin/PageTitle";

export const metadata = { title: "Testimonios" };

export default async function AdminTestimonialsPage() {
  await requireStaff();
  const db = await createSessionClient();
  const { data } = await db.from("testimonials").select("*").order("sort_order");
  return (
    <>
      <PageTitle
        title="Testimonios"
        description="Publica solo testimonios reales y con permiso de tu cliente. Si no hay ninguno visible, la sección no aparece en la página."
      />
      <TestimonialsManager rows={data ?? []} />
    </>
  );
}
