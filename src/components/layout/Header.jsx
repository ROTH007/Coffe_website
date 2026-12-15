import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import Container from "../ui/Container";

const navLinks = [
  { to: "/our-cafe", key: "nav.ourCafe" },
  { to: "/our-coffee", key: "nav.ourCoffee" },
  { to: "/our-story", key: "nav.ourStory" },
  { to: "/journal", key: "nav.journal" },
  { to: "/contact", key: "nav.contact" },
];

export default function Header() {
  const { lang, toggleLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleButtonRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const linkClass = ({ isActive }) =>
    `font-body text-sm tracking-wide transition-colors ${
      isActive ? "text-espresso" : "text-coffee hover:text-espresso"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-sand/70 bg-white/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link to="/" className="font-display text-xl tracking-wide text-espresso" onClick={() => setOpen(false)}>
          KAMPOT BREW
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {t(link.key)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t("nav.switchLanguage")}
            className="flex items-center gap-1.5 rounded-full border border-sand px-3 py-1.5 font-body text-xs font-semibold uppercase tracking-wide text-coffee transition-colors hover:border-coffee focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee"
          >
            <Globe className="h-3.5 w-3.5" strokeWidth={1.75} />
            {lang === "en" ? "ខ្មែរ" : "EN"}
          </button>

          <button
            ref={toggleButtonRef}
            type="button"
            className="rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee lg:hidden"
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6 text-espresso" /> : <Menu className="h-6 w-6 text-espresso" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav
          id="mobile-nav"
          ref={menuRef}
          aria-label="Mobile"
          className="flex flex-col border-t border-sand/70 bg-white px-6 py-4 lg:hidden"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `border-b border-sand/50 py-3 font-body text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee ${
                  isActive ? "text-espresso" : "text-coffee"
                }`
              }
            >
              {t(link.key)}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
