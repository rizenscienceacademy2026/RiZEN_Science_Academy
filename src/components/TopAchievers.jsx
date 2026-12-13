
import React, { useEffect, useState } from "react";

const students = [
  {
    id: 1,
    name: "Ekansh Bhaisare",
    college: "MHT-CET",
    achievement: "97.04 Percentile",
    image: "https://vidyadooteducation.com/wp-content/uploads/2026/04/Screenshot-2026-04-24-232406.png",
    color: "border-t-blue-900",
  },
  {
    id: 2,
    name: "Sanjeet Bakshare",
    college: "GMC",
    achievement: "Medical Selection",
    image: "https://vidyadooteducation.com/wp-content/uploads/2026/04/Screenshot-2026-04-24-232335.png",
    color: "border-t-blue-900",
  },
  {
    id: 3,
    name: "Mayur Bambore",
    college: "GMC Nagpur",
    achievement: "Medical Selection",
    image: "https://vidyadooteducation.com/wp-content/uploads/2026/04/ChatGPT-Image-Apr-24-2026-11_21_09-PM.png",
    color: "border-t-blue-900",
  },
  {
    id: 4,
    name: "Student Four",
    college: "Engineering",
    achievement: "95.50 Percentile",
    image: "/students/student4.jpg",
    color: "border-t-blue-900",
  },
  {
    id: 5,
    name: "Student Five",
    college: "Medical",
    achievement: "Medical Selection",
    image: "/students/student5.jpg",
    color: "border-t-blue-900",
  },
];

const colleges = [
  "GMC Nagpur",
  "COEP Pune",
  "VJTI Mumbai",
  "MET Mumbai",
  "Ramdeobaba Nagpur",
  "JHMC Nagpur",
  "& Many More",
];

const TopAchievers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  // Responsive slider
  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    updateCards();
    window.addEventListener("resize", updateCards);

    return () => window.removeEventListener("resize", updateCards);
  }, []);

  const maxIndex = Math.max(0, students.length - visibleCards);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Auto slider
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  // Reset slider on screen resize
  useEffect(() => {
    setCurrentIndex(0);
  }, [visibleCards]);

  return (
    <section className="relative overflow-hidden bg-[#f4f7fd] mb-15">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-[1450px]">

        {/* Heading Section */}
        <div className="mx-auto mb-14 max-w-2xl text-center">

          <span className="inline-block rounded-full bg-orange-300 px-50 py-3 text-lg font-semibold tracking-[2px] text-orange-700">
            TOP ACHIEVERS
          </span>

          <h2 className="mt-16 text-4xl font-bold leading-tight text-[#1c2948] sm:text-5xl lg:text-[54px]">
            Proud Students of
            <span className="block text-orange-400">Rizen Science Academy</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
            Our students have achieved excellent scores and secured
            admission in reputed colleges through dedication, expert
            guidance and continuous support.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-orange-500" />

        </div>

        {/* Students Slider */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          className="relative"
        >

          <div className="overflow-hidden px-1 py-4">

            <div
              className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
              style={{
                width: `${(students.length / visibleCards) * 100}%`,
                transform: `translateX(-${currentIndex * (100 / students.length)}%)`,
              }}
            >

              {students.map((student) => (

                <div
                  key={student.id}
                  style={{
                    flex: `0 0 ${100 / students.length}%`,
                  }}
                  className="px-2.5 sm:px-3.5"
                >

                  {/* Student Card */}
                  <div
                    className={`group relative flex h-full min-h-[390px] flex-col items-center overflow-hidden rounded-[28px] border-t-[5px] ${student.color} bg-slate-300 px-5 py-10 text-center shadow-[0_10px_35px_rgba(37,61,105,0.06)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_50px_rgba(37,61,105,0.14)] sm:min-h-[410px] sm:px-6`}
                  >

                    {/* Image */}
                    <div className="relative mb-7 h-36 w-36 shrink-0 rounded-full border-2 border-orange-500 p-1.5 shadow-[0_10px_30px_rgba(37,61,105,0.12)] transition-transform duration-500 group-hover:scale-110 sm:h-40 sm:w-40">

                      <img
                        src={student.image}
                        alt={student.name}
                        className="h-full w-full rounded-full border-[3px] border-white object-cover"
                      />

                    </div>

                    {/* Student Information */}
                    <h3 className="text-xl font-semibold text-[#202d4b] transition-colors duration-300 group-hover:text-blue-700 sm:text-2xl">
                      {student.name}
                    </h3>

                    <p className="mt-3 text-base font-bold text-lime-600">
                      {student.college}
                    </p>

                    <span className="mt-6 inline-block rounded-full bg-orange-100 px-6 py-3 text-sm font-medium text-orange-700 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
                      {student.achievement}
                    </span>

                    {/* Bottom Text */}
                    <div className="mt-auto pt-7 text-xs font-medium tracking-wide text-slate-900 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      PROUD MOMENT OF VIDYADOOT
                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* Slider Navigation */}
          <div className="mt-7 flex items-center justify-center gap-5">

            <button
              onClick={prevSlide}
              aria-label="Previous students"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-xl text-blue-700 shadow-sm transition-all duration-300 hover:scale-110 hover:bg-blue-700 hover:text-white"
            >
              &#8592;
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">

              {Array.from({ length: maxIndex + 1 }).map((_, index) => (

                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? "w-8 bg-blue-700"
                      : "w-2.5 bg-slate-300 hover:bg-orange-400"
                  }`}
                />

              ))}

            </div>

            <button
              onClick={nextSlide}
              aria-label="Next students"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-xl text-blue-700 shadow-sm transition-all duration-300 hover:scale-110 hover:bg-blue-700 hover:text-white"
            >
              &#8594;
            </button>

          </div>

        </div>

        {/* College Admission Section */}
        <div className="relative mt-16 overflow-hidden rounded-[28px] bg-[#051837] px-5 py-12 text-center shadow-xl sm:px-10 lg:py-14">

          {/* Background Decoration */}
          <div className="pointer-events-none absolute -right-20 -top-28 h-64 w-64 rounded-full border-[35px] border-white/5" />

          <p className="relative mb-8 text-sm font-semibold tracking-[2px] text-blue-100">
            OUR STUDENTS GOT ADMISSION IN
          </p>

          <div className="relative flex flex-wrap items-center justify-center gap-3">

            {colleges.map((college, index) => (

              <span
                key={index}
                className="cursor-default rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-blue-700 sm:px-6"
              >
                {college}
              </span>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default TopAchievers;