
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import emailjs from "@emailjs/browser";

const COURSES = [
  "NEET",
  "JEE Main",
  "JEE Advanced",
  "JEE Main + Advanced",
  "NDA",
  "MHT-CET",
  "Class 11th",
  "Class 12th",
];

export default function Enquiry() {
  const [searchParams] = useSearchParams();

  const selectedCourse = searchParams.get("course") || "JEE Main";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: COURSES.includes(selectedCourse)
      ? selectedCourse
      : "JEE Main",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (sending) return;

    setSending(true);
    setStatus("Submitting your enquiry...");

    const whatsappMessage = `
New Enquiry - Rizen Science Academy

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Course: ${form.course}
Additional Message: ${form.message.trim() || "Not provided"}
    `.trim();

    const whatsappURL = `https://wa.me/${
      import.meta.env.VITE_WHATSAPP_NUMBER
    }?text=${encodeURIComponent(whatsappMessage)}`;

    let whatsappWindow = null;

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          phone: form.phone,
          email: form.email,
          course: form.course,
          message: form.message.trim() || "Not provided",
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      whatsappWindow = window.open(whatsappURL, "_blank");

      setStatus("Your enquiry has been submitted successfully!");

      setForm({
        name: "",
        phone: "",
        email: "",
        course: selectedCourse,
        message: "",
      });

    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus("Email could not be sent. Please try again.");

      if (whatsappWindow) {
        whatsappWindow.close();
      }

    } finally {
      setSending(false);
    }
  };

  return (
    <section className="bg-[#F1F5FA] min-h-screen py-12 px-5">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div className="max-w-xl">

          <span className="inline-block bg-blue-100 text-[#073B70] px-4 py-2 rounded-lg text-sm font-semibold mb-5">
            ENROLL NOW
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#17233F] mb-4 leading-tight">
            Start Your Learning Journey Today
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-7">
            Take the next step towards your academic and career goals. Get
            expert guidance, structured learning and dedicated support from
            Rizen Science Academy.
          </p>

          <div className="space-y-4">
            {[
              "Expert faculty and concept-based learning",
              "Comprehensive subject preparation",
              "Regular tests and performance analysis",
              "Doubt-solving and personalized guidance",
              "Preparation for competitive and board examinations",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">

                <span className="shrink-0 w-7 h-7 rounded-full bg-blue-100 text-green-600 flex items-center justify-center font-bold">
                  ✓
                </span>

                <p className="text-[#073B70] text-sm md:text-base">
                  {item}
                </p>

              </div>
            ))}
          </div>
        </div>

        {/* RIGHT ENQUIRY FORM */}
        <div className="w-full max-w-[570px] md:justify-self-end bg-white rounded-2xl shadow-lg border border-blue-100 p-5 md:p-7">

          <h3 className="text-xl md:text-2xl font-bold text-[#17233F] mb-2">
            Enquire Now
          </h3>

          <p className="text-gray-500 text-sm mb-5">
            Fill in your details and our admission team will get in touch with you.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="grid sm:grid-cols-2 gap-4">

              {/* NAME */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-[#073B70]">
                  NAME *
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  className="w-full bg-[#EEF4FF] border border-blue-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* PHONE */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-[#073B70]">
                  PHONE NUMBER *
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter 10-digit number"
                  pattern="[0-9]{10}"
                  title="Enter a valid 10-digit phone number"
                  required
                  className="w-full bg-[#EEF4FF] border border-blue-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-[#073B70]">
                  EMAIL ADDRESS *
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  required
                  maxLength={150}
                  className="w-full bg-[#EEF4FF] border border-blue-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* COURSE */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-[#073B70]">
                  COURSE INTERESTED IN *
                </label>

                <select
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#EEF4FF] border border-blue-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                >
                  {COURSES.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* ADDITIONAL MESSAGE */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-[#073B70]">
                ADDITIONAL MESSAGE
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here (optional)"
                rows="3"
                maxLength={1000}
                className="w-full bg-[#EEF4FF] border border-blue-200 rounded-lg px-3 py-2.5 text-sm outline-none resize-y focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={sending}
              className="w-full sm:w-auto bg-[#073B70] hover:bg-[#F58220] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-7 py-3 rounded-lg shadow-md transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>
                {sending
                  ? "Submitting..."
                  : "Enquire Now – Chat on WhatsApp"}
              </span>

              <span>→</span>
            </button>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className="text-sm text-blue-700"
              >
                {status}
              </p>
            )}

            <p className="text-xs text-gray-400">
              Your details will be shared with our admission team.
            </p>

          </form>
        </div>

      </div>
    </section>
  );
}
