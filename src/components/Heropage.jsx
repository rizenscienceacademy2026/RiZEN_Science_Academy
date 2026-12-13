import { Link } from "react-router-dom";
import React from "react";
import {
  ArrowRight,
  ChevronDown,
  Users,
  Clock,
  GraduationCap,
  Award,
  BookOpen,
  Target,
  Sparkles,
} from "lucide-react";

function Hero() {
  return (
   <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden bg-[#071426] text-white flex items-center"
    >

      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">

        <img
          src="/Hero.jpg"
          alt="Vidyadoot students learning"
          fetchPriority="high"
          className="
            w-full h-full
            object-cover
            object-center
            brightness-[0.65]
            contrast-[1.1]
            saturate-[1.1]
            animate-[heroZoom_20s_ease-in-out_infinite_alternate]
          "
        />

      </div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071426] via-[#071426]/90 via-5% to-[#071426]/30" />

      {/* Bottom Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-transparent to-[#071426]/30" />

      {/* Green Ambient Glow */}
      <div className="absolute -left-40 top-1/4 w-[500px] h-[500px] rounded-full bg-lime-400/10 blur-[150px]" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-16 pt-32 pb-28">

        <div className="max-w-3xl">

          {/* Badge */}
          <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full border border-lime-400/30 bg-lime-400/10 backdrop-blur-md">

            <span className="h-2 w-2 rounded-full bg-lime-400 animate-pulse" />

            <span className="text-xs md:text-sm font-semibold tracking-wider text-lime-300 uppercase">
              Nagpur's Most Systematic Coaching Institute
            </span>

          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[82px] font-bold leading-[1.08] tracking-tight mb-7">

            Dream Big.

            <br />

            Prepare Smart.

            <br />

            <span className="text-lime-400 font-serif italic drop-shadow-[0_0_25px_rgba(163,230,53,0.25)]">
              Achieve More.
            </span>

          </h1>

          {/* Description */}
          <p className="max-w-2xl text-base md:text-lg leading-8 text-gray-200 mb-8">

            Your journey towards success begins at Vidyadoot Career
            Institute. Prepare for IIT-JEE, NEET, MHT-CET and NDA
            with experienced faculty, personalised mentoring,
            systematic learning and our proven 3M methodology.

          </p>

          {/* Course Tags */}
          <div className="flex flex-wrap gap-3 mb-9">

            {["IIT-JEE", "NEET", "MHT-CET", "NDA"].map((course) => (

              <span
                key={course}
                className="px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-sm font-medium text-gray-200 hover:bg-lime-400 hover:text-black hover:border-lime-400 transition-all duration-300"
              >
                {course}
              </span>

            ))}

          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-14">

            <Link
              to="/courses"
              className="group inline-flex items-center gap-3 bg-lime-400 hover:bg-lime-300 text-[#071426] px-7 py-4 font-bold text-sm rounded-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-lime-400/20"
            >

              Explore Our Courses

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />

            </Link>

          </div>

          {/* Academy Statistics */}
          <div className="flex flex-wrap gap-8 md:gap-12 border-t border-white/20 pt-8">

            {/* Experience */}
            <div className="flex items-center gap-3">

              <GraduationCap
                size={32}
                className="text-lime-400 shrink-0"
              />

              <div className="flex flex-col gap-1">

                <strong className="text-2xl font-bold">
                  25+
                </strong>

                <small className="text-[10px] tracking-widest text-gray-300 uppercase">
                  Years Experience
                </small>

              </div>

            </div>

            {/* Batch Size */}
            <div className="flex items-center gap-3">

              <Users
                size={30}
                className="text-lime-400 shrink-0"
              />

              <div className="flex flex-col gap-1">

                <strong className="text-2xl font-bold">
                  40
                </strong>

                <small className="text-[10px] tracking-widest text-gray-300 uppercase">
                  Students Per Batch
                </small>

              </div>

            </div>

            {/* Daily Classes */}
            <div className="flex items-center gap-3">

              <Clock
                size={30}
                className="text-lime-400 shrink-0"
              />

              <div className="flex flex-col gap-1">

                <strong className="text-2xl font-bold">
                  6 Hrs
                </strong>

                <small className="text-[10px] tracking-widest text-gray-300 uppercase">
                  Daily Classes
                </small>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* 100% Results Achievement Card */}
      <div className="absolute right-8 lg:right-20 bottom-32 z-10 hidden lg:block animate-[floatCard_4s_ease-in-out_infinite]">

        <div className="relative w-64 p-6 rounded-xl border border-[#D9A52B]/40 bg-[#071B35]/85 backdrop-blur-xl shadow-2xl shadow-black/30">

          {/* Top Section */}
          <div className="flex items-center gap-3 mb-5">

            <div className="p-2.5 rounded-lg bg-[#D9A52B]/15">
              <Award className="text-[#D9A52B]" size={27} />
            </div>

            <div>
              <p className="text-[10px] tracking-widest text-gray-400 font-semibold">
                ACADEMIC EXCELLENCE
              </p>

              <p className="text-sm font-semibold text-white">
                Our Achievement
              </p>
            </div>

          </div>

          {/* Results */}
          <div className="flex items-baseline gap-1 mb-1">

            <h2 className="text-5xl font-extrabold text-[#D9A52B]">
              100
            </h2>

            <span className="text-2xl font-bold text-[#D9A52B]">
              %
            </span>

          </div>

          <p className="text-sm font-semibold text-white">
            Outstanding Results
          </p>

          <p className="text-xs text-gray-400 mt-1">
            A commitment to academic success.
          </p>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-[#D9A52B]/60 via-white/20 to-transparent my-5" />

          {/* Bottom Section */}
          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs font-semibold text-white">
                Rizen Science Academy
              </p>

              <p className="text-[10px] text-gray-400 mt-1">
                Excellence Through Education
              </p>
            </div>

            <div className="h-9 w-9 rounded-full border border-[#D9A52B]/50 flex items-center justify-center bg-[#D9A52B]/10">
              <Award size={19} className="text-[#D9A52B]" />
            </div>

          </div>

        </div>

      </div>


    </section>
    
  );
}

export default Hero;
