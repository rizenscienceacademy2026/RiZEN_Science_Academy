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
  const courses = [
    { name: "IIT-JEE", path: "/iit-jee" },
    { name: "NEET", path: "/neet" },
    { name: "MHT-CET", path: "/mht-cet" },
    { name: "NDA", path: "/nda" },
  ];

  const stats = [
    {
      value: "25+",
      label: "Years Experience",
      icon: GraduationCap,
    },
    {
      value: "40",
      label: "Students Per Batch",
      icon: Users,
    },
    {
      value: "6 Hrs",
      label: "Daily Classes",
      icon: Clock,
    },
  ];

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden border-b border-slate-300 bg-slate-200 text-gray-900 min-h-0 md:flex md:min-h-screen md:items-center"
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/Hero.jpg"
          alt="Rizen Science Academy students learning"
          fetchPriority="high"
          className="h-full w-full object-cover object-left opacity-35 contrast-[1.05] animate-[heroZoom_20s_ease-in-out_infinite_alternate] md:object-center md:opacity-25"
        />
      </div>

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-50/90 via-slate-100/85 via-55% to-blue-100/45 md:from-slate-50 md:via-slate-100/95 md:to-blue-100/60" />

      {/* Bottom Gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-slate-100/90 via-transparent to-white/40" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 pb-7 sm:px-8 sm:pt-28 sm:pb-10 md:px-12 md:py-28 lg:px-16">

        <div className="max-w-3xl">

          {/* Badge */}
          <div className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-gray-300 bg-white/90 px-3.5 py-2.5 shadow-sm sm:mb-8 sm:px-4">

            <span className="h-2 w-2 shrink-0 rounded-full bg-[#1E3A8A]" />

            <span className="text-[10px] font-semibold uppercase leading-relaxed tracking-wider text-[#1E3A8A] sm:text-xs md:text-sm">
              NAGPUR'S MOST SYSTEMATIC COACHING INSTITUTE
            </span>

          </div>

          {/* Heading */}
          <h1 className="mb-5 text-[clamp(2.35rem,9vw,3.2rem)] font-bold leading-[1.08] tracking-tight text-gray-900 sm:mb-7 sm:text-6xl md:text-7xl lg:text-[82px]">

            Strong Basics.
            <br />

            Small Batches.
            <br />

            <span className="bg-linear-to-r from-[#0B1F3A] via-[#1E3A8A] to-sky-500 bg-clip-text font-serif italic text-transparent">
              Real Results.
            </span>

          </h1>

          {/* Description */}
          <p className="mb-6 max-w-2xl text-sm leading-7 text-gray-700 sm:mb-8 sm:text-base sm:leading-8 md:text-lg">

            At Rizen Science Academy in Sadar, Nagpur, students prepare for
            IIT-JEE, NEET, MHT-CET and NDA with 25+ years of teaching
            experience, 40-student batches, 6 hours of daily classes and
            regular doubt-clearing.

          </p>

          {/* Course Tags */}
          <div className="mb-7 flex flex-wrap gap-2.5 sm:mb-9 sm:gap-3">

            {courses.map((course) => (
              <Link
                key={course.name}
                to={course.path}
                className="inline-flex items-center justify-center rounded-full border border-[#1E3A8A] bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:border-gray-300 hover:bg-gray-200 hover:text-[#1E3A8A] sm:px-5 sm:py-2.5 sm:text-sm"
              >
                {course.name}
              </Link>
            ))}

          </div>

          {/* CTA Button */}
          <div className="mb-8 flex flex-wrap items-center gap-4 sm:mb-12 md:mb-14">

            <Link
              to="/courses"
              className="group inline-flex items-center justify-center gap-3 rounded-lg bg-linear-to-r from-[#0B1F3A] via-[#1E3A8A] to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:from-[#102A4C] hover:to-sky-500 hover:shadow-xl sm:px-7 sm:py-4"
            >
              View All Courses

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />

            </Link>

          </div>

          {/* Academy Statistics */}
          <div className="grid grid-cols-3 gap-2 border-t border-gray-300/90 pt-5 sm:flex sm:flex-wrap sm:gap-8 sm:gap-y-6 sm:pt-8 md:gap-12">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3"
                >

                  <Icon
                    size={25}
                    className="shrink-0 text-[#1E3A8A] sm:h-8 sm:w-8"
                  />

                  <div className="flex min-w-0 flex-col gap-1">

                    <strong className="whitespace-nowrap text-xl font-bold text-gray-900 sm:text-2xl">
                      {stat.value}
                    </strong>

                    <small className="text-[8px] font-semibold uppercase leading-tight tracking-[0.08em] text-gray-600 sm:text-[10px] sm:tracking-widest">
                      {stat.label}
                    </small>

                  </div>

                </div>
              );
            })}

          </div>

        </div>
      </div>

      {/* Daily Schedule Card - Desktop Only */}
      <div className="absolute bottom-32 right-8 z-10 hidden lg:block xl:right-20">

        <div className="w-64 rounded-2xl border border-sky-400/25 bg-linear-to-br from-[#08172E] via-[#102A4C] to-[#1E3A8A] p-6 text-white shadow-2xl shadow-blue-950/30">

          {/* Top Section */}
          <div className="mb-5 flex items-center gap-3">

            <div className="rounded-lg bg-white/10 p-2.5">
              <Clock className="text-sky-300" size={27} />
            </div>

            <div>
              <p className="text-[10px] font-semibold tracking-widest text-sky-300">
                DAILY SCHEDULE
              </p>

              <p className="text-sm font-semibold text-white">
                Batch &amp; Timings
              </p>
            </div>

          </div>

          {/* Schedule Stat */}
          <div className="mb-1 flex items-baseline gap-1.5">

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

          <p className="mt-1 text-xs text-slate-300">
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

              <p className="mt-1 text-[10px] text-slate-300">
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