import { Link } from "react-router-dom";

export default function ExamPreparationPage({
  exam,
  subtitle,
  description,
  overview,
  subjects,
  features,
  src,
  imageLabel,
}) {
  return (
    <main className="min-h-screen bg-[#F1F5FA] text-[#173653]">

      {/* HERO */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-[#F58220] font-semibold text-sm tracking-wider">
              {subtitle}
            </p>

            <h1 className="text-4xl md:text-6xl font-bold text-[#073B70] mt-5">
              {exam} Preparation
            </h1>

            <p className="text-slate-500 text-base md:text-lg mt-6 max-w-2xl leading-relaxed">
              {description}
            </p>

            <Link
              to="/"
              className="inline-block mt-8 bg-[#073B70] text-white px-7 py-3 rounded-md font-semibold text-sm hover:bg-[#F58220] transition"
            >
              ← Back to Programs
            </Link>
          </div>

          {/* COURSE IMAGE */}
          <div className="w-full h-64 md:h-[380px] rounded-2xl overflow-hidden shadow-lg group">
            {src ? (
              <img
                src={src}
                alt={imageLabel || `${exam} Course`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  console.error("Image failed to load:", src);
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <div className="w-full h-full bg-[#E5EDF6] flex flex-col items-center justify-center text-center p-6">
                <span className="text-5xl mb-4">📷</span>
                <p className="text-[#073B70] font-semibold text-lg">
                  {imageLabel || `${exam} Course Image`}
                </p>
                <p className="text-slate-500 text-sm mt-2">
                  Course image not available
                </p>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* OVERVIEW */}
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

      {/* SUBJECTS */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-10">

          <p className="text-[#F58220] text-sm font-semibold">
            THE CURRICULUM
          </p>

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

      {/* LEARNING APPROACH */}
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

                <p className="text-[#073B70] font-semibold mt-4">
                  {feature}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

    </main>
  );
}