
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

  // Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling on mobile menu
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Courses", href: "/courses" },
    { name: "Contact Us", href: "/contact" },
  ];

  const isActive = (href) => {
    return (
      location.pathname === href ||
      (href !== "/" && location.pathname.startsWith(href + "/"))
    );
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-100 transition-all duration-500
      ${
        scrolled
          ? "bg-linear-to-r from-white/95 via-slate-50/95 to-blue-50/95 lg:backdrop-blur-xl shadow-md border-b border-blue-200/80"
          : "bg-linear-to-r from-white via-slate-50 to-blue-50/90 border-b border-slate-300"
      }`}
    >
      <nav className="relative mx-auto max-w-360 px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16">

        {/* MAIN NAVBAR */}
        <div className="flex h-16 items-center justify-between md:h-20">

          {/* LOGO */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center gap-2 sm:gap-3"
          >
            <div className="h-12 w-12 overflow-hidden rounded-full bg-white p-0.5 shadow-lg sm:h-14 sm:w-14 md:h-17 md:w-17">
              <img
                src="/logo.png"
                alt="Rizen Science Academy"
                className="h-full w-full rounded-full object-contain"
              />
            </div>

            <div className="block">
              <h2 className="bg-linear-to-r from-[#0B1F3A] via-[#1E3A8A] to-sky-600 bg-clip-text text-base font-extrabold tracking-wide text-transparent sm:text-lg md:text-xl">
                RiZEN
              </h2>

              <p className="text-[8px] font-semibold tracking-[2px] text-[#1E3A8A] sm:text-[9px] md:text-[10px] md:tracking-[3px]">
                SCIENCE ACADEMY
              </p>

              <p className="text-[7px] font-semibold tracking-wide text-gray-600 sm:text-[8px] md:text-[9px]">
                IIT-JEE | NEET | MHTCET
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-7 lg:flex xl:gap-9">

            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`group relative py-3 text-base font-medium transition-colors duration-300 xl:text-lg ${
                    active
                      ? "text-[#1E3A8A] font-semibold"
                      : "text-gray-800 hover:text-[#1E3A8A]"
                  }`}
                >
                  {link.name}

                  {/* Active Underline */}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-[#1E3A8A] transition-all duration-300 ${
                      active
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}

          </div>

          {/* DESKTOP ADMISSION BUTTON */}
          <div className="hidden lg:block">
            <Link
              to="/enquirynow"
              className="group inline-flex items-center gap-3 rounded-sm bg-[#1E3A8A] px-5 py-3 text-sm font-bold text-white shadow-md shadow-gray-900/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#172554] xl:px-6"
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
            className="relative z-110 rounded-lg p-2 text-gray-900 transition hover:bg-gray-200 lg:hidden"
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
          className={`absolute left-0 top-full w-full overflow-hidden border-t border-gray-200 bg-[#F3F4F6] shadow-2xl transition-all duration-500 ease-in-out lg:hidden ${
            mobileOpen
              ? "visible max-h-125 opacity-100"
              : "invisible max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 px-5 pb-6 pt-4 sm:px-8">

            {/* MOBILE LINKS */}
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300 sm:text-base ${
                    active
                      ? "bg-gray-200 text-[#1E3A8A] font-semibold"
                      : "text-gray-800 hover:bg-gray-200/60 hover:text-[#1E3A8A]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* MOBILE ADMISSION BUTTON */}
            <Link
              to="/enquirynow"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex items-center justify-center gap-3 rounded-sm bg-[#1E3A8A] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#172554]"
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
