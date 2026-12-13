import { useState } from "react";
import {
  FaArrowRight,
  FaClock,
  FaDirections,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";

import { ACADEMY_INFO } from "../data/academyInfo";

const INITIAL_FORM_STATE = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

const QUICK_CHANNELS = [
  {
    title: "Call Institute",
    subtitle: "Direct admission helpline",
    value: ACADEMY_INFO.phoneDisplay,
    href: ACADEMY_INFO.phoneHref,
    icon: FaPhoneAlt,
    accentClass: "from-[#082246] to-[#0f3460] text-amber-400",
    external: false,
  },
  {
    title: "WhatsApp Chat",
    subtitle: "Instant counseling & fee details",
    value: "Chat on WhatsApp",
    href: ACADEMY_INFO.whatsappHref,
    icon: FaWhatsapp,
    accentClass: "from-emerald-600 to-emerald-700 text-white",
    external: true,
  },
  {
    title: "Email Us",
    subtitle: "Send documents or queries",
    value: ACADEMY_INFO.email,
    href: ACADEMY_INFO.emailHref,
    icon: FaEnvelope,
    accentClass: "from-[#082246] to-[#0f3460] text-amber-400",
    external: false,
  },
  {
    title: "Visit Campus",
    subtitle: "Sadar, Nagpur center",
    value: "View on Map",
    href: "#campus-map",
    icon: FaMapMarkerAlt,
    accentClass: "from-amber-500 to-amber-600 text-[#061830]",
    external: false,
  },
];

const INSTITUTE_CONTACT_ITEMS = [
  {
    label: "Email Us",
    value: ACADEMY_INFO.email,
    href: ACADEMY_INFO.emailHref,
    icon: FaEnvelope,
  },
  {
    label: "Phone Number",
    value: ACADEMY_INFO.phoneDisplay,
    href: ACADEMY_INFO.phoneHref,
    icon: FaPhoneAlt,
  },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    label: "Follow RiZEN Science Academy on Facebook",
    href: ACADEMY_INFO.social.facebook,
    icon: FaFacebookF,
  },
  {
    name: "Instagram",
    label: "Follow RiZEN Science Academy on Instagram",
    href: ACADEMY_INFO.social.instagram,
    icon: FaInstagram,
  },
];

const FIELD_CLASS =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-[15px] text-slate-800 placeholder:text-slate-400 transition-all focus:border-[#0c2e59] focus:bg-white focus:ring-2 focus:ring-amber-400/30 focus:outline-none";

function buildEnquirySummary(data) {
  return [
    `Hello ${ACADEMY_INFO.name},`,
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Email: ${data.email.trim()}`,
    `Message: ${data.message.trim() || "Requesting admission & batch details."}`,
  ].join("\n");
}

function ContactUs() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [lastSubmitted, setLastSubmitted] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const trimmedName = formData.name.trim();
    const digitsOnlyPhone = formData.phone.replace(/\D/g, "");
    const trimmedEmail = formData.email.trim();

    if (!trimmedName || digitsOnlyPhone.length < 10 || !trimmedEmail) {
      window.alert(
        "Please enter your name, a valid 10-digit phone number, and email."
      );
      return false;
    }

    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    setLastSubmitted({ ...formData });
    window.alert("Enquiry ready! Our admissions team will reach out shortly.");
    setFormData(INITIAL_FORM_STATE);
  };

  const handleWhatsAppEnquiry = () => {
    if (!validateForm()) return;

    const text = encodeURIComponent(buildEnquirySummary(formData));

    window.open(
      `https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const submittedMailtoHref = lastSubmitted
    ? `mailto:${ACADEMY_INFO.email}?subject=${encodeURIComponent(
        `Admission Enquiry - ${lastSubmitted.name.trim()}`
      )}&body=${encodeURIComponent(buildEnquirySummary(lastSubmitted))}`
    : ACADEMY_INFO.emailHref;

  const submittedWhatsappHref = lastSubmitted
    ? `https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(
        buildEnquirySummary(lastSubmitted)
      )}`
    : ACADEMY_INFO.whatsappHref;

  return (
    <main id="contact" className="bg-slate-50 text-slate-800">

      {/* Hero Banner */}
      <header className="relative overflow-hidden bg-linear-to-br from-[#041226] via-[#082246] to-[#0f3460] text-white pb-24 pt-12 sm:pt-16">

        {/* Existing Background Decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl"
        />

        {/* Animated Science Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >

          {/* Science Grid */}
          <div
            className="science-grid absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(rgba(7,149,181,0.20) 1px, transparent 1px),
                linear-gradient(90deg, rgba(7,149,181,0.20) 1px, transparent 1px)
              `,
              backgroundSize: "45px 45px",
            }}
          />

          {/* Glowing Background */}
          <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#0795B5]/20 blur-[100px] animate-pulse" />

          <div className="absolute bottom-0 left-[8%] h-64 w-64 rounded-full bg-[#D9A52B]/10 blur-[100px] animate-pulse" />

          {/* Orbital Rings */}
          <div className="science-orbit science-orbit-one absolute right-[5%] top-1/2 hidden h-[390px] w-[390px] -translate-y-1/2 rounded-full border border-[#0795B5]/25 animate-[spin_35s_linear_infinite] lg:block" />

          <div className="science-orbit science-orbit-two absolute right-[8%] top-1/2 hidden h-[310px] w-[310px] -translate-y-1/2 rotate-45 rounded-full border border-[#D9A52B]/25 animate-[spin_28s_linear_infinite_reverse] lg:block" />

          <div className="science-orbit science-orbit-three absolute right-[12%] top-1/2 hidden h-[230px] w-[230px] -translate-y-1/2 -rotate-45 rounded-full border border-white/15 animate-[spin_22s_linear_infinite] lg:block" />

          {/* Floating Particles */}
          <span className="science-particle absolute right-[12%] top-[18%] h-3 w-3 rounded-full bg-[#D9A52B] animate-ping" />

          <span className="science-particle absolute right-[31%] top-[68%] h-2 w-2 rounded-full bg-[#0795B5] animate-pulse" />

          <span className="science-particle absolute right-[5%] bottom-[18%] h-4 w-4 rounded-full bg-[#D9A52B]/80 animate-bounce" />

          <span className="science-particle absolute left-[42%] top-[15%] h-2 w-2 rounded-full bg-white/70 animate-pulse" />

        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mt-10">

          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-amber-300">
            Admissions &amp; Career Counseling
          </span>

          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-10">
            Connect With{" "}
            <span className="text-amber-400">
              {ACADEMY_INFO.name}
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
            Reach our Sadar, Nagpur institute directly by call, WhatsApp, email, or
            enquiry form for IIT-JEE, NEET, MHT-CET, NDA, and Foundation admissions.
          </p>

        </div>
      </header>

      {/* Quick Contact Action Cards */}
      <section
        aria-label="Direct ways to contact the institute"
        className="relative z-10 mx-auto -mt-14 max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {QUICK_CHANNELS.map(
            ({ title, subtitle, value, href, icon: Icon, accentClass, external }) => (
              <a
                key={title}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_12px_30px_rgba(6,24,48,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-amber-400/60 hover:shadow-[0_16px_36px_rgba(6,24,48,0.12)]"
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br shadow-sm transition-transform duration-200 group-hover:scale-105 ${accentClass}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <div className="min-w-0">
                  <h2 className="text-base font-bold text-[#082246] group-hover:text-amber-600 transition-colors">
                    {title}
                  </h2>

                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                    {subtitle}
                  </p>

                  <p className="mt-2 wrap-break-word text-sm font-semibold text-slate-700">
                    {value}
                  </p>
                </div>
              </a>
            )
          )}

        </div>
      </section>

      {/* Enquiry Form + Institute Information */}
      <section
        aria-label="Admission enquiry form and institute details"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 mt-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">

          {/* Left: Enquiry Form */}
          <article className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-sm">

            <div>
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-600">
                    Admission Enquiry
                  </p>

                  <h2 className="mt-1 text-2xl sm:text-[26px] font-bold leading-snug text-[#082246]">
                    Send Your Message
                  </h2>
                </div>

                <span className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <FaPaperPlane className="h-5 w-5" aria-hidden="true" />
                </span>

              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-semibold text-[#082246]"
                    >
                      Student / Parent Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. Aarav Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      className={FIELD_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-sm font-semibold text-[#082246]"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="+91 "
                      value={formData.phone}
                      onChange={handleChange}
                      className={FIELD_CLASS}
                    />
                  </div>

                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-semibold text-[#082246]"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={FIELD_CLASS}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-semibold text-[#082246]"
                  >
                    Message or Question
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Ask about batch timings, fees, scholarship test, or admission process..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`${FIELD_CLASS} resize-y`}
                  />
                </div>

                {lastSubmitted && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                  >
                    <p className="font-semibold">
                      Thank you, {lastSubmitted.name}! Your enquiry has been recorded.
                    </p>

                    <p className="mt-1 text-xs text-emerald-800">
                      Need an instant reply? Send this enquiry directly via WhatsApp or
                      Email:
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2.5">

                      <a
                        href={submittedWhatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>

                      <a
                        href={submittedMailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#082246] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0f3460]"
                      >
                        <FaEnvelope className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via Email App</span>
                      </a>

                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-1">

                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-linear-to-r from-[#082246] to-[#0f3460] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:from-amber-500 hover:to-amber-600 hover:text-[#061830] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 cursor-pointer"
                  >
                    <span>Send Message</span>
                    <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppEnquiry}
                    className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-emerald-600 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-600 hover:text-white cursor-pointer"
                  >
                    <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </button>

                </div>
              </form>
            </div>
          </article>

          {/* Right: Institute Information */}
          <aside className="lg:col-span-7 flex flex-col justify-between rounded-3xl bg-linear-to-br from-[#061830] via-[#0a2549] to-[#0f3460] p-7 sm:p-10 text-white shadow-lg">

            <div className="space-y-5">

              <div className="flex items-center gap-4 border-b border-white/10 pb-5">

                <img
                  src="\logo.png"
                  alt={`${ACADEMY_INFO.name} Logo`}
                  className="h-16 w-16 rounded-full bg-white p-1 object-contain ring-2 ring-amber-400/80"
                />

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
                    Institute Desk
                  </p>

                  <h2 className="text-2xl sm:text-[28px] font-bold leading-tight text-white">
                    {ACADEMY_INFO.name}
                  </h2>
                </div>

              </div>

              {/* Counseling & Office Hours */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                <div className="flex items-center gap-2.5 text-amber-400">
                  <FaClock className="h-4 w-4" aria-hidden="true" />

                  <h3 className="text-xs font-bold uppercase tracking-[0.14em]">
                    Counseling &amp; Office Hours
                  </h3>
                </div>

                <dl className="mt-3.5 space-y-2.5 text-sm sm:text-[15px]">

                  {ACADEMY_INFO.timings.map(({ days, hours }) => (
                    <div
                      key={days}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-slate-300 font-medium">{days}</dt>
                      <dd className="font-semibold text-white">{hours}</dd>
                    </div>
                  ))}

                </dl>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {INSTITUTE_CONTACT_ITEMS.map(({ label, value, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition-all hover:border-amber-400/60 hover:bg-white/10"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-[#061830] shadow-sm transition-transform group-hover:scale-105">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-amber-300">
                        {label}
                      </p>

                      <p className="mt-0.5 wrap-break-word text-sm sm:text-[15px] font-semibold text-white">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}

              </div>

              {/* Campus Address */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                  <div className="space-y-1.5">
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-amber-400">
                      Campus Address
                    </h3>

                    <address className="not-italic text-sm sm:text-[15px] leading-relaxed text-slate-200">
                      {ACADEMY_INFO.address.display}
                    </address>
                  </div>

                  <a
                    href={ACADEMY_INFO.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-[#061830] transition-colors hover:bg-amber-300"
                  >
                    <FaDirections className="h-4 w-4" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>

                </div>
              </div>

            </div>

            {/* Social Media */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/15 pt-5">

              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
                Connect With Us
              </p>

              <div className="flex flex-wrap gap-3">

                {SOCIAL_LINKS.map(({ name, label, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-all hover:border-amber-400 hover:bg-amber-400 hover:text-[#061830]"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{name}</span>
                  </a>
                ))}

              </div>
            </div>

          </aside>
        </div>
      </section>

      {/* Campus Location Map */}
      <section
        id="campus-map"
        aria-label="Campus location map"
        className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8"
      >

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 px-6 py-5 sm:px-8">

            <div className="flex items-start gap-3">

              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#082246] text-amber-400">
                <FaMapMarkerAlt className="h-4 w-4" aria-hidden="true" />
              </span>

              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#082246]">
                  Visit Our Institute — Sadar, Nagpur
                </h2>

                <p className="text-xs sm:text-sm text-slate-500">
                  {ACADEMY_INFO.address.display}
                </p>
              </div>

            </div>

            <a
              href={ACADEMY_INFO.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#082246] px-5 py-2 text-xs font-semibold text-[#082246] transition-colors hover:bg-[#082246] hover:text-white"
            >
              <FaDirections className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>

          </div>

          <div className="relative w-full h-85 sm:h-105 bg-slate-100">
            <iframe
              title="RiZEN Science Academy Location Map — Sadar, Nagpur"
              src={ACADEMY_INFO.mapEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </section>

    </main>
  );
}

export default ContactUs;
