"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { INDUSTRIES, NOT_SURE, READINESS, quoteSummary } from "@/lib/leads";
import { waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";

type State = {
  industry: string;
  industryOther: string;
  needs: string[];
  has_photos: string;
  has_prices: string;
  name: string;
  business_name: string;
  city: string;
  phone: string;
  consent: boolean;
  website: string;
};

const STEPS = ["Tu negocio", "Lo que necesitas", "Fotos y precios", "Tus datos"];

export function QuoteWizard({
  services,
  whatsapp,
  headingLevel = "h3",
}: {
  services: string[];
  whatsapp: string;
  /** Nivel de los títulos de cada paso (h2 si la sección es el h1 de la página). */
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const [step, setStep] = useState(0);
  const [s, setS] = useState<State>({
    industry: "",
    industryOther: "",
    needs: [],
    has_photos: "",
    has_prices: "",
    name: "",
    business_name: "",
    city: "",
    phone: "",
    consent: false,
    website: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const startedAt = useRef<number>(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus();
  }, [step, status]);

  const set = <K extends keyof State>(k: K, v: State[K]) => {
    setS((prev) => ({ ...prev, [k]: v }));
    setError(null);
  };

  const industry = s.industry === "Otro" ? s.industryOther.trim() || "Otro" : s.industry;
  const payload = {
    name: s.name.trim(),
    business_name: s.business_name.trim(),
    industry,
    city: s.city.trim(),
    needs: s.needs,
    has_photos: s.has_photos,
    has_prices: s.has_prices,
  };
  const waUrl = waLink(whatsapp, quoteSummary(payload));

  const validate = (): string | null => {
    if (step === 0 && !s.industry) return "Elige el tipo de negocio.";
    if (step === 0 && s.industry === "Otro" && s.industryOther.trim().length < 2) return "Cuéntanos qué tipo de negocio tienes.";
    if (step === 1 && !s.needs.length) return "Elige al menos una opción.";
    if (step === 2 && (!s.has_photos || !s.has_prices)) return "Responde las dos preguntas.";
    if (step === 3) {
      if (s.name.trim().length < 2) return "Escribe tu nombre.";
      if (s.city.trim().length < 2) return "Escribe tu ciudad.";
      if (s.phone && !/^[\d\s()+-]{10,20}$/.test(s.phone)) return "Revisa tu número de WhatsApp (10 dígitos).";
      if (!s.consent) return "Necesitamos tu autorización para usar tus datos.";
    }
    return null;
  };

  const next = () => {
    const e = validate();
    if (e) return setError(e);
    setStep((v) => v + 1);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) return next();
    const err = validate();
    if (err) return setError(err);
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "cotizador",
          ...payload,
          phone: s.phone.trim(),
          consent: s.consent,
          website: s.website,
          started_at: startedAt.current,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("generate_lead", { source: "cotizador", industry });
      setStatus("done");
      // Abrimos WhatsApp con el resumen listo para enviar.
      setTimeout(() => window.location.assign(waUrl), 900);
    } catch {
      setStatus("failed");
    }
  };

  if (status === "done" || status === "failed") {
    return (
      <div className="text-center" aria-live="polite">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-wa text-tinta">
          <Icon name={status === "done" ? "check" : "whatsapp"} className="size-7" />
        </span>
        <H ref={heading} tabIndex={-1} className="mt-5 text-2xl font-bold text-white outline-none">
          {status === "done" ? "¡Listo! Ya casi terminamos" : "Envíanos tu solicitud por WhatsApp"}
        </H>
        <p className="mx-auto mt-2 max-w-md text-niebla">
          {status === "done"
            ? "Estamos abriendo WhatsApp con tu resumen. Solo presiona enviar y te respondemos con tu cotización."
            : "No pudimos guardar tus datos en este momento, pero tu resumen ya está listo para enviarlo por WhatsApp."}
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          data-location="cotizador"
          className="btn-wa mt-7"
        >
          <Icon name="whatsapp" className="size-5" /> Enviar por WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      {/* Progreso: las barras del logo que suben */}
      <div className="flex items-end gap-3">
        <div aria-hidden="true" className="flex h-10 items-end gap-1.5">
          {STEPS.map((_, i) => (
            <span
              key={i}
              className={`w-2.5 rounded-full transition-all duration-500 ${i <= step ? "bg-cian" : "bg-white/15"}`}
              style={{ height: `${40 + i * 20}%` }}
            />
          ))}
        </div>
        <p className="text-sm text-niebla">
          Paso {step + 1} de {STEPS.length} · <span className="font-semibold text-white">{STEPS[step]}</span>
        </p>
      </div>

      <div className="mt-7 min-h-[17rem]">
        {step === 0 && (
          <fieldset>
            <legend className="contents">
              <H ref={heading} tabIndex={-1} className="text-xl font-semibold text-white outline-none">
                ¿Qué tipo de negocio tienes?
              </H>
            </legend>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {INDUSTRIES.map((o) => (
                <Choice key={o} type="radio" name="industry" label={o} checked={s.industry === o} onChange={() => set("industry", o)} />
              ))}
            </div>
            {s.industry === "Otro" && (
              <div className="mt-4">
                <label htmlFor="q-other" className="mb-1.5 block text-sm font-medium text-white">
                  ¿Cuál?
                </label>
                <input id="q-other" className="field-dark" value={s.industryOther} onChange={(e) => set("industryOther", e.target.value)} maxLength={60} />
              </div>
            )}
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend className="contents">
              <H ref={heading} tabIndex={-1} className="text-xl font-semibold text-white outline-none">
                ¿Qué necesitas? <span className="text-base font-normal text-niebla">(puedes elegir varias)</span>
              </H>
            </legend>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {[...services, NOT_SURE].map((o) => (
                <Choice
                  key={o}
                  type="checkbox"
                  name="needs"
                  label={o}
                  checked={s.needs.includes(o)}
                  onChange={(on) => set("needs", on ? [...s.needs, o] : s.needs.filter((x) => x !== o))}
                />
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <div>
            <H ref={heading} tabIndex={-1} className="text-xl font-semibold text-white outline-none">
              ¿Ya tienes fotos y precios?
            </H>
            <p className="mt-1 text-sm text-niebla">No pasa nada si todavía no: te orientamos.</p>
            {(
              [
                ["has_photos", "¿Tienes fotos de tus productos o de tu negocio?"],
                ["has_prices", "¿Tienes tu lista de precios?"],
              ] as const
            ).map(([key, q]) => (
              <fieldset key={key} className="mt-6">
                <legend className="text-[15px] font-medium text-white">{q}</legend>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {READINESS.map((o) => (
                    <Choice key={o} type="radio" name={key} label={o} checked={s[key] === o} onChange={() => set(key, o)} compact />
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        )}

        {step === 3 && (
          <div>
            <H ref={heading} tabIndex={-1} className="text-xl font-semibold text-white outline-none">
              ¿A quién le enviamos la cotización?
            </H>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <TextField id="q-name" label="Tu nombre" required value={s.name} onChange={(v) => set("name", v)} autoComplete="name" />
              <TextField id="q-business" label="Nombre de tu negocio" value={s.business_name} onChange={(v) => set("business_name", v)} autoComplete="organization" />
              <TextField id="q-city" label="Ciudad" required value={s.city} onChange={(v) => set("city", v)} autoComplete="address-level2" />
              <TextField
                id="q-phone"
                label="Tu WhatsApp (opcional)"
                value={s.phone}
                onChange={(v) => set("phone", v)}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="10 dígitos"
              />
            </div>
            {/* Campo trampa para robots: las personas no lo ven */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="q-website">No llenar este campo</label>
              <input id="q-website" tabIndex={-1} autoComplete="off" value={s.website} onChange={(e) => set("website", e.target.value)} />
            </div>
            <label className="mt-5 flex items-start gap-3 text-sm text-niebla">
              <input
                type="checkbox"
                checked={s.consent}
                onChange={(e) => set("consent", e.target.checked)}
                className="mt-0.5 size-5 shrink-0 accent-cian"
              />
              <span>
                Acepto que Ritmo Web use mis datos para enviarme la cotización, según el{" "}
                <Link href="/aviso-de-privacidad" className="font-semibold text-white underline underline-offset-2" target="_blank">
                  aviso de privacidad
                </Link>
                .
              </span>
            </label>
          </div>
        )}
      </div>

      <p role="alert" aria-live="assertive" className="mt-4 min-h-6 text-sm font-medium text-[#FFB4B4]">
        {error}
      </p>

      <div className="mt-3 flex items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" onClick={() => setStep((v) => v - 1)} className="btn-ghost-dark">
            Atrás
          </button>
        ) : (
          <span />
        )}
        {step < 3 ? (
          <button type="button" onClick={next} className="btn-primary">
            Siguiente <Icon name="arrow" className="size-4" />
          </button>
        ) : (
          <button type="submit" disabled={status === "sending"} className="btn-wa">
            <Icon name="whatsapp" className="size-5" />
            {status === "sending" ? "Enviando…" : "Enviar por WhatsApp"}
          </button>
        )}
      </div>
    </form>
  );
}

function Choice({
  type,
  name,
  label,
  checked,
  onChange,
  compact,
}: {
  type: "radio" | "checkbox";
  name: string;
  label: string;
  checked: boolean;
  onChange: (on: boolean) => void;
  compact?: boolean;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-2xl border text-[15px] font-medium transition has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cian ${
        compact ? "justify-center px-3 py-3 text-center" : "px-4 py-3.5"
      } ${checked ? "border-cian bg-cian/10 text-white" : "border-white/12 bg-white/[0.03] text-niebla hover:border-white/30"}`}
    >
      <input type={type} name={name} checked={checked} onChange={(e) => onChange(e.target.checked)} className="sr-only" />
      {!compact && (
        <span
          aria-hidden="true"
          className={`grid size-5 shrink-0 place-items-center border ${type === "radio" ? "rounded-full" : "rounded-md"} ${
            checked ? "border-cian bg-cian text-tinta" : "border-white/30"
          }`}
        >
          {checked && <Icon name="check" className="size-3.5" />}
        </span>
      )}
      {label}
    </label>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  required,
  ...rest
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-white">
        {label}
        {required && <span className="text-cian"> *</span>}
      </label>
      <input id={id} className="field-dark" value={value} onChange={(e) => onChange(e.target.value)} required={required} maxLength={80} {...rest} />
    </div>
  );
}
