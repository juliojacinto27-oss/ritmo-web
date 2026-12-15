import "server-only";
import { createServerClient } from "@supabase/ssr";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "../env";

/** Cliente con la sesión del usuario del panel (respeta RLS). */
export async function createSessionClient() {
  const cookieStore = await cookies();
  // supabase-js lee la hora para validar la sesión: se hace en cada visita, no al prerenderizar.
  await io();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // En componentes de servidor no se pueden escribir cookies; el proxy refresca la sesión.
        }
      },
    },
  });
}
