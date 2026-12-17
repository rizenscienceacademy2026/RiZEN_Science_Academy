import { Link } from "react-router-dom";

export default function ExamPreparationPage({
  exam,
  subtitle,
  description,
  overview,
  subjects,
  features,
  imageLabel,
}) {
  return (
    <main className="min-h-screen bg-linear-to-b from-slate-50 via-blue-50/50 to-slate-200 text-[#173653]">
      {/* HERO SECTION */}
      <section className="bg-linear-to-br from-[#08172E] via-[#102A4C] to-[#1E3A8A] pt-28 pb-16 text-white md:pt-36 md:pb-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <div>
            <p className="text-sky-300 font-semibold text-sm tracking-wider">
              {subtitle}
            </p>

            <h1 className="mt-5 bg-linear-to-r from-white via-sky-200 to-cyan-200 bg-clip-text text-4xl font-bold text-transparent md:text-6xl">
              {exam} Preparation
            </h1>

            <p className="text-slate-200 text-base md:text-lg mt-6 max-w-2xl leading-relaxed">
              {description}
            </p>

            <Link
              to="/"
              className="inline-block mt-8 rounded-lg bg-linear-to-r from-sky-500 to-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:from-white hover:to-white hover:text-[#102A4C]"
            >
              ← Back to Programs
            </Link>
          </div>

          {/* RIGHT IMAGE CONTAINER */}
          <div className="w-full h-64 md:h-95 rounded-2xl overflow-hidden shadow-lg bg-[#E5EDF6]">
            {imageLabel ? (
              <img
                src={imageLabel}
                alt={`${exam} Preparation`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#073B70]">
                <p>{exam} Course Image</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTION */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <p className="text-[#F58220] text-sm font-semibold">
            ABOUT THE PROGRAM
          </p>

          <h2 className="text-3xl font-bold text-[#073B70] mt-2">
            Build Knowledge. Achieve Excellence.
          </h2>

          <p className="text-slate-500 leading-relaxed mt-5 max-w-4xl">
            {overview}
          </p>
        </div>
      </section>

      {/* SUBJECTS SECTION */}
      <section className="bg-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <p className="text-[#F58220] text-sm font-semibold">THE CURRICULUM</p>

          <h2 className="text-3xl font-bold text-[#073B70] mt-2 mb-10">
            Subjects & Important Topics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <div
                key={subject.name}
                className="bg-[#F8FAFD] border border-slate-200 rounded-xl p-7 hover:border-[#F58220] transition"
              >
                <p className="text-[#F58220] text-sm font-semibold">
                  SUBJECT {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="text-2xl font-bold text-[#073B70] mt-3">
                  {subject.name}
                </h3>

                <div className="mt-6 space-y-3">
                  {subject.topics.map((topic) => (
                    <div
                      key={topic}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <span className="w-2 h-2 mt-1.5 shrink-0 rounded-full bg-[#F58220]" />
                      {topic}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING APPROACH SECTION */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <p className="text-[#F58220] text-sm font-semibold">
            OUR LEARNING APPROACH
          </p>

          <h2 className="text-3xl font-bold text-[#073B70] mt-2">
            Prepare with Confidence
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {features.map((feature, index) => (
              <div
                key={feature}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:border-[#F58220] transition"
              >
                <span className="text-[#F58220] text-2xl font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="text-[#073B70] font-semibold mt-4">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
