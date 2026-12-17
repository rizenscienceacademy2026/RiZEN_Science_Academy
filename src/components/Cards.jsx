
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

export default function Cards() {
  return (
    <section className="border-b border-slate-200 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">

      {/* Heading */}
      <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">

        <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-4 py-1 text-xs font-bold tracking-[3px] text-[#073B70] sm:text-sm">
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
            className="group relative block h-57.5 cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-[#073B70] shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:h-65 md:h-72.5 lg:h-77.5"
          >

            {/* Background Image */}
            <img
              src={course.image}
              alt={course.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Default Content */}
            <div className="absolute inset-0 z-0 flex flex-col justify-end p-5 transition-opacity duration-300 group-hover:opacity-0 sm:p-7">

              <span className="text-[10px] font-bold tracking-[2.5px] text-slate-200 sm:text-xs">
                {course.category}
              </span>

              <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                {course.name}
              </h3>

              <p className="mt-1 text-xs text-slate-200 sm:text-sm">
                Classroom &amp; Test Series
              </p>

              <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/15 text-lg text-white backdrop-blur-md sm:right-7 sm:top-7">
                ↗
              </span>

            </div>

            {/* Improved Hover Overlay */}
            <div className="absolute inset-0 z-10 flex items-center bg-[#073B70]/10 p-5 opacity-0 backdrop-blur-0 transition-all duration-500 ease-in-out group-hover:bg-[#073B70]/80 group-hover:opacity-100 group-hover:backdrop-blur-[2px] sm:p-7">

              {/* Hover Information */}
              <div className="w-full translate-y-4 transition-transform duration-500 ease-out group-hover:translate-y-0">

                <span className="text-[10px] font-bold tracking-[2.5px] text-sky-200 sm:text-xs">
                  {course.category}
                </span>

                <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                  {course.name}
                </h3>

                <div className="my-3 h-1 w-12 rounded-full bg-white sm:my-4" />

                {/* Course Details */}
                <div className="space-y-3">
                  {course.details.map((detail, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15 text-xs font-bold text-white">
                        ✓
                      </span>

                      <p className="text-xs font-medium text-white/95 sm:text-sm">
                        {detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Explore Button */}
                <span className="mt-5 inline-flex items-center gap-3 rounded-lg border border-white/70 bg-white px-5 py-2.5 text-xs font-bold text-[#073B70] shadow-md transition-all duration-300 group-hover:border-white group-hover:bg-[#073B70] group-hover:text-white sm:text-sm">
                  Explore Course
                  <span className="text-base">↗</span>
                </span>

              </div>
            </div>

          </Link>
        ))}

      </div>

      {/* Academy Description */}
      <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-slate-200 bg-slate-50 px-6 py-7 text-center shadow-sm sm:mt-14 sm:px-10 sm:py-8">

        <p className="text-base leading-relaxed text-[#073B70] sm:text-lg md:text-xl">
          Empowering young minds through the power of science, innovation,
          and discovery.
        </p>

        <p className="mt-1 text-base leading-relaxed text-slate-600 sm:text-lg md:text-xl">
          <span className="font-bold text-[#073B70]">
            At Rizen Science Academy,
          </span>
          {" "}we create an engaging learning environment where curiosity
          grows, knowledge inspires, and future innovators begin their journey.
        </p>

      </div>

    </section>
  );
}
