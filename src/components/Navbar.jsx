import React, { useEffect, useState } from "react";
import {
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Courses", href: "/courses" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#071B35]/15 backdrop-blur-xl shadow-xl shadow-black/20 border-b border-[#D9A52B]/40"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-10 lg:px-14">

        <div className="flex items-center justify-between h-20 md:h-24">

          {/* LOGO */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 shrink-0"
          >
            <div className="w-14 h-14 md:w-[68px] md:h-[68px] rounded-full bg-white p-0.5 shadow-lg overflow-hidden">
              <img
                src="/logo.png"
                alt="Rizen Science Academy"
                className="w-full h-full object-contain rounded-full"
              />
            </div>

            <div className="hidden sm:block">
              <h2 className="text-lg md:text-xl font-bold tracking-wide text-white">
                RIZEN
              </h2>

              <p className="text-[9px] md:text-[10px] tracking-[3px] font-semibold text-[#D9A52B]">
                SCIENCE ACADEMY
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-8">

            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`relative group text-base xl:text-lg font-medium transition-colors duration-300 py-3 ${
                    isActive
                      ? "text-[#E5B744]"
                      : "text-white/90 hover:text-[#E5B744]"
                  }`}
                >
                  {link.name}

                  {/* Hover Underline */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#D9A52B] transition-all duration-300 ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}

          </div>

          {/* ADMISSION BUTTON */}
          <div className="hidden lg:block">
            <Link
              to="/enquirynow"
              className="group inline-flex items-center gap-3 px-6 py-3 bg-[#D9A52B] hover:bg-[#EBC45D] text-[#071B35] font-bold text-sm rounded-sm transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-[#D9A52B]/10"
            >
              Admissions Open

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2 hover:text-[#D9A52B] transition"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}
          </button>

        </div>

        {/* MOBILE NAVIGATION */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            mobileOpen
              ? "max-h-[500px] opacity-100 pb-6"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 border-t border-white/10 pt-4">

            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "text-[#D9A52B] bg-white/5"
                      : "text-white/90 hover:text-[#D9A52B] hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 mx-4 flex items-center justify-center gap-2 bg-[#D9A52B] text-[#071B35] py-3 font-bold text-sm hover:bg-[#EBC45D] transition"
            >
              Admissions Open
              <ArrowRight size={17} />
            </Link>

          </div>
        </div>

      </nav>
    </header>
  );
}

export default Navbar;