import React, { useEffect, useState } from "react";

const students = [
  {
    id: 1,
    name: "Ekansh Bhaisare",
    college: "MHT-CET",
    achievement: "97.04 Percentile",
    image:
      "https://vidyadooteducation.com/wp-content/uploads/2026/04/Screenshot-2026-04-24-232406.png",
  },
  {
    id: 2,
    name: "Sanjeet Bakshare",
    college: "GMC",
    achievement: "Medical Selection",
    image:
      "https://vidyadooteducation.com/wp-content/uploads/2026/04/Screenshot-2026-04-24-232335.png",
  },
  {
    id: 3,
    name: "Mayur Bambore",
    college: "GMC Nagpur",
    achievement: "Medical Selection",
    image:
      "https://vidyadooteducation.com/wp-content/uploads/2026/04/ChatGPT-Image-Apr-24-2026-11_21_09-PM.png",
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

  // Responsive Cards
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

  // Auto Slider
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  // Reset Slider on Resize
  useEffect(() => {
    setCurrentIndex(0);
  }, [visibleCards]);

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-slate-100 via-blue-50/60 to-slate-200 px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:pb-20">

      <div className="pointer-events-none absolute -right-32 bottom-20 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl sm:h-72 sm:w-72" />

      <div className="relative mx-auto max-w-[1450px]">

        {/* Heading Section */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">

          <span className="inline-block rounded-full border border-blue-200 bg-white/85 px-5 py-2 text-xs font-bold tracking-[2px] text-[#1E3A8A] shadow-xs sm:px-7 sm:py-3 sm:text-sm">
            TOP ACHIEVERS
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#0B1F3A] sm:mt-8 sm:text-4xl md:text-5xl lg:text-[54px]">
            Proud Students of
            <span className="mt-1 block bg-linear-to-r from-[#0B1F3A] via-[#1E3A8A] to-sky-500 bg-clip-text text-transparent">
              Rizen Science Academy
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:mt-6 sm:text-base md:text-lg">
            Our students have secured strong scores and admissions in reputed
            colleges through regular classroom practice and faculty guidance.
          </p>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-linear-to-r from-[#1E3A8A] to-sky-400 sm:mt-6 sm:w-20" />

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

          {/* Slider */}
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
                  className="px-2 sm:px-3"
                >

                  {/* Student Card */}
                  <div className="group relative flex min-h-[360px] h-full flex-col items-center overflow-hidden rounded-2xl border-t-[5px] border-blue-900 bg-white px-4 py-8 text-center shadow-[0_10px_35px_rgba(37,61,105,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(37,61,105,0.14)] sm:min-h-[390px] sm:rounded-[24px] sm:px-5 sm:py-9 lg:min-h-[410px] lg:rounded-[28px] lg:px-6 lg:py-10">

                    {/* Image */}
                    <div className="relative mb-6 h-28 w-28 shrink-0 rounded-full border-2 border-orange-500 p-1.5 shadow-lg transition-transform duration-500 group-hover:scale-110 sm:mb-7 sm:h-36 sm:w-36 lg:h-40 lg:w-40">

                      <img
                        src={student.image}
                        alt={student.name}
                        loading="lazy"
                        className="h-full w-full rounded-full border-[3px] border-white object-cover"
                      />

                    </div>

                    {/* Student Information */}
                    <h3 className="text-lg font-semibold text-[#202d4b] transition-colors duration-300 group-hover:text-blue-700 sm:text-xl lg:text-2xl">
                      {student.name}
                    </h3>

                    <p className="mt-2 text-sm font-bold text-lime-600 sm:mt-3 sm:text-base">
                      {student.college}
                    </p>

                    <span className="mt-5 inline-block rounded-full bg-orange-100 px-4 py-2.5 text-xs font-semibold text-orange-700 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white sm:mt-6 sm:px-6 sm:py-3 sm:text-sm">
                      {student.achievement}
                    </span>

                    {/* Bottom Text */}
                    <div className="mt-auto pt-6 text-[10px] font-semibold tracking-wide text-slate-500 opacity-0 transition-all duration-300 group-hover:opacity-100 sm:text-xs">
                      PROUD MOMENT OF RIZEN SCIENCE ACADEMY
                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* Slider Navigation */}
          <div className="mt-5 flex items-center justify-center gap-3 sm:mt-7 sm:gap-5">

            <button
              onClick={prevSlide}
              aria-label="Previous students"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-lg text-blue-700 shadow-sm transition-all duration-300 hover:scale-110 hover:bg-blue-700 hover:text-white sm:h-11 sm:w-11 sm:text-xl"
            >
              &#8592;
            </button>

            {/* Dots */}
            <div className="flex items-center gap-1.5 sm:gap-2">

              {Array.from({ length: maxIndex + 1 }).map((_, index) => (

                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={currentIndex === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 sm:h-2.5 ${currentIndex === index
                    ? "w-6 bg-blue-700 sm:w-8"
                    : "w-2 bg-slate-300 hover:bg-orange-400 sm:w-2.5"
                    }`}
                />

              ))}

            </div>

            <button
              onClick={nextSlide}
              aria-label="Next students"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-lg text-blue-700 shadow-sm transition-all duration-300 hover:scale-110 hover:bg-blue-700 hover:text-white sm:h-11 sm:w-11 sm:text-xl"
            >
              &#8594;
            </button>

          </div>

        </div>

        {/* College Admission Section */}
        <div className="relative mt-12 overflow-hidden rounded-2xl border border-[#E5D3B8] bg-[#FDF6EC] px-4 py-9 text-center shadow-lg sm:mt-16 sm:rounded-[28px] sm:px-8 sm:py-12 lg:px-10 lg:py-14">

          {/* Background Decoration */}
          <div className="pointer-events-none absolute -right-20 -top-28 h-52 w-52 rounded-full border-[25px] border-[#991B1B]/5 sm:h-64 sm:w-64 sm:border-[35px]" />

          <p className="relative mb-6 text-xs font-bold tracking-[1.5px] text-[#991B1B] sm:mb-8 sm:text-sm sm:tracking-[2px]">
            OUR STUDENTS GOT ADMISSION IN
          </p>

          <div className="relative flex flex-wrap items-center justify-center gap-2 sm:gap-3">

            {colleges.map((college, index) => (

              <span
                key={index}
                className="cursor-default rounded-full border border-[#991B1B]/25 bg-white px-3 py-2 text-xs font-semibold text-[#991B1B] transition-all duration-300 hover:-translate-y-1 hover:bg-[#991B1B] hover:text-white sm:px-5 sm:py-3 sm:text-sm md:px-6"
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