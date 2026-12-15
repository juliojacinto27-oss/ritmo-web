import "server-only";
import { z } from "zod";

const optionalText = (max: number) => z.string().trim().max(max, `Máximo ${max} caracteres`).optional().default("");

export const leadSchema = z
  .object({
    source: z.enum(["cotizador", "contacto"]),
    name: z.string().trim().min(2, "Escribe tu nombre").max(80, "Nombre demasiado largo"),
    business_name: optionalText(120),
    industry: optionalText(80),
    city: optionalText(80),
    phone: optionalText(20).refine((v) => !v || /^[\d\s()+-]{10,20}$/.test(v), "Revisa tu número (10 dígitos)"),
    needs: z.array(z.string().trim().max(80)).max(15).optional().default([]),
    has_photos: optionalText(20),
    has_prices: optionalText(20),
    message: optionalText(1500),
    consent: z.literal(true, { message: "Necesitamos tu autorización para usar tus datos" }),
    // Anti-spam: campo trampa (debe venir vacío) y tiempo de llenado
    website: z.string().optional().default(""),
    started_at: z.number().optional(),
  })
  .superRefine((v, ctx) => {
    if (v.source === "cotizador" && v.city.length < 2)
      ctx.addIssue({ code: "custom", path: ["city"], message: "Escribe tu ciudad" });
    if (v.source === "contacto" && !v.phone && v.message.length < 5)
      ctx.addIssue({ code: "custom", path: ["message"], message: "Escribe tu mensaje o tu número" });
  });

export type LeadInput = z.input<typeof leadSchema>;
