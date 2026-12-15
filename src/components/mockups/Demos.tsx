/* Páginas de negocios FICTICIOS dibujadas con HTML/CSS para los mockups.
   Cargan al instante, se ven nítidas en cualquier pantalla y no usan fotos de stock. */

import type { MockupKind } from "@/lib/types";

const WaPill = ({ label, className = "" }: { label: string; className?: string }) => (
  <div className={`flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] font-semibold text-[#0A1330] ${className}`}>
    <svg viewBox="0 0 24 24" className="size-[1.1em]" fill="currentColor" aria-hidden="true">
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm4.4 12.4c-.2.5-1.1 1-1.6 1-.4.1-.9.1-1.5-.1-.3-.1-.8-.3-1.3-.5-2.3-1-3.8-3.3-3.9-3.5-.1-.2-.9-1.2-.9-2.3s.6-1.6.8-1.9c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.6c.1.1.1.3 0 .4l-.2.4-.3.4c-.1.1-.2.2-.1.4.1.2.6 1 1.3 1.6.9.8 1.6 1 1.8 1.1.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.5-.1l1.5.7c.2.1.4.2.4.3.1.1.1.6-.1 1.1z" />
    </svg>
    {label}
  </div>
);

/* ---------- Comida: bloques que sugieren fotos de producto ---------- */
const Dish = ({ bg, plate, accent }: { bg: string; plate: string; accent: string }) => (
  <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[0.6rem]" style={{ background: bg }}>
    <div className="aspect-square w-[68%] rounded-full shadow-[0_6px_12px_-6px_rgba(0,0,0,0.5)]" style={{ background: plate }} />
    <div className="absolute aspect-square w-[34%] rounded-full" style={{ background: accent }} />
  </div>
);

const Garment = ({ bg, color, shape = "dress" }: { bg: string; color: string; shape?: "dress" | "top" | "pants" | "bag" }) => {
  const paths: Record<string, string> = {
    dress: "M38 10h24l4 14-6 4 10 52H30l10-52-6-4z",
    top: "M30 16l14-6h12l14 6 8 18-10 4v40H32V38l-10-4z",
    pants: "M32 10h36l4 72H56l-6-46-6 46H28z",
    bag: "M26 38h48l-4 44H30zM38 38c0-14 24-14 24 0",
  };
  return (
    <div className="grid aspect-[4/5] place-items-center overflow-hidden rounded-[0.6rem]" style={{ background: bg }}>
      <svg viewBox="0 0 100 92" className="h-[78%]" aria-hidden="true">
        <path d={paths[shape]} fill={shape === "bag" ? "none" : color} stroke={color} strokeWidth={shape === "bag" ? 6 : 0} strokeLinejoin="round" />
        {shape === "bag" && <path d="M26 38h48l-4 44H30z" fill={color} />}
      </svg>
    </div>
  );
};

/* ============================ CAFETERÍA ============================ */
export function CafePhone() {
  const items = [
    { n: "Latte de la casa", d: "Leche entera o de avena", p: "$55", bg: "#F3E3D0", plate: "#fff", a: "#B07A4F" },
    { n: "Frappé moka", d: "Con crema batida", p: "$70", bg: "#E9D6C4", plate: "#6B4226", a: "#F7EDE2" },
    { n: "Chilaquiles verdes", d: "Con huevo o pollo", p: "$95", bg: "#E5EEDB", plate: "#fff", a: "#4E8A3E" },
  ];
  return (
    <div className="flex h-full flex-col bg-[#FFF8F0] text-[#2E1C10]">
      <div className="flex items-center justify-between px-3.5 pt-8 pb-2">
        <div className="font-display text-[13px] font-bold">Café Marea</div>
        <div className="rounded-full bg-[#E3F5E8] px-2 py-0.5 text-[8.5px] font-semibold text-[#14632F]">Abierto</div>
      </div>
      <div className="mx-3.5 rounded-xl bg-[#3B2416] p-3 text-white">
        <div className="text-[8.5px] tracking-wider text-[#F3D9BF] uppercase">Menú digital</div>
        <div className="font-display text-[14px] leading-tight font-bold">Café de especialidad frente al mar</div>
      </div>
      <div className="no-scrollbar mt-2.5 flex gap-1.5 overflow-hidden px-3.5 text-[9px] font-semibold">
        {["Café", "Frappés", "Desayunos", "Pan"].map((c, i) => (
          <span key={c} className={`shrink-0 rounded-full px-2.5 py-1 ${i === 0 ? "bg-[#C2512B] text-white" : "bg-[#F1E4D6] text-[#5A3A22]"}`}>
            {c}
          </span>
        ))}
      </div>
      <div className="mt-2.5 flex flex-1 flex-col gap-2 px-3.5">
        {items.map((it) => (
          <div key={it.n} className="flex items-center gap-2.5 rounded-xl bg-white p-1.5 shadow-[0_2px_8px_-4px_rgba(59,36,22,0.25)]">
            <div className="w-11 shrink-0">
              <Dish bg={it.bg} plate={it.plate} accent={it.a} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[10.5px] font-semibold">{it.n}</div>
              <div className="truncate text-[8.5px] text-[#6E5442]">{it.d}</div>
              <div className="text-[10.5px] font-bold text-[#A63F1D]">{it.p}</div>
            </div>
            <div className="grid size-6 place-items-center rounded-full bg-[#3B2416] text-[13px] leading-none text-white">+</div>
          </div>
        ))}
      </div>
      <div className="p-3.5">
        <WaPill label="Pedir por WhatsApp · 2" className="py-2 text-[10.5px]" />
      </div>
    </div>
  );
}

export function CafeDesktop() {
  return (
    <div className="flex h-full flex-col bg-[#FFF8F0] text-[#2E1C10]">
      <div className="flex items-center justify-between border-b border-[#EADBCB] px-[4%] py-[1.6%]">
        <div className="font-display text-[2.5cqw] font-bold">Café Marea</div>
        <div className="flex gap-[1.4em] text-[1.75cqw] font-medium text-[#5A3A22]">
          <span>Menú</span>
          <span>Nosotros</span>
          <span>Ubicación</span>
        </div>
        <div className="rounded-full bg-[#3B2416] px-[0.9em] py-[0.35em] text-[1.75cqw] font-semibold text-white">Ver menú</div>
      </div>
      <div className="grid flex-1 grid-cols-[1.1fr_1fr] items-center gap-[4%] px-[4%]">
        <div>
          <div className="text-[1.55cqw] font-semibold tracking-[0.2em] text-[#A63F1D] uppercase">Lázaro Cárdenas, Mich.</div>
          <div className="mt-[0.4em] font-display text-[4.6cqw] leading-[1.05] font-bold">
            Café de especialidad frente al mar
          </div>
          <div className="mt-[0.6em] max-w-[90%] text-[1.75cqw] leading-snug text-[#6E5442]">
            Desayunos, pan recién horneado y café de Michoacán. Pide a domicilio en un mensaje.
          </div>
          <div className="mt-[0.9em] flex gap-[0.5em] text-[1.75cqw]">
            <WaPill label="Pedir por WhatsApp" className="px-[1em] py-[0.5em]" />
            <div className="rounded-full border border-[#3B2416]/30 px-[1em] py-[0.5em] font-semibold">Ver menú</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-[6%]">
          <Dish bg="#F3E3D0" plate="#fff" accent="#B07A4F" />
          <div className="translate-y-[18%]">
            <Dish bg="#E5EEDB" plate="#fff" accent="#4E8A3E" />
          </div>
          <Dish bg="#F6D7C8" plate="#F9EDE3" accent="#C2512B" />
          <div className="translate-y-[18%]">
            <Dish bg="#E9D6C4" plate="#6B4226" accent="#F7EDE2" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-[2%] px-[4%] pb-[3%] text-[1.55cqw]">
        {[
          ["Latte de la casa", "$55"],
          ["Chilaquiles verdes", "$95"],
          ["Pan de elote", "$40"],
        ].map(([n, p]) => (
          <div key={n} className="flex items-center justify-between rounded-[0.5em] bg-white px-[0.8em] py-[0.6em] shadow-sm">
            <span className="font-semibold">{n}</span>
            <span className="font-bold text-[#A63F1D]">{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================ BOUTIQUE ============================ */
export function BoutiquePhone() {
  const products = [
    { n: "Vestido de lino", p: "$590", bg: "#F2E6DF", c: "#C98B73", s: "dress" as const },
    { n: "Blusa bordada", p: "$420", bg: "#E7ECF3", c: "#F8F8F8", s: "top" as const },
    { n: "Jeans mom", p: "$650", bg: "#E4E9F2", c: "#5B7299", s: "pants" as const },
    { n: "Bolsa tejida", p: "$380", bg: "#F4EBDD", c: "#C49A5A", s: "bag" as const },
  ];
  return (
    <div className="flex h-full flex-col bg-[#FBF7F4] text-[#2B1B1E]">
      <div className="flex items-center justify-between px-3.5 pt-8 pb-2">
        <div className="font-display text-[15px] font-bold tracking-[0.3em]">ALBA</div>
        <div className="text-[9px] font-medium text-[#7A5560]">Catálogo</div>
      </div>
      <div className="mx-3.5 rounded-full bg-white px-3 py-1.5 text-[9px] text-[#7A5560] shadow-[0_1px_4px_rgba(43,27,30,0.12)]">Buscar prendas…</div>
      <div className="mx-3.5 mt-2.5 rounded-xl bg-gradient-to-br from-[#B23A5B] to-[#7E2340] p-2.5 text-white">
        <div className="text-[8px] tracking-wider uppercase opacity-90">Nueva colección</div>
        <div className="font-display text-[12.5px] leading-tight font-bold">Verano en la costa</div>
      </div>
      <div className="mt-2.5 grid flex-1 grid-cols-2 content-start gap-2 px-3.5">
        {products.map((p) => (
          <div key={p.n} className="rounded-xl bg-white p-1.5 shadow-[0_2px_8px_-4px_rgba(43,27,30,0.25)]">
            <Garment bg={p.bg} color={p.c} shape={p.s} />
            <div className="mt-1 truncate text-[9.5px] font-semibold">{p.n}</div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#9C2F4E]">{p.p}</span>
              <span className="text-[7.5px] text-[#7A5560]">CH · M · G</span>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3.5">
        <WaPill label="Pedir por WhatsApp" className="py-2 text-[10.5px]" />
      </div>
    </div>
  );
}

/* ============================ BARBERÍA ============================ */
export function BarberPhone() {
  return (
    <div className="flex h-full flex-col bg-[#121212] text-white">
      <div className="px-3.5 pt-8">
        <div className="text-[8.5px] tracking-[0.25em] text-[#E9B44C] uppercase">Barbería</div>
        <div className="font-display text-[16px] leading-tight font-bold">El Faro</div>
        <div className="mt-0.5 text-[8.5px] text-[#C9C9C9]">★★★★★ · Centro, Lázaro Cárdenas</div>
      </div>
      <div className="mt-3 space-y-1.5 px-3.5">
        {[
          ["Corte clásico", "40 min", "$150", true],
          ["Arreglo de barba", "30 min", "$100", false],
          ["Corte + barba", "60 min", "$220", false],
        ].map(([n, t, p, sel]) => (
          <div
            key={n as string}
            className={`flex items-center justify-between rounded-xl border px-2.5 py-2 ${sel ? "border-[#E9B44C] bg-[#E9B44C]/10" : "border-white/10 bg-white/[0.04]"}`}
          >
            <div>
              <div className="text-[10.5px] font-semibold">{n}</div>
              <div className="text-[8.5px] text-[#BDBDBD]">{t}</div>
            </div>
            <div className="text-[11px] font-bold text-[#E9B44C]">{p}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 px-3.5 text-[9.5px] font-semibold">Elige día</div>
      <div className="mt-1.5 grid grid-cols-5 gap-1 px-3.5">
        {[
          ["Lun", "16"],
          ["Mar", "17"],
          ["Mié", "18"],
          ["Jue", "19"],
          ["Vie", "20"],
        ].map(([d, n], i) => (
          <div key={d} className={`rounded-lg py-1 text-center ${i === 1 ? "bg-[#E9B44C] text-[#121212]" : "bg-white/[0.06] text-white"}`}>
            <div className="text-[7.5px]">{d}</div>
            <div className="text-[11px] font-bold">{n}</div>
          </div>
        ))}
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-1 px-3.5">
        {["10:00", "11:30", "13:00", "16:00", "17:30", "19:00"].map((h, i) => (
          <div
            key={h}
            className={`rounded-lg py-1.5 text-center text-[9.5px] font-semibold ${i === 2 ? "bg-white text-[#121212]" : i === 4 ? "bg-white/[0.04] text-white/60 line-through" : "bg-white/[0.06]"}`}
          >
            {h}
          </div>
        ))}
      </div>
      <div className="mt-auto p-3.5">
        <div className="rounded-full bg-[#E9B44C] py-2 text-center text-[10.5px] font-bold text-[#121212]">Apartar cita · Mar 17, 13:00</div>
      </div>
    </div>
  );
}

/* ====================== SERVICIOS PROFESIONALES ===================== */
export function ProPhone() {
  return (
    <div className="flex h-full flex-col bg-white text-[#0F2A2A]">
      <div className="bg-[#0F5E59] px-3.5 pt-8 pb-4 text-white">
        <div className="flex items-center gap-2">
          <div className="grid size-9 place-items-center rounded-full bg-[#D7F0EC] font-display text-[12px] font-bold text-[#0F5E59]">AR</div>
          <div>
            <div className="font-display text-[12.5px] leading-tight font-bold">Lic. Andrea Ruiz</div>
            <div className="text-[8.5px] text-[#CDEDE8]">Contadora pública · Céd. prof.</div>
          </div>
        </div>
        <div className="mt-2.5 text-[10.5px] leading-snug font-semibold">Tus impuestos en orden, sin estrés.</div>
      </div>
      <div className="-mt-2 flex-1 space-y-1.5 rounded-t-2xl bg-white px-3.5 pt-3">
        {[
          ["Declaración anual", "Personas físicas"],
          ["Contabilidad mensual", "Negocios y RESICO"],
          ["Facturación", "Emisión y cancelación"],
          ["Asesoría SAT", "Citas, buzón y multas"],
        ].map(([t, s]) => (
          <div key={t} className="flex items-center gap-2 rounded-xl border border-[#E1ECEA] p-2">
            <div className="size-6 shrink-0 rounded-lg bg-[#E3F3F1]" />
            <div className="min-w-0">
              <div className="truncate text-[10.5px] font-semibold">{t}</div>
              <div className="truncate text-[8.5px] text-[#4F6B69]">{s}</div>
            </div>
          </div>
        ))}
        <div className="mt-2 flex items-center gap-1.5 text-[8.5px] text-[#4F6B69]">
          <span className="size-1.5 rounded-full bg-[#0F5E59]" /> Lun a vie · 9:00 a 18:00
        </div>
      </div>
      <div className="space-y-1.5 p-3.5">
        <div className="rounded-full bg-[#0F5E59] py-2 text-center text-[10.5px] font-semibold text-white">Agendar asesoría</div>
        <WaPill label="Escribir por WhatsApp" className="py-1.5 text-[9.5px]" />
      </div>
    </div>
  );
}

export function MockupScreen({ kind }: { kind: MockupKind }) {
  switch (kind) {
    case "cafe":
      return <CafePhone />;
    case "boutique":
      return <BoutiquePhone />;
    case "barber":
      return <BarberPhone />;
    default:
      return <ProPhone />;
  }
}
