import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site } from "../data/site";
import { DiscordIcon, LogoImage } from "./ui";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Past Projects" },
  { to: "/reviews", label: "Reviews" },
  { to: "/services", label: "Services" },
  { to: "/blog", label: "Dev Blog" },
  { to: "/terms", label: "Terms of Service" },
  { to: "/contact", label: "Contact Dev" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-[#0b0618]/85 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Darlington Script — home">
          <LogoImage className="h-11 w-auto max-w-[150px] object-contain text-lg drop-shadow-[0_4px_16px_rgba(139,92,246,0.55)]" />
          <span className="hidden leading-tight min-[420px]:block">
            <span className="block font-[family-name:var(--font-display)] text-base font-bold tracking-tight">
              Darlington <span className="gradient-text">Script</span>
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.22em] text-violet-200/60 uppercase">
              FiveM · RedM Developer
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-[13px] font-semibold whitespace-nowrap transition ${
                  isActive
                    ? "bg-gradient-to-r from-sky-500/20 via-violet-500/20 to-fuchsia-500/20 text-white ring-1 ring-fuchsia-400/40"
                    : "text-violet-100/70 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.discordUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-sheen hidden items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-violet-600 to-fuchsia-600 px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.9)] sm:inline-flex"
          >
            <DiscordIcon size={16} />
            Hire the Dev
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
            aria-label="Mobile"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-gradient-to-r from-sky-500/20 via-violet-500/20 to-fuchsia-500/20 text-white ring-1 ring-fuchsia-400/40"
                        : "text-violet-100/75 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href={site.discordUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-violet-600 to-fuchsia-600 px-4 py-3.5 text-sm font-bold text-white"
              >
                <DiscordIcon size={18} />
                Contact Darlington on Discord
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
