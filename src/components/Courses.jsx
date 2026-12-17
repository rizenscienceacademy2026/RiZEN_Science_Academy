
import { Link } from "react-router-dom";

const courses = [
  {
    id: 1,
    name: "IIT-JEE",
    category: "ENGINEERING",
    image: "/RIZEN_JEE.png",
    details: ["Expert Faculty", "Structured Preparation", "Regular Mock Tests"],
    link: "/iit-jee",
  },
  {
    id: 2,
    name: "NEET",
    category: "MEDICAL",
    image: "/RIZEN_NEET.png",
    details: ["Experienced Mentors", "Concept-Based Learning", "Practice Sessions"],
    link: "/neet",
  },
  {
    id: 3,
    name: "MHT-CET",
    category: "MAHARASHTRA",
    image: "/RIZEN_MHT_CET.png",
    details: ["Complete CET Preparation", "Exam-Oriented Learning", "Regular Tests"],
    link: "/mht-cet",
  },
  {
    id: 4,
    name: "NDA",
    category: "DEFENCE",
    image: "/RIZEN_NDA.png",
    details: ["Defence Exam Guidance", "Academic Preparation", "Personality Development"],
    link: "/nda",
  },
];

export default function Courses() {
  return (
    <section className="bg-gradient-to-b from-slate-50 via-slate-100 to-slate-200 px-4 pt-32 pb-12 sm:px-6 sm:pt-36 sm:pb-16 lg:px-10 lg:pt-40 lg:pb-20">

      {/* Heading */}
      <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">
        <span className="inline-block rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-bold tracking-[3px] text-[#073B70] shadow-sm sm:text-sm">
          OUR COURSES
        </span>

        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#073B70] sm:text-4xl md:text-5xl">
          Courses We Offer
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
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
            className="group relative block h-57.5 cursor-pointer overflow-hidden rounded-2xl border-2 border-[#64748B] bg-black shadow-lg shadow-slate-300/50 transition-all duration-500 hover:-translate-y-1 hover:border-[#073B70] hover:shadow-xl hover:shadow-[#073B70]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#073B70] focus-visible:ring-offset-2 sm:h-65 md:h-72.5 lg:h-77.5"
          >

            {/* Background Image */}
            <img
              src={course.image}
              alt={course.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Default Content */}
            <div className="absolute inset-0 z-0 flex flex-col justify-end p-5 transition-all duration-500 group-hover:translate-y-2 group-hover:opacity-0 sm:p-7">

              <span className="w-fit rounded-full border border-white/30 bg-[#073B70]/50 px-3 py-1 text-[10px] font-bold tracking-[2.5px] text-white backdrop-blur-md sm:text-xs">
                {course.category}
              </span>

              <h3 className="mt-3 text-2xl font-extrabold text-white drop-shadow-lg sm:text-3xl">
                {course.name}
              </h3>

              <p className="mt-1 text-xs font-medium text-slate-200 sm:text-sm">
                Classroom &amp; Test Series
              </p>

              <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 text-lg text-white backdrop-blur-md sm:right-7 sm:top-7">
                ↗
              </span>
            </div>

            {/* Warm Champagne Hover Overlay */}
            <div className="absolute inset-0 z-10 flex items-center bg-gradient-to-br from-[#F2E8D8] via-[#E8D8BD] to-[#D9C5A5] p-5 opacity-0 transition-all duration-500 ease-in-out group-hover:opacity-100 sm:p-7">

              {/* Decorative Circles */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#073B70]/15 transition-transform duration-700 group-hover:scale-125" />

              <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#073B70]/15" />

              {/* Decorative Accent */}
              <div className="pointer-events-none absolute bottom-0 right-0 h-1.5 w-1/2 bg-gradient-to-r from-transparent via-[#073B70]/20 to-[#073B70]/40" />

              {/* Hover Information */}
              <div className="relative w-full translate-y-5 transition-transform duration-500 ease-out group-hover:translate-y-0">

                <span className="inline-flex items-center rounded-full border border-[#073B70]/20 bg-white/40 px-3 py-1 text-[10px] font-bold tracking-[2.5px] text-[#073B70] sm:text-xs">
                  {course.category}
                </span>

                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[#073B70] sm:text-3xl">
                  {course.name}
                </h3>

                <div className="my-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#073B70] to-[#7896B2] sm:my-4" />

                {/* Course Details */}
                <div className="space-y-3">
                  {course.details.map((detail, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#073B70]/30 bg-white/50 text-xs font-bold text-[#073B70]">
                        ✓
                      </span>

                      <p className="text-xs font-semibold text-[#17212B] sm:text-sm">
                        {detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Explore Button */}
                <span className="mt-5 inline-flex items-center gap-3 rounded-lg border border-[#073B70] bg-[#073B70] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all duration-300 group-hover:border-[#0B477F] group-hover:bg-[#0B477F] sm:text-sm">
                  Explore Course

                  <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </span>

              </div>
            </div>

          </Link>
        ))}

      </div>

      {/* Academy Description */}
      <div className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl bg-gradient-to-br from-[#073B70] via-[#0B477F] to-[#061A32] px-6 py-7 text-center shadow-lg sm:mt-14 sm:px-10 sm:py-8">

        <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-20 -left-12 h-44 w-44 rounded-full border border-white/10" />

        <div className="relative">
          <p className="text-base font-medium leading-relaxed text-white sm:text-lg md:text-xl">
            Empowering young minds through the power of science, innovation,
            and discovery.
          </p>

          <p className="mt-2 text-base leading-relaxed text-slate-200 sm:text-lg md:text-xl">
            <span className="font-bold text-white">
              At Rizen Science Academy,
            </span>
            {" "}we create an engaging learning environment where curiosity
            grows, knowledge inspires, and future innovators begin their journey.
          </p>
        </div>

      </div>

    </section>
  );
}
