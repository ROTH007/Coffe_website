import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-body text-sm tracking-wide transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee disabled:cursor-not-allowed disabled:opacity-60";
const variants = {
  primary: "bg-espresso text-white hover:bg-coffee",
  secondary: "border border-espresso text-espresso hover:bg-espresso hover:text-white",
  ghost: "text-espresso hover:text-coffee underline underline-offset-4",
};

export default function Button({ to, href, variant = "primary", className = "", children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
