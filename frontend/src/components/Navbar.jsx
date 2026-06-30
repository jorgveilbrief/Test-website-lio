import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Coffee } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const links = [
    { to: "/", label: "Home", id: "nav-home-link" },
    { to: "/over-ons", label: "Over ons", id: "nav-about-link" },
  ];

  const isActive = (to) => location.pathname === to;

  return (
    <nav
      data-testid="navbar"
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-[#FDFBF7]/85 border-b border-[#D5C5B5]/40 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        <Link
          to="/"
          data-testid="nav-logo"
          className="flex items-center gap-2 group"
        >
          <Coffee
            className={`w-6 h-6 transition-colors ${
              scrolled ? "text-[#8B5A2B]" : "text-[#8B5A2B]"
            }`}
          />
          <span className="font-display text-2xl font-bold tracking-tight text-[#2A2421]">
            Lio
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              data-testid={l.id}
              className={`text-sm tracking-wide uppercase font-semibold transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-[#8B5A2B] after:transition-all ${
                isActive(l.to)
                  ? "text-[#8B5A2B] after:w-full"
                  : "text-[#594A42] hover:text-[#8B5A2B] after:w-0 hover:after:w-full"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <button
          data-testid="mobile-menu-toggle"
          className="md:hidden text-[#2A2421]"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="md:hidden bg-[#FDFBF7] border-t border-[#D5C5B5]/40 mt-3"
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                data-testid={`mobile-${l.id}`}
                className={`text-base font-semibold uppercase tracking-wide ${
                  isActive(l.to) ? "text-[#8B5A2B]" : "text-[#594A42]"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
