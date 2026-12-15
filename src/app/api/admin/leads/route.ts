import ExcelJS from "exceljs";
import { NextResponse, type NextRequest } from "next/server";
import { getStaff } from "@/lib/auth";
import { LEAD_STATUSES } from "@/lib/leads";
import { createSessionClient } from "@/lib/supabase/server";

const COLUMNS = [
  { key: "created_at", header: "Fecha" },
  { key: "source", header: "Origen" },
  { key: "name", header: "Nombre" },
  { key: "business_name", header: "Negocio" },
  { key: "industry", header: "Giro" },
  { key: "city", header: "Ciudad" },
  { key: "phone", header: "WhatsApp" },
  { key: "needs", header: "Servicio de interés" },
  { key: "has_photos", header: "¿Tiene fotos?" },
  { key: "has_prices", header: "¿Tiene precios?" },
  { key: "message", header: "Mensaje" },
  { key: "status", header: "Estado" },
  { key: "notes", header: "Notas" },
] as const;

const statusLabel = (v: string) => LEAD_STATUSES.find((s) => s.value === v)?.label ?? v;

/** Exporta los prospectos a Excel (.xlsx) o CSV. Solo Administradores. */
export async function GET(req: NextRequest) {
  const staff = await getStaff();
  if (!staff || staff.role !== "admin") return NextResponse.json({ error: "No autorizado" }, { status: 403 });

  const db = await createSessionClient();
  const { data, error } = await db.from("leads").select("*").order("created_at", { ascending: false }).limit(10000);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const rows = (data ?? []).map((l) => ({
    ...l,
    created_at: new Date(l.created_at).toLocaleString("es-MX", { timeZone: "America/Mexico_City" }),
    needs: (l.needs ?? []).join(", "),
    status: statusLabel(l.status),
    source: l.source === "contacto" ? "Formulario" : "Cotizador",
  })) as Record<string, unknown>[];

  const stamp = new Date().toISOString().slice(0, 10);
  if (req.nextUrl.searchParams.get("format") === "csv") {
    const esc = (v: unknown) => {
      let s = v == null ? "" : String(v);
      if (/^[=+\-@]/.test(s)) s = `'${s}`; // evita fórmulas al abrir en Excel
      return `"${s.replace(/"/g, '""')}"`;
    };
    const csv = [COLUMNS.map((c) => esc(c.header)).join(","), ...rows.map((r) => COLUMNS.map((c) => esc(r[c.key])).join(","))].join("\r\n");
    return new NextResponse(`﻿${csv}`, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="prospectos-ritmo-web-${stamp}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }

  const wb = new ExcelJS.Workbook();
  wb.creator = "Ritmo Web";
  const ws = wb.addWorksheet("Prospectos", { views: [{ state: "frozen", ySplit: 1 }] });
  ws.columns = COLUMNS.map((c) => ({ header: c.header, key: c.key, width: c.key === "message" || c.key === "notes" ? 40 : 20 }));
  ws.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  ws.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0A1330" } };
  rows.forEach((r) => ws.addRow(r));
  ws.autoFilter = { from: "A1", to: { row: 1, column: COLUMNS.length } };
  const buf = await wb.xlsx.writeBuffer();
  return new NextResponse(buf as ArrayBuffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="prospectos-ritmo-web-${stamp}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}
