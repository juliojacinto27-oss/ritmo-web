import { requireStaff } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/server";
import { PortfolioManager } from "@/components/admin/managers";
import { PageTitle } from "@/components/admin/PageTitle";

export const metadata = { title: "Portafolio" };

export default async function AdminPortfolioPage() {
  await requireStaff();
  const db = await createSessionClient();
  const [{ data: items }, { data: images }, { data: services }, { data: testimonials }] = await Promise.all([
    db.from("portfolio_items").select("*").order("sort_order"),
    db.from("portfolio_images").select("id, item_id, path, kind, alt").order("sort_order"),
    db.from("services").select("id, name").order("sort_order"),
    db.from("testimonials").select("id, author_name, business_name").order("sort_order"),
  ]);
  return (
    <>
      <PageTitle
        title="Portafolio"
        description="Agrega casos con imágenes antes/después y capturas. Marca “Destacado” para mostrarlos en la portada y quita “Ejemplo” cuando sea un cliente real."
      />
      <PortfolioManager rows={items ?? []} images={images ?? []} services={services ?? []} testimonials={testimonials ?? []} />
    </>
  );
}
