"use client";
import { useState, useTransition } from "react";
import { deleteUser, inviteUser, setUserRole } from "@/app/admin/actions";
import { toast } from "./toast";

type Profile = { id: string; email: string | null; full_name: string | null; role: "admin" | "editor" | null; created_at: string };

export function UsersManager({ users, meId }: { users: Profile[]; meId: string }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"admin" | "editor">("editor");
  const [pending, start] = useTransition();

  const invite = (e: React.FormEvent) => {
    e.preventDefault();
    start(async () => {
      const r = await inviteUser(email, role);
      if (r.ok) {
        toast(`Invitación enviada a ${email}`);
        setEmail("");
      } else toast(r.error, "error");
    });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={invite} className="card grid gap-3 p-5 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <div>
          <label htmlFor="inv-email" className="field-label">
            Correo de la persona
          </label>
          <input id="inv-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
        </div>
        <div>
          <label htmlFor="inv-role" className="field-label">
            Rol
          </label>
          <select id="inv-role" value={role} onChange={(e) => setRole(e.target.value as "admin" | "editor")} className="field">
            <option value="editor">Editor</option>
            <option value="admin">Administrador</option>
          </select>
        </div>
        <button type="submit" disabled={pending} className="btn-primary min-h-11">
          Enviar invitación
        </button>
      </form>

      <ul className="space-y-3">
        {users.map((u) => (
          <li key={u.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="truncate font-semibold">
                {u.email}
                {u.id === meId && <span className="ml-2 text-sm font-normal text-pizarra">(tú)</span>}
              </p>
              <p className="text-sm text-pizarra">{u.role ? (u.role === "admin" ? "Administrador" : "Editor") : "Sin acceso"}</p>
            </div>
            {u.id !== meId && (
              <div className="flex items-center gap-2">
                <label className="sr-only" htmlFor={`r-${u.id}`}>
                  Rol de {u.email}
                </label>
                <select
                  id={`r-${u.id}`}
                  value={u.role ?? ""}
                  onChange={(e) =>
                    start(async () => {
                      const v = e.target.value as "admin" | "editor" | "";
                      const r = await setUserRole(u.id, v || null);
                      if (r.ok) toast("Rol actualizado");
                      else toast(r.error, "error");
                    })
                  }
                  className="field w-auto py-2"
                >
                  <option value="editor">Editor</option>
                  <option value="admin">Administrador</option>
                  <option value="">Sin acceso</option>
                </select>
                <button
                  type="button"
                  onClick={() => {
                    if (!window.confirm(`¿Eliminar la cuenta de ${u.email}?`)) return;
                    start(async () => {
                      const r = await deleteUser(u.id);
                      if (r.ok) toast("Cuenta eliminada");
                      else toast(r.error, "error");
                    });
                  }}
                  className="min-h-10 px-2 text-sm font-semibold text-[#B42318]"
                >
                  Eliminar
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
