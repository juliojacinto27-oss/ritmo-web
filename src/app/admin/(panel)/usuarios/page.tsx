import { requireAdmin } from "@/lib/auth";
import { createSessionClient } from "@/lib/supabase/server";
import { PageTitle } from "@/components/admin/PageTitle";
import { UsersManager } from "@/components/admin/UsersManager";

export const metadata = { title: "Usuarios" };

export default async function AdminUsersPage() {
  const me = await requireAdmin();
  const db = await createSessionClient();
  const { data } = await db.from("profiles").select("id, email, full_name, role, created_at").order("created_at");
  return (
    <>
      <PageTitle
        title="Usuarios"
        description="Administrador: acceso a todo. Editor: solo portafolio, testimonios y textos. La persona invitada recibe un correo para crear su contraseña."
      />
      <UsersManager users={data ?? []} meId={me.id} />
    </>
  );
}
