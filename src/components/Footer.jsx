import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { ACADEMY_INFO } from "../data/academyInfo"

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Contact Us", href: "/contact" },
];

const CONTACT_INFO = [
  {
    label: "Call Us",
    value: ACADEMY_INFO.phoneDisplay,
    href: ACADEMY_INFO.phoneHref,
    icon: FaPhoneAlt,
  },
  {
    label: "Email",
    value: ACADEMY_INFO.email,
    href: ACADEMY_INFO.emailHref,
    icon: FaEnvelope,
  },
  {
    label: "Location",
    value: ACADEMY_INFO.address.display,
    href: null,
    icon: FaMapMarkerAlt,
  },
];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1E6xJfPTAk/",
    icon: FaFacebookF,
    hoverClass: "hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rizenscienceacademy?evlk=aGp6ZHdmb2JiZTV2",
    icon: FaInstagram,
    hoverClass:
      "hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:border-transparent hover:text-white",
  },
];

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="bg-linear-to-br from-[#061224] via-[#0B1F3A] to-[#102A4C] text-slate-100 border-t-4 border-sky-500">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Left Side: Logo & Academy Info */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left gap-4">
            <Link to="/" className="shrink-0">
              <img
                src="/logo.png"
                alt="Rizen Science Academy Logo"
                className="h-20 w-20 rounded-full bg-white p-1 object-contain shadow-md ring-2 ring-sky-400/50"
              />
            </Link>
            <div>
              <h2 className="bg-linear-to-r from-white to-sky-300 bg-clip-text text-lg font-bold tracking-wide text-transparent">
                RiZEN SCIENCE ACADEMY
              </h2>
              <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                Classroom coaching in Sadar, Nagpur for IIT-JEE, NEET, MHT-CET and NDA.
              </p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-col items-center sm:items-start"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-3">
              Quick Links
            </h3>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 sm:flex-col sm:gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm font-medium text-slate-200 transition-colors duration-200 hover:text-sky-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info: Call Us, Email, Location */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-3">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {CONTACT_INFO.map(({ label, value, href, icon: Icon }) => (
                <li
                  key={label}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-sky-300 border border-sky-400/30">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="text-left">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="wrap-break-word font-medium text-white transition-colors duration-200 hover:text-sky-300"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-white">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side: Social Icons */}
          <div className="flex flex-col items-center sm:items-start lg:items-end">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-3">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon, hoverClass }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-200 ${hoverClass}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-white/15 pt-6 flex flex-col items-center justify-between gap-2 text-center text-xs sm:text-sm text-slate-300 sm:flex-row">
          <p>
            &copy; {CURRENT_YEAR} Rizen Science Academy. All rights reserved.
          </p>
          <p>
            Website Design and Developed by{" "}
            <span className="font-semibold text-sky-300">Royals Webtech</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
