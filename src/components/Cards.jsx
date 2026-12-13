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
    <section className="bg-slate-100 px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">

      {/* Heading */}
      <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">

        <span className="text-sm font-bold tracking-[3px] text-blue-600 sm:text-lg">
          OUR COURSES
        </span>

        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#102A4C] sm:text-4xl md:text-5xl">
          Choose Your Dream Course
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
          Expert guidance. Structured preparation. Your journey towards
          success starts here.
        </p>

      </div>

      {/* Responsive Course Grid */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-7">

        {courses.map((course) => (
          <article
            key={course.id}
            className="group relative h-[230px] cursor-pointer overflow-hidden rounded-2xl bg-[#102A4C] shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl sm:h-[260px] md:h-[290px] lg:h-[310px]"
          >

            {/* Background Image */}
            <img
              src={course.image}
              alt={course.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#102A4C] via-[#102A4C]/20 to-transparent" />

            {/* Default Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-5 transition-opacity duration-300 group-hover:opacity-0 sm:p-7">

              <span className="text-[10px] font-bold tracking-[2.5px] text-blue-300 sm:text-xs">
                {course.category}
              </span>

              <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                {course.name}
              </h3>

              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Dream. Prepare. Achieve.
              </p>

              <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg text-white backdrop-blur-sm sm:right-7 sm:top-7">
                ↗
              </span>

            </div>

            {/* Hover Details */}
            <div className="absolute inset-0 flex items-center justify-center bg-[#102A4C]/85 p-5 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 sm:p-7">

              <div className="w-full">

                <span className="text-[10px] font-bold tracking-[2.5px] text-blue-300 sm:text-xs">
                  {course.category}
                </span>

                <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                  {course.name}
                </h3>

                <div className="my-3 h-1 w-12 rounded-full bg-blue-500 sm:my-4" />

                {/* Course Details */}
                <div className="space-y-2">
                  {course.details.map((detail, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 text-xs text-slate-200 sm:text-sm"
                    >
                      <span className="text-blue-400">✦</span>
                      {detail}
                    </div>
                  ))}
                </div>

                <Link
                  to={course.link}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-4 inline-flex items-center gap-3 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#102A4C] sm:mt-5 sm:px-5 sm:text-sm"
                >
                  Explore Course
                  <span>↗</span>
                </Link>

              </div>
            </div>

          </article>
        ))}

      </div>

      {/* Academy Description */}
      <div className="mx-auto mt-10 max-w-4xl px-2 text-center sm:mt-14">

        <p className="text-base leading-relaxed text-blue-950 sm:text-lg md:text-xl">
          Empowering young minds through the power of science, innovation,
          and discovery.</p>
        <p className="text-base leading-relaxed text-blue-950 sm:text-lg md:text-xl">  
          <span className="font-bold text-blue-800">
            {" "}At Rizen Science Academy,
          </span>
          {" "}we create an engaging learning environment where curiosity
          grows, knowledge inspires, and future innovators begin their journey.
        </p>

      </div>

    </section>
  );
}
