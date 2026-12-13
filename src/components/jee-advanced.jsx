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
    <main className="min-h-screen bg-[#F1F5FA] text-[#173653]">
      {/* HERO */}
      <section className="bg-white py-16 md:py-20">

        {/* Background Behind Existing Navbar */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[#041226]"
            />
        <div className="max-w-7xl mt-20 mx-auto px-5 md:px-10">
          <p className="text-[#F58220] font-semibold text-sm tracking-wider">
            IIT ENTRANCE EXAMINATION
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-[#073B70] mt-5">
            JEE Advanced Preparation
          </h1>

          <p className="text-slate-500 text-base md:text-lg mt-6 max-w-2xl leading-relaxed">
            Go beyond fundamentals with advanced conceptual learning, analytical
            thinking and challenging problem-solving techniques designed for JEE
            Advanced.
          </p>

          <Link
            to="/iit-jee"
            className="inline-block mt-8 bg-[#073B70] text-white px-7 py-3 rounded-md font-semibold text-sm hover:bg-[#F58220] transition"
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
      <section className="bg-white py-16">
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
