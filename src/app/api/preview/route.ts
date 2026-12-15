import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { getStaff } from "@/lib/auth";

/** Activa (o desactiva con ?off=1) la vista previa de cambios sin publicar. Solo personal del panel. */
export async function GET(req: NextRequest) {
  const url = req.nextUrl;
  const draft = await draftMode();
  if (url.searchParams.has("off")) {
    draft.disable();
    return NextResponse.redirect(new URL("/", url));
  }
  const staff = await getStaff();
  if (!staff) return NextResponse.redirect(new URL("/admin/login", url));
  draft.enable();
  const path = url.searchParams.get("path") ?? "/";
  const safe = path.startsWith("/") && !path.startsWith("//") ? path : "/";
  return NextResponse.redirect(new URL(safe, url));
}
