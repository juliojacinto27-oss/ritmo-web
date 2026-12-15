/** Motivo gráfico: las barras del logo. Decorativo. */
export function EqBars({
  className = "",
  bars = [0.35, 0.6, 0.45, 0.8, 1],
  color = "bg-pulso",
  animate = false,
}: {
  className?: string;
  bars?: number[];
  color?: string;
  animate?: boolean;
}) {
  return (
    <span aria-hidden="true" className={`inline-flex items-end gap-[18%] ${className}`}>
      {bars.map((h, i) => (
        <span
          key={i}
          className={`block w-full origin-bottom rounded-full ${color} ${animate ? "animate-eq" : ""}`}
          style={{ height: `${h * 100}%`, animationDelay: animate ? `${i * 0.18}s` : undefined }}
        />
      ))}
    </span>
  );
}
