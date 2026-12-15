export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "light",
  align = "left",
  as: Tag = "h2",
  id,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={dark ? "eyebrow-dark" : "eyebrow-light"}>
          <span aria-hidden="true" className="inline-flex h-3 items-end gap-[2px]">
            {[0.5, 0.8, 1].map((h, i) => (
              <span key={i} className={`w-[3px] rounded-full ${dark ? "bg-cian" : "bg-pulso-dark"}`} style={{ height: `${h * 100}%` }} />
            ))}
          </span>
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={`mt-3 text-[2rem] leading-[1.08] font-bold sm:text-[2.6rem] ${dark ? "text-white" : "text-tinta"}`}
      >
        {title}
      </Tag>
      {subtitle && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-niebla" : "text-pizarra"}`}>{subtitle}</p>}
    </div>
  );
}
