import { FileText, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { profile } from "../../data/profile";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "Experience", to: "/experience" },
  { label: "About", to: "/about" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const location = useLocation();
  const contactIsActive =
    location.pathname === "/about" && location.hash === "#contact";
  const closeMenu = () => setIsMenuOpen(false);
  const closeMenuAndFocusToggle = () => {
    closeMenu();
    toggleRef.current?.focus();
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="sticky top-0 z-50 px-4 pt-4 sm:px-5 lg:px-8 xl:fixed xl:inset-x-0"
      onKeyDown={(event) => {
        if (isMenuOpen && event.key === "Escape") {
          closeMenuAndFocusToggle();
        }
      }}
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="rounded-[1.75rem] border border-white/70 border-b-slate-200/80 bg-white/85 px-4 py-3 shadow-[0_18px_60px_-40px_rgba(15,23,42,0.45)] backdrop-blur-md sm:px-6">
          <div className="flex items-center justify-between gap-3 sm:gap-6">
            <Link to="/" onClick={closeMenu} className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 sm:tracking-[0.24em]">
                {profile.name}
              </p>
              <p className="mt-1 text-xs font-semibold tracking-tight text-slate-950 sm:text-lg xl:truncate">
                {profile.headline}
              </p>
            </Link>

            <div className="hidden items-center gap-1 xl:flex">
              {navItems.map((item) => (
                <NavItem
                  key={item.to}
                  label={item.label}
                  suppressActive={item.to === "/about" && contactIsActive}
                  to={item.to}
                />
              ))}
              <ContactAction
                className="ml-2"
                isActive={contactIsActive}
              />
              <ResumeLink />
            </div>

            <button
              ref={toggleRef}
              type="button"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:border-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 xl:hidden"
              onClick={() => setIsMenuOpen((value) => !value)}
              aria-controls="mobile-navigation"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          hidden={!isMenuOpen}
          className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain rounded-3xl border border-white/70 bg-white/95 p-4 shadow-lg backdrop-blur-xl xl:hidden"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <MobileNavItem
                key={item.to}
                label={item.label}
                onClick={closeMenu}
                suppressActive={item.to === "/about" && contactIsActive}
                to={item.to}
              />
            ))}
            <ContactAction
              className="mt-2 w-full justify-center"
              isActive={contactIsActive}
              mobile
              onClick={closeMenu}
            />
            <ResumeLink mobile onClick={closeMenuAndFocusToggle} />
          </div>
        </div>
      </div>
    </nav>
  );
}

function ResumeLink({ mobile = false, onClick }) {
  return (
    <a
      href={profile.resumeHref}
      download
      onClick={onClick}
      className={`inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold text-slate-700 underline-offset-4 hover:text-teal-800 hover:underline focus-visible:outline-2 focus-visible:outline-teal-700 ${mobile ? "w-full justify-center" : "ml-1"}`}
    >
      <FileText aria-hidden="true" className="size-4 shrink-0 text-slate-500" />
      {mobile ? "Download résumé" : "Résumé"}
    </a>
  );
}

function NavItem({ label, suppressActive = false, to }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      className={({ isActive }) => {
        const showActive = isActive && !suppressActive;

        return [
          "rounded-full px-4 py-2 text-sm font-semibold transition",
          showActive
            ? "bg-slate-950 text-white"
            : "text-slate-600 hover:text-teal-800",
        ].join(" ");
      }}
    >
      {label}
    </NavLink>
  );
}

function ContactAction({
  className = "",
  isActive,
  mobile = false,
  onClick,
}) {
  const classes = [
    "inline-flex items-center rounded-full border px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-teal-950/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2",
    isActive
      ? "border-teal-800 bg-teal-800 ring-2 ring-teal-200"
      : "border-teal-700 bg-teal-700 hover:-translate-y-0.5 hover:bg-teal-800",
    mobile ? "min-h-11" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link
      to="/about#contact"
      aria-current={isActive ? "location" : undefined}
      className={classes}
      onClick={onClick}
    >
      Contact
    </Link>
  );
}

function MobileNavItem({
  label,
  onClick,
  suppressActive = false,
  to,
}) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      onClick={onClick}
      className={({ isActive }) => {
        const showActive = isActive && !suppressActive;

        return [
          "rounded-2xl px-4 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-500",
          showActive
            ? "bg-slate-950 text-white"
            : "bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-950",
        ].join(" ");
      }}
    >
      {label}
    </NavLink>
  );
}
