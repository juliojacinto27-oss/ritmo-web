import "server-only";
import { redirect } from "next/navigation";
import { hasSupabase } from "./env";
import { createSessionClient } from "./supabase/server";

export type Role = "admin" | "editor";
export type Staff = { id: string; email: string; role: Role; name: string | null };

/** Usuario del panel con su rol, o null si no tiene sesión o no tiene acceso. */
export async function getStaff(): Promise<Staff | null> {
  if (!hasSupabase()) return null;
  const supabase = await createSessionClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;
  const { data: profile } = await supabase.from("profiles").select("role, full_name").eq("id", data.user.id).maybeSingle();
  if (!profile?.role) return null;
  return { id: data.user.id, email: data.user.email ?? "", role: profile.role as Role, name: profile.full_name };
}

export async function requireStaff() {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  return staff;
}

export async function requireAdmin() {
  const staff = await requireStaff();
  if (staff.role !== "admin") redirect("/admin?sin-permiso=1");
  return staff;
}

/** Para acciones del servidor: lanza un error en lugar de redirigir. */
export async function assertRole(role: "staff" | "admin") {
  const staff = await getStaff();
  if (!staff) throw new Error("Tu sesión terminó. Vuelve a entrar.");
  if (role === "admin" && staff.role !== "admin") throw new Error("Solo un Administrador puede hacer este cambio.");
  return staff;
}
