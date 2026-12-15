export default function Badge({ children, active = false, as: Tag = "span", className = "", ...props }) {
  return (
    <Tag
      className={`inline-flex items-center rounded-full border px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee ${
        active
          ? "border-espresso bg-espresso text-white"
          : "border-sand text-coffee hover:border-coffee"
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
