import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Users,
  Clock,
  GraduationCap,
  Award,
} from "lucide-react";

function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden bg-slate-200 border-b border-slate-300 text-gray-900 flex items-center"
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/Hero.jpg"
          alt="Rizen Science Academy students learning"
          fetchPriority="high"
          className="w-full h-full object-cover object-center opacity-25 contrast-[1.05] animate-[heroZoom_20s_ease-in-out_infinite_alternate]"
        />
      </div>

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-50 via-slate-100/95 via-55% to-blue-100/60" />

      {/* Bottom Gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-slate-100 via-transparent to-white/60" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-16 pt-32 pb-28">
        <div className="max-w-3xl">

          {/* Badge */}
          <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full border border-gray-300 bg-white/90">
            <span className="h-2 w-2 rounded-full bg-[#1E3A8A]" />

            <span className="text-xs md:text-sm font-semibold tracking-wider text-[#1E3A8A] uppercase">
              NAGPUR'S MOST SYSTEMATIC COACHING INSTITUTE
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[82px] font-bold leading-[1.08] tracking-tight mb-7 text-gray-900">
            Strong Basics.
            <br />
            Small Batches.
            <br />

            <span className="bg-linear-to-r from-[#0B1F3A] via-[#1E3A8A] to-sky-500 bg-clip-text font-serif italic text-transparent">
              Real Results.
            </span>
          </h1>

          {/* Description */}
          <p className="max-w-2xl text-base md:text-lg leading-8 text-gray-700 mb-8">
            At Rizen Science Academy in Sadar, Nagpur, students prepare for
            IIT-JEE, NEET, MHT-CET and NDA with 25+ years of teaching
            experience, 40-student batches, 6 hours of daily classes and regular
            doubt-clearing.
          </p>

          {/* Course Tags */}
          <div className="flex flex-wrap gap-3 mb-9">
            {[
              { name: "IIT-JEE", path: "/iit-jee" },
              { name: "NEET", path: "/neet" },
              { name: "MHT-CET", path: "/mht-cet" },
              { name: "NDA", path: "/nda" },
            ].map((course) => (
              <Link
                key={course.name}
                to={course.path}
                className="inline-block px-4 py-2 rounded-full border border-[#1E3A8A] bg-[#1E3A8A] text-sm font-semibold text-white transition-colors duration-300 hover:bg-gray-200 hover:text-[#1E3A8A] hover:border-gray-200 cursor-pointer"
              >
                {course.name}
              </Link>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-14">
            <Link
              to="/courses"
              className="group inline-flex items-center gap-3 rounded-lg bg-linear-to-r from-[#0B1F3A] via-[#1E3A8A] to-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:from-[#102A4C] hover:to-sky-500 hover:shadow-xl"
            >
              View All Courses

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Academy Statistics */}
          <div className="flex flex-wrap gap-8 md:gap-12 border-t border-gray-300 pt-8">

            {/* Experience */}
            <div className="flex items-center gap-3">
              <GraduationCap size={32} className="text-[#1E3A8A] shrink-0" />

              <div className="flex flex-col gap-1">
                <strong className="text-2xl font-bold text-gray-900">
                  25+
                </strong>

                <small className="text-[10px] tracking-widest text-gray-600 uppercase font-semibold">
                  Years Experience
                </small>
              </div>
            </div>

            {/* Batch Size */}
            <div className="flex items-center gap-3">
              <Users size={30} className="text-[#1E3A8A] shrink-0" />

              <div className="flex flex-col gap-1">
                <strong className="text-2xl font-bold text-gray-900">
                  40
                </strong>

                <small className="text-[10px] tracking-widest text-gray-600 uppercase font-semibold">
                  Students Per Batch
                </small>
              </div>
            </div>

            {/* Daily Classes */}
            <div className="flex items-center gap-3">
              <Clock size={30} className="text-[#1E3A8A] shrink-0" />

              <div className="flex flex-col gap-1">
                <strong className="text-2xl font-bold text-gray-900">
                  6 Hrs
                </strong>

                <small className="text-[10px] tracking-widest text-gray-600 uppercase font-semibold">
                  Daily Classes
                </small>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Daily Schedule Highlight Card */}
      <div className="absolute right-8 lg:right-20 bottom-32 z-10 hidden lg:block">
        <div className="relative w-64 rounded-2xl border border-sky-400/25 bg-linear-to-br from-[#08172E] via-[#102A4C] to-[#1E3A8A] p-6 text-white shadow-2xl shadow-blue-950/30">

          {/* Top Section */}
          <div className="flex items-center gap-3 mb-5">
            <div className="rounded-lg bg-white/10 p-2.5">
              <Clock className="text-sky-300" size={27} />
            </div>

            <div>
              <p className="text-[10px] tracking-widest text-sky-300 font-semibold">
                DAILY SCHEDULE
              </p>

              <p className="text-sm font-semibold text-white">
                Batch &amp; Timings
              </p>
            </div>
          </div>

          {/* Schedule Stat */}
          <div className="flex items-baseline gap-1.5 mb-1">
            <h2 className="bg-linear-to-r from-white to-sky-300 bg-clip-text text-5xl font-extrabold text-transparent">
              6
            </h2>

            <span className="text-2xl font-bold text-sky-300">
              Hrs
            </span>
          </div>

          <p className="text-sm font-semibold text-white">
            Daily Classroom Coaching
          </p>

          <p className="text-xs text-slate-300 mt-1">
            Mon–Sat, 8:00 AM to 8:00 PM
          </p>

          {/* Divider */}
          <div className="my-5 h-px bg-linear-to-r from-sky-400/50 via-white/20 to-transparent" />

          {/* Bottom Section */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-white">
                Rizen Science Academy
              </p>

              <p className="text-[10px] text-slate-300 mt-1">
                Sadar, Nagpur • 40 Students/Batch
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-sky-400/30 bg-white/10">
              <Award size={19} className="text-sky-300" />
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Hero;