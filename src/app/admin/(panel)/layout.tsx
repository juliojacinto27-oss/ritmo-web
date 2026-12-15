import { Suspense } from "react";
import { requireStaff } from "@/lib/auth";
import { hasSupabase } from "@/lib/env";
import { createSessionClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { AuthCard } from "@/components/admin/AuthCard";
import { LogoMark } from "@/components/site/Logo";

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-dvh place-items-center bg-nube" role="status">
          <LogoMark size={44} className="animate-pulse" />
          <span className="sr-only">Cargando panel…</span>
        </div>
      }
    >
      <Guarded>{children}</Guarded>
    </Suspense>
  );
}

async function Guarded({ children }: { children: React.ReactNode }) {
  if (!hasSupabase()) return <AuthCard title="Panel de administración">{null}</AuthCard>;
  const staff = await requireStaff();
  const db = await createSessionClient();
  const { data } = await db.from("site_snapshots").select("created_at").order("id", { ascending: false }).limit(1).maybeSingle();
  return (
    <AdminShell role={staff.role} email={staff.email} lastPublished={(data?.created_at as string) ?? null}>
      {children}
    </AdminShell>
  );
}
