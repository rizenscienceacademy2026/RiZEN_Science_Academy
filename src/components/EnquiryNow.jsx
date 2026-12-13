import { useState } from "react";
import {
    FaArrowRight,
    FaCheckCircle,
    FaEnvelope,
    FaGraduationCap,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaWhatsapp,
} from "react-icons/fa";

import { ACADEMY_INFO, ENQUIRY_COURSES } from "../data/academyInfo";

const INITIAL_ENQUIRY_STATE = {
    name: "",
    phone: "",
    email: "",
    course: "",
    message: "",
};

const FIELD_CLASS =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-[15px] text-slate-800 placeholder:text-slate-400 transition-all focus:border-[#0c2e59] focus:bg-white focus:ring-2 focus:ring-amber-400/30 focus:outline-none";

function buildCourseEnquiryText(data) {
    return [
        `Hello ${ACADEMY_INFO.name},`,
        `Course Enquiry: ${data.course}`,
        `Name: ${data.name.trim()}`,
        `Phone: ${data.phone.trim()}`,
        `Email: ${data.email.trim()}`,
        `Message: ${data.message.trim() || "Please share batch timings, fees, and admission details."}`,
    ].join("\n");
}

function EnquiryNow() {
    const [formData, setFormData] = useState(INITIAL_ENQUIRY_STATE);
    const [lastSubmitted, setLastSubmitted] = useState(null);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const validateEnquiry = () => {
        const trimmedName = formData.name.trim();
        const digitsOnlyPhone = formData.phone.replace(/\D/g, "");
        const trimmedEmail = formData.email.trim();

        if (
            !trimmedName ||
            digitsOnlyPhone.length < 10 ||
            !trimmedEmail ||
            !formData.course
        ) {
            window.alert(
                "Please enter your name, a valid 10-digit phone number, email, and select a course."
            );
            return false;
        }

        return true;
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!validateEnquiry()) return;

        setLastSubmitted({ ...formData });

        window.alert(
            `Enquiry submitted for ${formData.course}! We will call you back shortly.`
        );

        setFormData(INITIAL_ENQUIRY_STATE);
    };

    const handleWhatsAppEnquiry = () => {
        if (!validateEnquiry()) return;

        const text = encodeURIComponent(buildCourseEnquiryText(formData));

        window.open(
            `https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${text}`,
            "_blank",
            "noopener,noreferrer"
        );
    };

    const submittedWhatsappHref = lastSubmitted
        ? `https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(
            buildCourseEnquiryText(lastSubmitted)
        )}`
        : ACADEMY_INFO.whatsappHref;

    const submittedMailtoHref = lastSubmitted
        ? `mailto:${ACADEMY_INFO.email}?subject=${encodeURIComponent(
            `${lastSubmitted.course} Admission Enquiry - ${lastSubmitted.name.trim()}`
        )}&body=${encodeURIComponent(buildCourseEnquiryText(lastSubmitted))}`
        : ACADEMY_INFO.emailHref;

    return (
        <section
            id="enquire"
            aria-label="Course Admission Enquiry"
            className="relative isolate min-h-screen overflow-hidden bg-slate-50 px-4 pt-32 pb-12 sm:px-6 sm:pt-36 sm:pb-16 lg:px-8"
        >

            {/* Background Behind Existing Navbar */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[#041226]"
            />

            {/* Enquiry Container */}
            <div className="relative z-10 mx-auto max-w-4xl">

                <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_14px_40px_rgba(6,24,48,0.08)]">

                    {/* Top Navy Header Strip */}
                    <div className="bg-linear-to-r from-[#041226] via-[#082246] to-[#0f3460] px-6 py-8 text-center text-white sm:px-10">

                        <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
                            <FaGraduationCap
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                            />
                            <span>Admission Enquiry</span>
                        </span>

                        <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                            Have Questions About{" "}
                            <span className="text-amber-400">
                                JEE, NEET, NDA or MHT-CET ?
                            </span>
                        </h2>

                        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
                            Select your target course and submit the form — our academic
                            team will call you back shortly with batch and fee details.
                        </p>

                        {/* Quick Course Pills */}
                        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">

                            {ENQUIRY_COURSES.map((course) => {
                                const isSelected = formData.course === course;

                                return (
                                    <button
                                        key={course}
                                        type="button"
                                        onClick={() =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                course,
                                            }))
                                        }
                                        aria-pressed={isSelected}
                                        className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide transition-all ${
                                            isSelected
                                                ? "border-amber-400 bg-amber-400 text-[#061830] shadow-sm"
                                                : "border-white/20 bg-white/10 text-white hover:border-amber-400/70 hover:text-amber-300"
                                        }`}
                                    >
                                        {course}
                                    </button>
                                );
                            })}

                        </div>
                    </div>

                    {/* Enquiry Form Body */}
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5 p-6 sm:p-10"
                        noValidate
                    >

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            {/* Name */}
                            <div>
                                <label
                                    htmlFor="enquiry-name"
                                    className="mb-1.5 block text-sm font-semibold text-[#082246]"
                                >
                                    Name <span className="text-red-500">*</span>
                                </label>

                                <input
                                    id="enquiry-name"
                                    name="name"
                                    type="text"
                                    required
                                    autoComplete="name"
                                    placeholder="Enter student or parent name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={FIELD_CLASS}
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label
                                    htmlFor="enquiry-phone"
                                    className="mb-1.5 block text-sm font-semibold text-[#082246]"
                                >
                                    Phone Number <span className="text-red-500">*</span>
                                </label>

                                <input
                                    id="enquiry-phone"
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

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="enquiry-email"
                                    className="mb-1.5 block text-sm font-semibold text-[#082246]"
                                >
                                    Email Address <span className="text-red-500">*</span>
                                </label>

                                <input
                                    id="enquiry-email"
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

                            {/* Course */}
                            <div>
                                <label
                                    id="enquiry-course-label"
                                    htmlFor="enquiry-course"
                                    className="mb-1.5 block text-sm font-semibold text-[#082246]"
                                >
                                    Course Interested In{" "}
                                    <span className="text-red-500">*</span>
                                </label>

                                <select
                                    id="enquiry-course"
                                    name="course"
                                    value={formData.course}
                                    onChange={(event) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            course: event.target.value,
                                        }))
                                    }
                                    className={FIELD_CLASS}
                                    aria-labelledby="enquiry-course-label"
                                >
                                    <option value="">
                                        Select Course Interested In
                                    </option>

                                    {ENQUIRY_COURSES.map((course) => (
                                        <option key={course} value={course}>
                                            {course}
                                        </option>
                                    ))}
                                </select>
                            </div>

                        </div>

                        {/* Message */}
                        <div>
                            <label
                                htmlFor="enquiry-message"
                                className="mb-1.5 block text-sm font-semibold text-[#082246]"
                            >
                                Message
                            </label>

                            <textarea
                                id="enquiry-message"
                                name="message"
                                rows={4}
                                placeholder="Ask about course syllabus, batch timings, fees, or scholarship test..."
                                value={formData.message}
                                onChange={handleChange}
                                className={`${FIELD_CLASS} resize-y`}
                            />
                        </div>

                        {/* Submission Success Message */}
                        {lastSubmitted && (
                            <div
                                role="status"
                                aria-live="polite"
                                className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                            >
                                <div className="flex items-center gap-2 font-semibold">
                                    <FaCheckCircle
                                        className="h-4 w-4 text-emerald-600"
                                        aria-hidden="true"
                                    />

                                    <span>
                                        Thank you, {lastSubmitted.name}! Your enquiry for{" "}
                                        <strong>{lastSubmitted.course}</strong> has been
                                        received.
                                    </span>
                                </div>

                                <p className="mt-1 text-xs text-emerald-800">
                                    For immediate assistance, send your enquiry directly
                                    via WhatsApp or Email:
                                </p>

                                <div className="mt-3 flex flex-wrap gap-2.5">

                                    <a
                                        href={submittedWhatsappHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                                    >
                                        <FaWhatsapp
                                            className="h-3.5 w-3.5"
                                            aria-hidden="true"
                                        />
                                        <span>Send via WhatsApp</span>
                                    </a>

                                    <a
                                        href={submittedMailtoHref}
                                        className="inline-flex items-center gap-1.5 rounded-full bg-[#082246] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0f3460]"
                                    >
                                        <FaEnvelope
                                            className="h-3.5 w-3.5"
                                            aria-hidden="true"
                                        />
                                        <span>Send via Email App</span>
                                    </a>

                                </div>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-3 pt-1 lg:flex-row lg:items-center lg:justify-between">

                            <div className="flex flex-col gap-3 sm:flex-row">

                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-linear-to-r from-[#082246] to-[#0f3460] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:from-amber-500 hover:to-amber-600 hover:text-[#061830] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 cursor-pointer"
                                >
                                    <span>
                                        Send Enquiry — We&rsquo;ll Call You Back
                                    </span>

                                    <FaArrowRight
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                    />
                                </button>

                                <button
                                    type="button"
                                    onClick={handleWhatsAppEnquiry}
                                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-emerald-600 bg-emerald-50 px-6 py-3.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-600 hover:text-white cursor-pointer"
                                >
                                    <FaWhatsapp
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />

                                    <span>Enquire on WhatsApp</span>
                                </button>

                            </div>

                            {/* Call & Map */}
                            <div className="flex items-center gap-2.5">

                                <a
                                    href={ACADEMY_INFO.phoneHref}
                                    className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#082246]/30 bg-slate-100 px-6 py-3.5 text-sm font-semibold text-[#082246] transition-colors hover:border-[#082246] hover:bg-[#082246] hover:text-white sm:flex-initial"
                                >
                                    <FaPhoneAlt
                                        className="h-3.5 w-3.5 text-amber-500"
                                        aria-hidden="true"
                                    />

                                    <span>
                                        Call {ACADEMY_INFO.phoneDisplay}
                                    </span>
                                </a>

                                <a
                                    href={ACADEMY_INFO.mapDirectionsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title="Open Institute Location on Google Maps"
                                    aria-label="Open RiZEN Science Academy location on Google Maps"
                                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-amber-500/60 bg-amber-50 text-[#082246] shadow-xs transition-all hover:scale-105 hover:bg-amber-400 hover:text-[#061830]"
                                >
                                    <FaMapMarkerAlt
                                        className="h-4 w-4 text-amber-600"
                                        aria-hidden="true"
                                    />
                                </a>

                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default EnquiryNow;
