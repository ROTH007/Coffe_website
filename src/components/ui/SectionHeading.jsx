export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl leading-tight text-espresso sm:text-4xl">{title}</h2>
      {description && <p className="font-body text-base text-coffee">{description}</p>}
    </div>
  );
}
