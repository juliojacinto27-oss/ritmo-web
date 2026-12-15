"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { Icon } from "./Icon";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = {
      source: "contacto",
      name: String(f.get("name") ?? "").trim(),
      phone: String(f.get("phone") ?? "").trim(),
      business_name: String(f.get("business") ?? "").trim(),
      message: String(f.get("message") ?? "").trim(),
      consent: f.get("consent") === "on",
      website: String(f.get("website") ?? ""),
      started_at: startedAt.current,
    };
    if (body.name.length < 2) return setError("Escribe tu nombre.");
    if (!body.phone && body.message.length < 5) return setError("Escribe tu WhatsApp o tu mensaje.");
    if (body.phone && !/^[\d\s()+-]{10,20}$/.test(body.phone)) return setError("Revisa tu número (10 dígitos).");
    if (!body.consent) return setError("Necesitamos tu autorización para usar tus datos.");
    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.status === 429) throw new Error("Recibimos varios mensajes desde tu conexión. Intenta en unos minutos o escríbenos por WhatsApp.");
      if (!res.ok) throw new Error("No pudimos enviar tu mensaje. Escríbenos por WhatsApp, por favor.");
      track("generate_lead", { source: "contacto" });
      setStatus("done");
    } catch (err) {
      setError((err as Error).message);
      setStatus("idle");
    }
  };

  if (status === "done") {
    return (
      <div className="py-10 text-center" role="status">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-cian text-tinta">
          <Icon name="check" className="size-7" />
        </span>
        <p className="mt-4 font-display text-2xl font-bold text-white">¡Gracias por escribirnos!</p>
        <p className="mt-2 text-niebla">Te contactamos pronto, normalmente el mismo día hábil.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-white">
            Nombre <span className="text-cian">*</span>
          </label>
          <input id="c-name" name="name" className="field-dark" autoComplete="name" required maxLength={80} />
        </div>
        <div>
          <label htmlFor="c-phone" className="mb-1.5 block text-sm font-medium text-white">
            WhatsApp
          </label>
          <input id="c-phone" name="phone" type="tel" inputMode="tel" className="field-dark" autoComplete="tel" placeholder="10 dígitos" maxLength={20} />
        </div>
      </div>
      <div>
        <label htmlFor="c-business" className="mb-1.5 block text-sm font-medium text-white">
          Negocio
        </label>
        <input id="c-business" name="business" className="field-dark" autoComplete="organization" maxLength={120} />
      </div>
      <div>
        <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium text-white">
          ¿En qué te ayudamos?
        </label>
        <textarea id="c-message" name="message" rows={4} className="field-dark resize-y" maxLength={1500} />
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="c-website">No llenar este campo</label>
        <input id="c-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex items-start gap-3 text-sm text-niebla">
        <input type="checkbox" name="consent" className="mt-0.5 size-5 shrink-0 accent-cian" />
        <span>
          Acepto el{" "}
          <Link href="/aviso-de-privacidad" className="font-semibold text-white underline underline-offset-2">
            aviso de privacidad
          </Link>
          .
        </span>
      </label>
      <p role="alert" className="min-h-5 text-sm font-medium text-[#FFB4B4]">
        {error}
      </p>
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto">
        {status === "sending" ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  );
}
