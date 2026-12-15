import { requireStaff } from "@/lib/auth";
import { CONTENT_SCHEMA, mergeContent } from "@/lib/content-schema";
import { createSessionClient } from "@/lib/supabase/server";
import type { SectionContent } from "@/lib/types";
import { ContentSection } from "@/components/admin/ContentEditor";
import { BannerForm } from "@/components/admin/forms";
import { FaqsManager } from "@/components/admin/managers";
import { PageTitle } from "@/components/admin/PageTitle";

export const metadata = { title: "Textos del sitio" };

export default async function AdminTextsPage() {
  await requireStaff();
  const db = await createSessionClient();
  const [{ data: content }, { data: faqs }, { data: banner }] = await Promise.all([
    db.from("site_content").select("key, data"),
    db.from("faqs").select("*").order("sort_order"),
    db.from("promo_banner").select("*").eq("id", 1).maybeSingle(),
  ]);
  const merged = mergeContent(Object.fromEntries((content ?? []).map((c) => [c.key, c.data as SectionContent])));
  return (
    <>
      <PageTitle title="Textos del sitio" description="Toca una sección para editarla. Si dejas un campo vacío, se usa el texto original." />

      <section aria-labelledby="banner-h" className="card mb-8 p-5 sm:p-6">
        <h2 id="banner-h" className="font-display text-lg font-bold">
          Banner de promoción o convocatoria
        </h2>
        <p className="mb-5 text-sm text-pizarra">Aparece después de los ejemplos y en la página de paquetes. Actívalo o desactívalo cuando quieras.</p>
        <BannerForm initial={banner ?? { is_active: false, message: "" }} />
      </section>

      <h2 className="mb-3 font-display text-lg font-bold">Secciones</h2>
      <div className="space-y-3">
        {CONTENT_SCHEMA.map((s) => (
          <ContentSection key={s.key} section={s} initial={merged[s.key] ?? {}} />
        ))}
      </div>

      <h2 className="mt-12 mb-3 font-display text-lg font-bold">Preguntas frecuentes</h2>
      <FaqsManager rows={faqs ?? []} />
    </>
  );
}
