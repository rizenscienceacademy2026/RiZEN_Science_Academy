import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
    FaArrowRight,
    FaBookOpen,
    FaCheckCircle,
    FaChevronDown,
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
    otherCourse: "",
    message: "",
};

const FIELD_CLASS =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-[15px] text-slate-800 placeholder:text-slate-400 transition-all focus:border-[#0c2e59] focus:bg-white focus:ring-2 focus:ring-amber-400/30 focus:outline-none";

function resolveCourseFromQuery(rawCourse) {
    const value = rawCourse?.trim();
    if (!value) return { course: "", otherCourse: "" };

    const normalized = value.toLowerCase();
    if (normalized.includes("advance")) {
        return { course: "JEE ADVANCE", otherCourse: "" };
    }
    if (normalized.includes("jee")) {
        return { course: "JEE MAIN", otherCourse: "" };
    }
    if (normalized.includes("cet")) {
        return { course: "MHT-CET", otherCourse: "" };
    }
    if (normalized.includes("neet")) {
        return { course: "NEET", otherCourse: "" };
    }
    if (normalized.includes("nda")) {
        return { course: "NDA", otherCourse: "" };
    }
    if (
        normalized.includes("11") ||
        normalized.includes("12") ||
        normalized.includes("education")
    ) {
        return { course: "EDUCATION 11th & 12th", otherCourse: "" };
    }
    if (normalized === "other") {
        return { course: "OTHER", otherCourse: "" };
    }

    return { course: "OTHER", otherCourse: value };
}

function getDisplayCourse(data) {
    if (data.course === "OTHER") {
        const customCourse = data.otherCourse?.trim();
        return customCourse ? `OTHER (${customCourse})` : "OTHER";
    }
    return data.course;
}

function buildCourseEnquiryText(data) {
    return [
        `Hello ${ACADEMY_INFO.name},`,
        `Course Enquiry: ${getDisplayCourse(data)}`,
        `Name: ${data.name.trim()}`,
        `Phone: ${data.phone.trim()}`,
        `Email: ${data.email.trim()}`,
        `Message: ${data.message.trim() || "Please share batch timings, fees, and admission details."}`,
    ].join("\n");
}

function EnquiryNow() {
    const [searchParams] = useSearchParams();
    const otherInputRef = useRef(null);

    const [formData, setFormData] = useState(() => ({
        ...INITIAL_ENQUIRY_STATE,
        ...resolveCourseFromQuery(searchParams.get("course")),
    }));
    const [otherError, setOtherError] = useState("");
    const [lastSubmitted, setLastSubmitted] = useState(null);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (name === "otherCourse" && otherError) {
            setOtherError("");
        }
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

        if (formData.course === "OTHER" && !formData.otherCourse.trim()) {
            const errorMsg =
                "Please specify what you need in the OTHER box before submitting.";
            setOtherError(errorMsg);
            window.alert(errorMsg);
            otherInputRef.current?.focus();
            return false;
        }

        return true;
    };

    const handleCourseSelect = (selectedCourse) => {
        setFormData((prev) => ({
            ...prev,
            course: selectedCourse,
            otherCourse: selectedCourse === "OTHER" ? prev.otherCourse : "",
        }));
        setOtherError("");

        if (selectedCourse === "OTHER") {
            requestAnimationFrame(() => otherInputRef.current?.focus());
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!validateEnquiry()) return;

        const submittedData = { ...formData };
        setLastSubmitted(submittedData);
        setOtherError("");

        window.alert(
            `Enquiry submitted for ${getDisplayCourse(submittedData)}! We will call you back shortly.`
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
            `${getDisplayCourse(lastSubmitted)} Admission Enquiry - ${lastSubmitted.name.trim()}`
        )}&body=${encodeURIComponent(buildCourseEnquiryText(lastSubmitted))}`
        : ACADEMY_INFO.emailHref;

    return (
        <section
            id="enquire"
            aria-label="Course Admission Enquiry"
            className="relative isolate min-h-screen overflow-hidden bg-linear-to-b from-slate-50 via-blue-50/70 to-slate-200 px-4 pt-32 pb-12 sm:px-6 sm:pt-36 sm:pb-16 lg:px-8"
        >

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
                                        onClick={() => handleCourseSelect(course)}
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

                                <div className="relative">
                                    <FaBookOpen
                                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#082246]/60"
                                        aria-hidden="true"
                                    />

                                    <select
                                        id="enquiry-course"
                                        name="course"
                                        required
                                        value={formData.course}
                                        onChange={(event) =>
                                            handleCourseSelect(event.target.value)
                                        }
                                        className={`${FIELD_CLASS} cursor-pointer appearance-none pr-10 pl-10 ${
                                            !formData.course
                                                ? "text-slate-400"
                                                : "font-semibold text-[#082246]"
                                        }`}
                                        aria-labelledby="enquiry-course-label"
                                    >
                                        <option value="">
                                            Select Course Interested In
                                        </option>

                                        {ENQUIRY_COURSES.map((course) => (
                                            <option
                                                key={course}
                                                value={course}
                                                className="text-slate-800"
                                            >
                                                {course}
                                            </option>
                                        ))}
                                    </select>

                                    <FaChevronDown
                                        className="pointer-events-none absolute top-1/2 right-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                                        aria-hidden="true"
                                    />
                                </div>
                            </div>

                            {/* Other Course Input */}
                            {formData.course === "OTHER" && (
                                <div className="sm:col-span-2 rounded-2xl border border-amber-300/90 bg-linear-to-br from-amber-50/80 to-slate-50 p-4 shadow-xs">
                                    <div className="mb-2 flex items-center justify-between gap-2">
                                        <label
                                            htmlFor="enquiry-other-course"
                                            className="text-sm font-semibold text-[#082246]"
                                        >
                                            Specify About &ldquo;OTHER&rdquo;{" "}
                                            <span className="text-red-500">*</span>
                                        </label>

                                        <span className="rounded-full bg-amber-200/70 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#082246]">
                                            Required
                                        </span>
                                    </div>

                                    <input
                                        ref={otherInputRef}
                                        id="enquiry-other-course"
                                        name="otherCourse"
                                        type="text"
                                        required
                                        aria-required="true"
                                        placeholder="Write what course or requirement you are looking for..."
                                        value={formData.otherCourse}
                                        onChange={handleChange}
                                        aria-invalid={Boolean(otherError)}
                                        className={`${FIELD_CLASS} bg-white ${
                                            otherError
                                                ? "border-red-400 focus:border-red-500 focus:ring-red-400/30"
                                                : ""
                                        }`}
                                    />

                                    {otherError && (
                                        <p className="mt-1.5 text-xs font-medium text-red-600">
                                            {otherError}
                                        </p>
                                    )}
                                </div>
                            )}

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
                                        <strong>{getDisplayCourse(lastSubmitted)}</strong> has been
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
