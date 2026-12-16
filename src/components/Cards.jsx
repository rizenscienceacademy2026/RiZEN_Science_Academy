import { Link } from "react-router-dom";

const courses = [
  {
    id: 1,
    name: "IIT-JEE",
    category: "ENGINEERING",
    image: "https://vidyadooteducation.com/wp-content/uploads/2026/04/iit-jee.png",
    details: ["Expert Faculty", "Structured Preparation", "Regular Mock Tests"],
    link: "/iit-jee",
  },
  {
    id: 2,
    name: "NEET",
    category: "MEDICAL",
    image: "https://vidyadooteducation.com/wp-content/uploads/2026/04/neet.png",
    details: ["Experienced Mentors", "Concept-Based Learning", "Practice Sessions"],
    link: "/neet",
  },
  {
    id: 3,
    name: "MHT-CET",
    category: "MAHARASHTRA",
    image: "https://vidyadooteducation.com/wp-content/uploads/2026/04/mhtcet.png",
    details: ["Complete CET Preparation", "Exam-Oriented Learning", "Regular Tests"],
    link: "/mht-cet",
  },
  {
    id: 4,
    name: "NDA",
    category: "DEFENCE",
    image: "https://vidyadooteducation.com/wp-content/uploads/2026/04/nda.png",
    details: ["Defence Exam Guidance", "Academic Preparation", "Personality Development"],
    link: "/nda",
  },
];

export default function Cards() {
  return (
    <section className="border-b border-slate-300 bg-linear-to-b from-slate-50 via-blue-50/70 to-slate-200 px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      {/* Heading */}
      <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">
        <span className="inline-block rounded-full border border-blue-200 bg-white/80 px-4 py-1 text-xs font-bold tracking-[3px] text-[#1E3A8A] shadow-xs sm:text-sm">
          OUR COURSES
        </span>

        <h2 className="mt-3 bg-linear-to-r from-[#0B1F3A] via-[#1E3A8A] to-sky-500 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-4xl md:text-5xl">
          Courses We Offer
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
          Focused classroom coaching for IIT-JEE, NEET, MHT-CET and NDA in
          40-student batches.
        </p>
      </div>

      {/* Responsive Course Grid */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-7">
        {courses.map((course) => (
          <Link
            to={course.link}
            key={course.id}
            className="group relative block h-57.5 cursor-pointer overflow-hidden rounded-2xl bg-[#EAF3FF] shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl sm:h-65 md:h-72.5 lg:h-77.5"
          >
            {/* Background Image */}
            <img
              src={course.image}
              alt={course.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-contain p-1 transition-transform duration-500 group-hover:scale-105"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-[#08172E]/95 via-[#102A4C]/20 to-transparent" />

            {/* Default Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-5 transition-opacity duration-300 group-hover:opacity-0 sm:p-7">
              <span className="text-[10px] font-bold tracking-[2.5px] text-sky-300 sm:text-xs">
                {course.category}
              </span>

              <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                {course.name}
              </h3>

              <p className="mt-1 text-xs text-slate-200 sm:text-sm">
                Classroom &amp; Test Series
              </p>

              <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg text-white backdrop-blur-sm sm:right-7 sm:top-7">
                ↗
              </span>
            </div>

            {/* Hover Details */}
            <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-[#08172E]/95 via-[#102A4C]/90 to-[#1E3A8A]/85 p-5 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 sm:p-7">
              <div className="w-full">
                <span className="text-[10px] font-bold tracking-[2.5px] text-sky-300 sm:text-xs">
                  {course.category}
                </span>

                <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                  {course.name}
                </h3>

                <div className="my-3 h-1 w-12 rounded-full bg-linear-to-r from-sky-400 to-blue-500 sm:my-4" />

                {/* Course Details */}
                <div className="space-y-2">
                  {course.details.map((detail, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 text-xs text-slate-200 sm:text-sm"
                    >
                      <span className="text-sky-400">✦</span>
                      {detail}
                    </div>
                  ))}
                </div>

                <span className="mt-4 inline-flex items-center gap-3 rounded-lg bg-linear-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-md transition-all duration-300 hover:from-white hover:to-white hover:text-[#102A4C] sm:mt-5 sm:px-5 sm:text-sm">
                  Explore Course
                  <span>↗</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Academy Description */}
      <div className="mx-auto mt-10 max-w-4xl rounded-2xl bg-linear-to-r from-[#08172E] via-[#102A4C] to-[#1E3A8A] px-6 py-7 text-center shadow-lg sm:mt-14 sm:px-10 sm:py-8">
        <p className="text-base leading-relaxed text-slate-100 sm:text-lg md:text-xl">
          Empowering young minds through the power of science, innovation, and
          discovery.
        </p>
        <p className="mt-1 text-base leading-relaxed text-slate-200 sm:text-lg md:text-xl">
          <span className="bg-linear-to-r from-sky-300 to-cyan-200 bg-clip-text font-bold text-transparent">
            {" "}
            At Rizen Science Academy,
          </span>{" "}
          we create an engaging learning environment where curiosity grows,
          knowledge inspires, and future innovators begin their journey.
        </p>
      </div>
    </section>
  );
}
