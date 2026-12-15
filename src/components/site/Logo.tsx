type Props = { tone?: "dark" | "light"; className?: string; showText?: boolean; size?: number };

/** Ícono de Ritmo Web: ventana de navegador + ecualizador que sube. */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="10" fill="#3D6BFF" />
      <circle cx="8.6" cy="8.6" r="1.7" fill="#fff" />
      <circle cx="13.6" cy="8.6" r="1.7" fill="#fff" />
      <circle cx="18.6" cy="8.6" r="1.7" fill="#fff" />
      <rect x="8" y="23" width="3.4" height="9" rx="1.7" fill="#fff" />
      <rect x="13.4" y="19" width="3.4" height="13" rx="1.7" fill="#fff" />
      <rect x="18.8" y="21" width="3.4" height="11" rx="1.7" fill="#fff" />
      <rect x="24.2" y="15" width="3.4" height="17" rx="1.7" fill="#fff" />
      <rect x="29.6" y="10" width="3.4" height="22" rx="1.7" fill="#fff" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "", showText = true, size = 36 }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      {showText && (
        <span
          aria-hidden="true"
          className={`font-display text-[1.35rem] leading-none tracking-tight ${tone === "dark" ? "text-white" : "text-tinta"}`}
        >
          <span className="font-bold">RITMO</span>
          <span className="font-normal text-pulso">WEB</span>
        </span>
      )}
      {showText && <span className="sr-only">Ritmo Web</span>}
    </span>
  );
}
