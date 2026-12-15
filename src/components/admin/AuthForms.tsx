"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";

function Message({ kind, children }: { kind: "error" | "ok"; children: React.ReactNode }) {
  return (
    <p role={kind === "error" ? "alert" : "status"} className={`rounded-xl px-4 py-3 text-sm font-medium ${kind === "error" ? "bg-[#FEF3F2] text-[#B42318]" : "bg-[#ECFDF3] text-[#05603A]"}`}>
      {children}
    </p>
  );
}

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [error, setError] = useState<string | null>(params.get("error") === "enlace" ? "El enlace no es válido o ya expiró. Pide uno nuevo." : null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError(null);
    const { error } = await getBrowserClient().auth.signInWithPassword({
      email: String(f.get("email")).trim(),
      password: String(f.get("password")),
    });
    setBusy(false);
    if (error) return setError("Correo o contraseña incorrectos.");
    router.replace("/admin");
    router.refresh();
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label htmlFor="email" className="field-label">
          Correo
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className="field" />
      </div>
      <div>
        <label htmlFor="password" className="field-label">
          Contraseña
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="field" />
      </div>
      {error && <Message kind="error">{error}</Message>}
      <button type="submit" disabled={busy} className="btn-primary w-full">
        {busy ? "Entrando…" : "Entrar"}
      </button>
      <p className="text-center text-sm">
        <Link href="/admin/recuperar" className="font-semibold text-pulso-dark underline-offset-2 hover:underline">
          ¿Olvidaste tu contraseña?
        </Link>
      </p>
    </form>
  );
}

export function RecoverForm() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email")).trim();
    setBusy(true);
    const { error } = await getBrowserClient().auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/confirm?next=/admin/nueva-contrasena`,
    });
    setBusy(false);
    if (error && /rate/i.test(error.message)) return setError("Espera un minuto antes de pedir otro correo.");
    setSent(true); // No revelamos si el correo existe o no.
  };
  if (sent)
    return (
      <div className="space-y-4">
        <Message kind="ok">Si el correo está registrado, te llegará un enlace para crear una nueva contraseña. Revisa también tu carpeta de spam.</Message>
        <Link href="/admin/login" className="btn-ghost w-full">
          Volver a entrar
        </Link>
      </div>
    );
  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label htmlFor="email" className="field-label">
          Correo
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className="field" />
      </div>
      {error && <Message kind="error">{error}</Message>}
      <button type="submit" disabled={busy} className="btn-primary w-full">
        {busy ? "Enviando…" : "Enviarme el enlace"}
      </button>
      <p className="text-center text-sm">
        <Link href="/admin/login" className="font-semibold text-pulso-dark">
          Volver
        </Link>
      </p>
    </form>
  );
}

export function NewPasswordForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const p1 = String(f.get("p1"));
    const p2 = String(f.get("p2"));
    if (p1.length < 8) return setError("Usa al menos 8 caracteres.");
    if (p1 !== p2) return setError("Las contraseñas no coinciden.");
    setBusy(true);
    const { error } = await getBrowserClient().auth.updateUser({ password: p1 });
    setBusy(false);
    if (error) return setError(error.message.includes("session") ? "Tu enlace expiró. Pide uno nuevo." : "No se pudo cambiar la contraseña. Intenta con otra.");
    router.replace("/admin");
    router.refresh();
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label htmlFor="p1" className="field-label">
          Nueva contraseña
        </label>
        <input id="p1" name="p1" type="password" autoComplete="new-password" minLength={8} required className="field" />
      </div>
      <div>
        <label htmlFor="p2" className="field-label">
          Repite la contraseña
        </label>
        <input id="p2" name="p2" type="password" autoComplete="new-password" minLength={8} required className="field" />
      </div>
      {error && <Message kind="error">{error}</Message>}
      <button type="submit" disabled={busy} className="btn-primary w-full">
        {busy ? "Guardando…" : "Guardar contraseña"}
      </button>
    </form>
  );
}
