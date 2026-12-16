import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaGraduationCap,
  FaBookOpen,
  FaBullseye,
  FaLightbulb,
  FaUsers,
  FaBrain,
  FaFlask,
  FaAtom,
  FaCheckCircle,
  FaArrowRight,
  FaChalkboardTeacher,
  FaMicroscope,
  FaStar,
  FaRocket,
} from "react-icons/fa";


// ================= SCROLL REVEAL =================

function Reveal({ children, direction = "up", delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  const directions = {
    up: "translate-y-12",
    left: "-translate-x-12",
    right: "translate-x-12",
    none: "scale-95",
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : `${directions[direction]} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
}


// ================= MAIN ABOUT PAGE =================

function About() {

  const values = [
    {
      icon: <FaBookOpen />,
      title: "Concept-Based Learning",
      description:
        "We focus on building strong fundamentals so students understand concepts rather than simply memorising information.",
    },
    {
      icon: <FaBullseye />,
      title: "Goal-Oriented Preparation",
      description:
        "Structured learning and focused preparation help students work towards their academic goals.",
    },
    {
      icon: <FaBrain />,
      title: "Critical Thinking",
      description:
        "We encourage students to think independently, analyse problems and develop effective solutions.",
    },
    {
      icon: <FaUsers />,
      title: "Student-Focused Approach",
      description:
        "We create a supportive learning environment where students can ask questions and grow with confidence.",
    },
  ];

  const approaches = [
    "Clear explanation of fundamental concepts",
    "Regular practice and problem-solving sessions",
    "Focus on academic performance and improvement",
    "Preparation aligned with examination requirements",
  ];

  const programs = [
    {
      icon: <FaGraduationCap />,
      title: "Class 11th",
      description:
        "Build a strong foundation in core subjects with structured learning and concept clarity.",
      image: "https://t3.ftcdn.net/jpg/00/89/80/90/360_F_89809086_WvhNjwfEtYJrxXi4cWQ8EyRCsBfiLiOi.jpg",
    },
    {
      icon: <FaBookOpen />,
      title: "Class 12th",
      description:
        "Focused academic preparation with regular practice and examination-oriented learning.",
      image: "https://lens.usercontent.google.com/banana?agsi=CmdnbG9iYWw6OjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAwZWI6MTo0MWY4MzYyYmM2NjlhNjQ4OjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAyZTE3NGEwMzM2ODowMDA2NjI3MTNkMWNkNDBmEAIYASIKaW1hZ2UvanBlZw==",
    },
    {
      icon: <FaRocket />,
      title: "Competitive Exams",
      description:
        "Focused preparation, practice and guidance for competitive entrance examinations.",
      image: "https://lens.usercontent.google.com/banana?agsi=CmdnbG9iYWw6OjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAwZWI6MTozYzY4ZjU3Yzg0NjMzMTdhOjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAyZTE3NGEwMzM2ODowMDA2NjI3MTNkM2VkNDdmEAIYASIKaW1hZ2UvanBlZw==",
    },
  ];

  const subjects = [
    { icon: <FaFlask />, name: "Chemistry" },
    { icon: <FaAtom />, name: "Physics" },
    { icon: <FaMicroscope />, name: "Biology" },
    { icon: <FaBrain />, name: "Mathematics" },
  ];

  const reasons = [
    {
      icon: <FaChalkboardTeacher />,
      title: "Focused Teaching",
    },
    {
      icon: <FaBrain />,
      title: "Concept Clarity",
    },
    {
      icon: <FaRocket />,
      title: "Academic Growth",
    },
    {
      icon: <FaStar />,
      title: "Learning Excellence",
    },
  ];

  return (
    <main className="overflow-hidden bg-slate-200 text-[#111827]">

      {/* ================= HERO ================= */}

      <section className="relative flex min-h-135 items-center overflow-hidden bg-linear-to-br from-slate-50 via-blue-50/70 to-slate-200 border-b border-[#E5E7EB] px-5 py-24 sm:px-8 lg:px-16">

        {/* Hero Content */}

        <div className="relative z-10 mt-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">

          <Reveal direction="left">

            <span className="inline-flex rounded-full border border-[#1E3A8A]/25 bg-[#1E3A8A]/10 px-5 py-2 text-sm font-semibold text-[#1E3A8A]">
              About Rizen Science Academy
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight text-[#111827] sm:text-5xl lg:text-6xl">

              Strong Concepts.

              <span className="block bg-linear-to-r from-[#0B1F3A] via-[#1E3A8A] to-sky-500 bg-clip-text text-transparent">
                Consistent Practice.
              </span>

              Personal Attention.

            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#4B5563] sm:text-lg">

              At Rizen Science Academy in Sadar, Nagpur, we focus on clear
              concepts, daily classroom practice, and direct faculty guidance
              in 40-student batches.

            </p>

            <Link
              to="/courses"
              className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-linear-to-r from-[#0B1F3A] via-[#1E3A8A] to-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:from-[#102A4C] hover:to-sky-500 hover:shadow-xl"
            >
              View Our Courses

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />

            </Link>

          </Reveal>

          {/* Hero Image */}

          <Reveal direction="right" delay={200}>

            <div className="relative">

              <div className="absolute -inset-3 rounded-3xl border border-[#1E3A8A]/25" />

              <img
                src="https://vidyadooteducation.com/wp-content/uploads/2026/04/Photo-09-04-26-2-08-45-PM-1-scaled-e1776862244227.jpg"
                alt="Students at Rizen Science Academy"
                className="relative h-75 w-full rounded-2xl object-cover shadow-2xl transition-transform duration-700 hover:scale-[1.03] sm:h-105"
              />

              <div className="absolute -bottom-6 -left-3 rounded-xl border border-sky-400/25 bg-linear-to-br from-[#08172E] via-[#102A4C] to-[#1E3A8A] p-5 text-white shadow-xl sm:-left-8">

                <p className="text-sm font-semibold text-sky-300">
                  Our Approach
                </p>

                <h3 className="mt-1 text-lg font-extrabold text-white">
                  Learn. Practice. Improve.
                </h3>

              </div>

            </div>

          </Reveal>

        </div>

      </section>


      {/* ================= MISSION & VISION ================= */}

      <section className="bg-slate-100 px-5 py-20 sm:px-8 lg:px-16">

        <div className="mx-auto max-w-7xl">

          <Reveal className="mx-auto mb-14 max-w-2xl text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0795B5]">
              Our Purpose
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Our Mission & Vision
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Creating an environment where learning becomes meaningful,
              focused and effective.
            </p>

          </Reveal>

          <div className="grid gap-7 md:grid-cols-2">

            <Reveal direction="left">

              <div className="group h-full rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-xl">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#071B35] text-2xl text-[#D9A52B] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#D9A52B] group-hover:text-[#071B35]">

                  <FaBullseye />

                </div>

                <h3 className="text-2xl font-bold">
                  Our Mission
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  To provide quality academic guidance that helps students
                  develop strong subject knowledge, independent thinking
                  and confidence through effective teaching and consistent
                  learning.
                </p>

              </div>

            </Reveal>

            <Reveal direction="right" delay={150}>

              <div className="group h-full rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-xl">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#071B35] text-2xl text-[#D9A52B] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#D9A52B] group-hover:text-[#071B35]">

                  <FaLightbulb />

                </div>

                <h3 className="text-2xl font-bold">
                  Our Vision
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  To inspire students to become confident learners who
                  approach academic challenges with curiosity,
                  determination and a strong foundation of knowledge.
                </p>

              </div>

            </Reveal>

          </div>

        </div>

      </section>


      {/* ================= CORE VALUES ================= */}

      <section className="px-5 py-20 sm:px-8 lg:px-16">

        <div className="mx-auto max-w-7xl">

          <Reveal className="mx-auto mb-14 max-w-2xl text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0795B5]">
              What We Believe
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Our Core Values
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              The principles that guide our approach to teaching and learning.
            </p>

          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {values.map((value, index) => (

              <Reveal key={value.title} delay={index * 120}>

                <div className="group h-full rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:border-[#0795B5]/40 hover:shadow-xl">

                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#EAF7FA] text-2xl text-[#0795B5] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#071B35] group-hover:text-[#D9A52B]">

                    {value.icon}

                  </div>

                  <h3 className="text-lg font-bold">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {value.description}
                  </p>

                </div>

              </Reveal>

            ))}

          </div>

        </div>

      </section>


      {/* ================= TEACHING APPROACH ================= */}

      <section className="overflow-hidden bg-slate-200 border-y border-[#E5E7EB] px-5 py-20 text-[#111827] sm:px-8 lg:px-16">

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <Reveal direction="left">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#1E3A8A]">
              How We Teach
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl text-[#111827]">

              Learning That Goes

              <span className="text-[#1E3A8A]">
                {" "}Beyond Textbooks
              </span>

            </h2>

            <p className="mt-6 leading-8 text-[#4B5563]">

              Effective preparation is not just about finishing a syllabus.
              It is about understanding concepts, solving questions daily,
              and getting doubts cleared on time.

            </p>

            <div className="mt-8 space-y-5">

              {approaches.map((item, index) => (

                <div
                  key={index}
                  className="group flex items-start gap-4 transition-transform duration-300 hover:translate-x-2"
                >

                  <FaCheckCircle className="mt-1 shrink-0 text-lg text-[#1E3A8A]" />

                  <p className="text-[#111827]">
                    {item}
                  </p>

                </div>

              ))}

            </div>

          </Reveal>

          <Reveal direction="right" delay={150}>

            <div className="relative">

              <div className="absolute -inset-4 rounded-3xl border border-[#D9A52B]/30" />

              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-4FK5uWmG_rhmOahd2acgkz_hITdgqrG2ZE6w9bSfwg&s=10"
                alt="Science education and practical learning"
                className="relative h-82.5 w-full rounded-2xl object-cover shadow-2xl transition-transform duration-700 hover:scale-[1.03] sm:h-105"
              />

            </div>

          </Reveal>

        </div>

      </section>


      {/* ================= ACADEMIC PROGRAMS ================= */}

      <section className="bg-slate-100 px-5 py-20 sm:px-8 lg:px-16">

        <div className="mx-auto max-w-7xl">

          <Reveal className="mx-auto mb-14 max-w-2xl text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0795B5]">
              Academic Programs
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Focused Learning for Every Goal
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Academic guidance designed to support students at important
              stages of their educational journey.
            </p>

          </Reveal>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {programs.map((program, index) => (

              <Reveal key={program.title} delay={index * 120}>

                <Link
                  to="/courses"
                  className="group relative block h-87.5 overflow-hidden rounded-2xl bg-[#071B35] shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                >

                  <img
                    src={program.image}
                    alt={program.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-[#071B35] via-[#071B35]/65 to-[#071B35]/10 transition-all duration-500 group-hover:via-[#071B35]/80" />

                  <div className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-xl text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#D9A52B] group-hover:text-[#071B35]">

                    <FaArrowRight />

                  </div>

                  <div className="absolute bottom-0 left-0 z-10 w-full p-6 sm:p-8">

                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D9A52B] text-xl text-[#071B35] transition-transform duration-300 group-hover:scale-110">

                      {program.icon}

                    </div>

                    <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                      {program.title}
                    </h3>

                    <p className="mt-3 max-w-sm text-sm leading-6 text-slate-200 sm:text-base">
                      {program.description}
                    </p>

                  </div>

                </Link>

              </Reveal>

            ))}

          </div>

        </div>

      </section>


      {/* ================= SUBJECTS ================= */}

      <section className="px-5 py-20 sm:px-8 lg:px-16">

        <div className="mx-auto max-w-7xl">

          <Reveal className="mb-12 text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#0795B5]">
              Academic Excellence
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Subjects We Focus On
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">
              Strengthening subject knowledge through conceptual
              understanding and focused academic preparation.
            </p>

          </Reveal>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

            {subjects.map((subject, index) => (

              <Reveal key={subject.name} delay={index * 100}>

                <div className="group flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:border-[#0795B5]/40 hover:shadow-xl">

                  <div className="mb-4 text-4xl text-[#0795B5] transition-all duration-500 group-hover:scale-125 group-hover:text-[#D9A52B]">

                    {subject.icon}

                  </div>

                  <h3 className="text-base font-bold sm:text-lg">
                    {subject.name}
                  </h3>

                </div>

              </Reveal>

            ))}

          </div>

        </div>

      </section>


      {/* ================= WHY CHOOSE US ================= */}

      <section className="bg-slate-100 px-5 py-20 sm:px-8 lg:px-16">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <Reveal direction="left">

              <span className="text-sm font-bold uppercase tracking-[3px] text-[#0795B5]">
                The Rizen Approach
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">

                Why Choose

                <span className="text-[#0795B5]">
                  {" "}Rizen Science Academy?
                </span>

              </h2>

              <p className="mt-6 leading-8 text-gray-600">

                We believe every student deserves an opportunity to
                understand, improve and achieve. Our academic approach
                focuses on creating a positive and productive learning
                experience.

              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">

                {reasons.map((item, index) => (

                  <div
                    key={index}
                    className="group flex items-center gap-3 transition-transform duration-300 hover:translate-x-2"
                  >

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#071B35] text-lg text-[#D9A52B] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#D9A52B] group-hover:text-[#071B35]">

                      {item.icon}

                    </div>

                    <h3 className="font-bold text-[#071B35]">
                      {item.title}
                    </h3>

                  </div>

                ))}

              </div>

            </Reveal>


            <Reveal direction="right" delay={150}>

              <div className="group rounded-2xl border border-[#E5E7EB] bg-slate-200 p-8 text-[#111827] shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl sm:p-10">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#1E3A8A] text-2xl text-white transition-transform duration-300 group-hover:rotate-6">

                  <FaGraduationCap />

                </div>

                <h3 className="text-2xl font-bold text-[#1E3A8A] sm:text-3xl">
                  More Than Just Classroom Lectures
                </h3>

                <p className="mt-5 leading-8 text-[#4B5563]">

                  Consistent daily practice, small batches of 40 students, and
                  direct faculty guidance help students build steady confidence
                  for board and entrance exams.

                </p>

                <div className="mt-8 border-t border-[#E5E7EB] pt-6">

                  <p className="text-lg font-semibold text-[#1E3A8A]">
                    Learn. Practice. Improve.
                  </p>

                  <p className="mt-2 text-sm text-[#4B5563]">
                    Rizen Science Academy • Sadar, Nagpur
                  </p>

                </div>

              </div>

            </Reveal>

          </div>

        </div>

      </section>

    </main>
  );
}

export default About;