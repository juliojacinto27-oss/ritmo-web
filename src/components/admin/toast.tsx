"use client";
import { useEffect, useState } from "react";

type Toast = { id: number; text: string; kind: "ok" | "error" };

/** Muestra un aviso breve en la esquina. Se puede llamar desde cualquier componente cliente. */
export function toast(text: string, kind: Toast["kind"] = "ok") {
  window.dispatchEvent(new CustomEvent("rw-toast", { detail: { text, kind } }));
}

export function Toaster() {
  const [items, setItems] = useState<Toast[]>([]);
  useEffect(() => {
    const on = (e: Event) => {
      const { text, kind } = (e as CustomEvent).detail as Omit<Toast, "id">;
      const id = Date.now() + Math.random();
      setItems((v) => [...v, { id, text, kind }]);
      setTimeout(() => setItems((v) => v.filter((t) => t.id !== id)), kind === "error" ? 7000 : 3500);
    };
    window.addEventListener("rw-toast", on);
    return () => window.removeEventListener("rw-toast", on);
  }, []);
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4 sm:items-end sm:pr-6">
      {items.map((t) => (
        <div
          key={t.id}
          role={t.kind === "error" ? "alert" : "status"}
          className={`pointer-events-auto max-w-sm rounded-2xl px-4 py-3 text-sm font-medium shadow-xl ${
            t.kind === "error" ? "bg-[#B42318] text-white" : "bg-tinta text-white"
          }`}
        >
          {t.kind === "ok" ? "✓ " : ""}
          {t.text}
        </div>
      ))}
    </div>
  );
}
