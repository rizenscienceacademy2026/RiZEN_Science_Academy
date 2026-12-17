import { Link } from "react-router-dom";
import EnquirySection from "./EnquirySection";


const subjects = [
  {
    name: "Physics",
    topics: [
      "Advanced Mechanics",
      "Rotational Motion",
      "Fluid Mechanics",
      "Electromagnetism",
      "Waves and Oscillations",
      "Optics",
      "Modern Physics",
    ],
  },
  {
    name: "Chemistry",
    topics: [
      "Advanced Physical Chemistry",
      "Organic Reaction Mechanisms",
      "Chemical Bonding",
      "Coordination Chemistry",
      "Chemical Equilibrium",
      "Electrochemistry",
    ],
  },
  {
    name: "Mathematics",
    topics: [
      "Advanced Calculus",
      "Complex Numbers",
      "Probability",
      "Conic Sections",
      "Vectors and 3D Geometry",
      "Matrices and Determinants",
      "Sequences and Series",
    ],
  },
];

const features = [
  "In-depth conceptual understanding",
  "Advanced problem-solving techniques",
  "Multi-concept question practice",
  "IIT-level assignments",
  "Previous year JEE Advanced questions",
  "Intensive mock examinations",
  "Detailed test analysis",
  "Analytical thinking development",
];

export default function JeeAdvanced() {
  return (
    <main className="min-h-screen bg-linear-to-b from-slate-50 via-blue-50/50 to-slate-200 text-[#173653]">
      {/* HERO */}
      <section className="bg-linear-to-br from-[#08172E] via-[#102A4C] to-[#1E3A8A] pt-28 pb-16 text-white md:pt-36 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <p className="text-sky-300 font-semibold text-sm tracking-wider">
            IIT ENTRANCE EXAMINATION
          </p>

          <h1 className="mt-5 bg-linear-to-r from-white via-sky-200 to-cyan-200 bg-clip-text text-4xl font-bold text-transparent md:text-6xl">
            JEE Advanced Preparation
          </h1>

          <p className="text-slate-200 text-base md:text-lg mt-6 max-w-2xl leading-relaxed">
            Go beyond fundamentals with advanced conceptual learning, analytical
            thinking and challenging problem-solving techniques designed for JEE
            Advanced.
          </p>

          <Link
            to="/iit-jee"
            className="inline-block mt-8 rounded-lg bg-linear-to-r from-sky-500 to-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:from-white hover:to-white hover:text-[#102A4C]"
          >
            ← Back to Programs
          </Link>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <p className="text-[#F58220] text-sm font-semibold">
            ABOUT THE PROGRAM
          </p>

          <h2 className="text-3xl font-bold text-[#073B70] mt-2">
            Think Deeper. Solve Smarter.
          </h2>

          <p className="text-slate-500 leading-relaxed mt-5 max-w-4xl">
            Our JEE Advanced preparation program is designed to develop strong
            conceptual understanding and advanced analytical abilities. Students
            work on challenging questions, multi-concept applications and
            higher-order problem-solving methods to prepare for the IIT entrance
            examination.
          </p>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="bg-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <p className="text-[#F58220] text-sm font-semibold">THE CURRICULUM</p>

          <h2 className="text-3xl font-bold text-[#073B70] mt-2 mb-10">
            Advanced Subjects & Topics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subjects.map((subject, index) => (
              <div
                key={subject.name}
                className="bg-[#F8FAFD] border border-slate-200 rounded-xl p-7 hover:border-[#F58220] transition"
              >
                <p className="text-[#F58220] text-sm font-semibold">
                  SUBJECT 0{index + 1}
                </p>

                <h3 className="text-2xl font-bold text-[#073B70] mt-3">
                  {subject.name}
                </h3>

                <div className="mt-6 space-y-3">
                  {subject.topics.map((topic) => (
                    <div
                      key={topic}
                      className="flex items-center gap-3 text-sm text-slate-600"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#F58220]" />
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
            Train for Excellence
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {features.map((feature, index) => (
              <div
                key={feature}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:border-[#F58220] transition"
              >
                <span className="text-[#F58220] text-2xl font-bold">
                  0{index + 1}
                </span>

                <p className="text-[#073B70] font-semibold mt-4">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY SECTION */}
      <EnquirySection/>
    </main>
  );
}
