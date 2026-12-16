import { Link } from "react-router-dom";

const programs = [
  {
    title: "JEE Main",
    subtitle: "Engineering Entrance Examination",
    description:
      "Focused preparation for JEE Main with concept-based learning and regular practice.",
    link: "/jee-main",
  },
  {
    title: "JEE Advanced",
    subtitle: "IIT Entrance Examination",
    description:
      "Develop strong concepts and problem-solving skills for JEE Advanced.",
    link: "/jee-advanced",
  },
];

const subjects = [
  {
    name: "Physics",
    image:
      "https://media.istockphoto.com/id/936903524/vector/blackboard-inscribed-with-scientific-formulas-and-calculations-in-physics-and-mathematics-can.jpg?s=612x612&w=0&k=20&c=sRLsJbHUVOYvZ_M16hti4fF9NM0RysfjAPUQrCJ8o4U=",
    link: "/physics",
  },
  {
    name: "Chemistry",
    image:
      "https://img.magnific.com/free-vector/chalkboard-background-with-chemistry-information_23-2148159091.jpg?semt=ais_hybrid&w=740&q=80",
    link: "/chemistry",
  },
  {
    name: "Maths",
    image:
      "https://media.istockphoto.com/id/2201804138/photo/algebra-mathematic-formula-written-on-chalkboard.jpg?s=612x612&w=0&k=20&c=ciYNt3I3UuzeMwfvGo0qf-Ggmfgb8C4EytgU3LKsUpI=",
    link: "/maths",
  },
];

export default function JeePage() {
  return (
    <main className="min-h-screen bg-linear-to-b from-slate-50 via-blue-50/50 to-slate-200 text-[#173653]">
      {/* HERO */}
      <Link to="/iit-jee" className="block bg-linear-to-br from-[#08172E] via-[#102A4C] to-[#1E3A8A] text-white">
        <section className="max-w-7xl mt-20 md:mt-24 mx-auto px-5 md:px-10 py-16 md:py-14 cursor-pointer">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* LEFT: TEXT */}
            <div>
              <p className="text-sky-300 font-semibold text-sm tracking-wider">
                IIT-JEE PREPARATION
              </p>

              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mt-5">
                Dream. Prepare.
                <span className="bg-linear-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent"> Achieve.</span>
              </h1>

              <p className="text-slate-200 mt-6 text-base md:text-lg leading-relaxed">
                Expert guidance. Structured preparation. Your journey towards
                success starts here.
              </p>

              <Link
                to="/"
                className="inline-block mt-8 rounded-lg bg-linear-to-r from-sky-500 to-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:from-white hover:to-white hover:text-[#102A4C]"
              >
                ← Back to Programs
              </Link>
            </div>

            {/* RIGHT: REAL CLASSROOM IMAGE */}
            <div>
              <img
                src="https://vidyadooteducation.com/wp-content/uploads/2026/04/Photo-09-04-26-2-08-45-PM-1-scaled-e1776862244227.jpg"
                alt="Vidyadoot classroom"
                className="w-full h-70 md:h-100 object-cover rounded-xl shadow-md"
              />
            </div>
          </div>
        </section>
      </Link>

      {/* PROGRAMS */}
      <section id="programs" className="bg-slate-100 py-16 md:py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="mb-10">
            <p className="text-[#F58220] text-sm font-semibold">OUR PROGRAMS</p>

            <h2 className="text-3xl font-bold text-[#073B70] mt-2">
              Choose your preparation
            </h2>

            <p className="text-slate-500 text-sm mt-3">
              Comprehensive preparation for engineering entrance exams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map((program) => (
              <Link
                to={program.link}
                key={program.title}
                className="group border border-slate-200 rounded-xl p-7 md:p-9 bg-[#F8FAFD] hover:border-[#F58220] transition duration-300"
              >
                <p className="text-xs text-[#F58220] font-semibold tracking-wider">
                  {program.subtitle}
                </p>

                <h3 className="text-2xl md:text-3xl font-bold text-[#073B70] mt-4">
                  {program.title}
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed mt-4 max-w-md">
                  {program.description}
                </p>

                <p className="text-[#073B70] text-sm font-semibold mt-8 group-hover:text-[#F58220] transition">
                  Explore Program →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section id="subjects" className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <p className="text-[#F58220] text-sm font-semibold">THE CURRICULUM</p>

          <h2 className="text-3xl font-bold text-[#073B70] mt-2 mb-8">
            Subjects covered
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {subjects.map((subject) => (
              <Link
                to={subject.link}
                key={subject.name}
                className="group relative block h-64 md:h-80 overflow-hidden rounded-xl cursor-pointer"
              >
                {/* IMAGE */}
                <img
                  src={subject.image}
                  alt={subject.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

                {/* SUBJECT NAME */}
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-2xl font-bold text-white">
                    {subject.name}
                  </h3>

                  <div className="w-10 h-1 bg-[#F58220] mt-3 rounded-full" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
