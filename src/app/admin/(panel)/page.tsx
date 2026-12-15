import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/server";
import { PageTitle } from "@/components/admin/PageTitle";
import { Icon, type AnyIcon } from "@/components/site/Icon";

export const metadata = { title: "Inicio" };

export default async function DashboardPage({ searchParams }: PageProps<"/admin">) {
  const staff = await requireStaff();
  const sp = await searchParams;
  const db = await createSessionClient();
  const isAdmin = staff.role === "admin";
  const count = async (table: string, filter?: (q: ReturnType<typeof db.from>) => unknown) => {
    let q = db.from(table).select("id", { count: "exact", head: true });
    if (filter) q = filter(q as never) as typeof q;
    const { count } = await q;
    return count ?? 0;
  };
  const [newLeads, weekLeads, cases, testimonials] = await Promise.all([
    isAdmin ? count("leads", (q) => (q as never as { eq: (a: string, b: string) => unknown }).eq("status", "nuevo")) : 0,
    isAdmin
      ? count("leads", (q) => (q as never as { gte: (a: string, b: string) => unknown }).gte("created_at", new Date(Date.now() - 7 * 864e5).toISOString()))
      : 0,
    count("portfolio_items"),
    count("testimonials"),
  ]);

  const stats = [
    ...(isAdmin
      ? [
          { label: "Prospectos nuevos", value: newLeads, href: "/admin/prospectos" },
          { label: "Prospectos esta semana", value: weekLeads, href: "/admin/prospectos" },
        ]
      : []),
    { label: "Casos en portafolio", value: cases, href: "/admin/portafolio" },
    { label: "Testimonios", value: testimonials, href: "/admin/testimonios" },
  ];

  const shortcuts: { href: string; label: string; text: string; icon: AnyIcon; admin?: boolean }[] = [
    { href: "/admin/paquetes", label: "Cambiar precios", text: "Paquetes, promociones y adicionales", icon: "star", admin: true },
    { href: "/admin/portafolio", label: "Agregar un caso", text: "Fotos antes/después y capturas", icon: "portfolio" },
    { href: "/admin/textos", label: "Editar textos", text: "Portada, secciones, preguntas y banner", icon: "landing" },
    { href: "/admin/testimonios", label: "Agregar testimonio", text: "Solo testimonios reales", icon: "messenger" },
    { href: "/admin/ajustes", label: "WhatsApp y redes", text: "Número, redes y analítica", icon: "whatsapp", admin: true },
  ];

  return (
    <>
      {sp["sin-permiso"] && (
        <p role="alert" className="mb-4 rounded-xl bg-[#FEF0C7] px-4 py-3 text-sm font-medium text-[#7A4B00]">
          Esa sección es solo para Administradores.
        </p>
      )}
      <PageTitle title="¡Hola! 👋" description="Desde aquí actualizas tu página sin programar. Guarda tus cambios y, cuando estés listo, presiona Publicar." />
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label}>
            <Link href={s.href} className="card block p-4 hover:border-pulso/40">
              <span className="block font-display text-3xl font-bold">{s.value}</span>
              <span className="text-sm text-pizarra">{s.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mt-10 mb-3 font-display text-lg font-bold">Accesos rápidos</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {shortcuts
          .filter((s) => !s.admin || isAdmin)
          .map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="card flex items-center gap-4 p-4 hover:border-pulso/40">
                <span className="grid size-11 place-items-center rounded-xl bg-pulso/10 text-pulso-dark">
                  <Icon name={s.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">{s.label}</span>
                  <span className="text-sm text-pizarra">{s.text}</span>
                </span>
              </Link>
            </li>
          ))}
      </ul>
      <div className="card mt-10 p-5 text-sm leading-relaxed text-pizarra">
        <p className="font-semibold text-tinta">¿Cómo funciona?</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Haz tus cambios y presiona <strong>Guardar</strong> en cada formulario.</li>
          <li>Presiona <strong>Vista previa</strong> para ver cómo quedaría la página.</li>
          <li>Si todo está bien, presiona <strong>Publicar</strong>. ¡Listo!</li>
        </ol>
      </div>
    </>
  );
}
