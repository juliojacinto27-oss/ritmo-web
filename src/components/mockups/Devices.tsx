import type { ReactNode } from "react";

/** Marco de celular dibujado con CSS. El contenido es decorativo (role=img). */
export function PhoneFrame({
  children,
  label,
  className = "",
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative aspect-[9/18.5] w-[15.5rem] shrink-0 rounded-[2.6rem] bg-[#05091a] p-[0.55rem] shadow-[0_40px_80px_-30px_rgba(5,9,26,0.85),inset_0_0_0_1.5px_rgba(255,255,255,0.12)] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-white">
        <div className="absolute top-2 left-1/2 z-20 h-[1.15rem] w-[4.6rem] -translate-x-1/2 rounded-full bg-[#05091a]" />
        <div aria-hidden="true" className="h-full w-full select-none">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Marco de laptop dibujado con CSS. */
export function LaptopFrame({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className={`relative w-full ${className}`}>
      <div className="relative mx-auto w-[88%] rounded-t-[1.1rem] bg-[#05091a] p-[0.6rem] pb-[0.7rem] shadow-[0_40px_90px_-40px_rgba(5,9,26,0.9),inset_0_0_0_1.5px_rgba(255,255,255,0.1)]">
        <div className="mx-auto mb-[0.35rem] size-1.5 rounded-full bg-white/20" />
        <div aria-hidden="true" className="@container aspect-[16/10] w-full select-none overflow-hidden rounded-[0.35rem] bg-white">
          {children}
        </div>
      </div>
      <div className="relative mx-auto h-[0.9rem] w-full rounded-b-[1rem] bg-gradient-to-b from-[#c9d1e6] to-[#8e99b8]">
        <div className="absolute top-0 left-1/2 h-[0.35rem] w-[16%] -translate-x-1/2 rounded-b-md bg-[#7a85a6]" />
      </div>
    </div>
  );
}
