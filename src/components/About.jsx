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
    <main className="overflow-hidden bg-white text-[#071B35]">

      {/* ================= HERO ================= */}

      <section className="relative flex min-h-[540px] items-center overflow-hidden bg-[#071B35] px-5 py-24 sm:px-8 lg:px-16">

        {/* Background Effects */}

        <div className="absolute -right-20 -top-20 h-80 w-80 animate-pulse rounded-full bg-[#0795B5]/20 blur-[100px]" />

        <div className="absolute -bottom-24 left-1/4 h-80 w-80 animate-pulse rounded-full bg-[#D9A52B]/10 blur-[100px]" />

        <div className="pointer-events-none absolute right-10 top-20 hidden h-72 w-72 animate-spin rounded-full border border-[#0795B5]/20 [animation-duration:35s] lg:block" />

        <div className="pointer-events-none absolute right-20 top-32 hidden h-52 w-52 animate-spin rounded-full border border-[#D9A52B]/30 [animation-duration:25s] lg:block" />

        {/* Floating Particles */}

        <div className="absolute right-[15%] top-[20%] h-3 w-3 animate-bounce rounded-full bg-[#D9A52B]" />

        <div className="absolute right-[32%] bottom-[25%] h-2 w-2 animate-pulse rounded-full bg-[#0795B5]" />

        <div className="absolute left-[45%] top-[18%] h-2 w-2 animate-ping rounded-full bg-white/70" />

        {/* Hero Content */}

        <div className="relative z-10 mt-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">

          <Reveal direction="left">

            <span className="inline-flex rounded-full border border-[#D9A52B]/40 bg-white/10 px-5 py-2 text-sm font-semibold text-[#F1C75B]">
              About Rizen Science Academy
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">

              Building Strong

              <span className="block text-[#D9A52B]">
                Foundations.
              </span>

              Shaping Bright Futures.

            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">

              At Rizen Science Academy, we believe that strong concepts,
              consistent practice and the right academic guidance create
              successful learners.

            </p>

            <Link
              to="/courses"
              className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-[#D9A52B] px-7 py-4 font-bold text-[#071B35] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
            >
              Explore Our Courses

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />

            </Link>

          </Reveal>

          {/* Hero Image */}

          <Reveal direction="right" delay={200}>

            <div className="relative">

              <div className="absolute -inset-3 rounded-3xl border border-[#D9A52B]/40" />

              <img
                src="https://vidyadooteducation.com/wp-content/uploads/2026/04/Photo-09-04-26-2-08-45-PM-1-scaled-e1776862244227.jpg"
                alt="Students at an educational institution"
                className="relative h-[300px] w-full rounded-2xl object-cover shadow-2xl transition-transform duration-700 hover:scale-[1.03] sm:h-[420px]"
              />

              <div className="absolute -bottom-6 -left-3 rounded-xl border border-white/10 bg-white p-5 shadow-xl sm:-left-8">

                <p className="text-sm font-semibold text-gray-500">
                  Our Commitment
                </p>

                <h3 className="mt-1 text-lg font-extrabold text-[#071B35]">
                  Learn. Understand. Grow.
                </h3>

              </div>

            </div>

          </Reveal>

        </div>

      </section>


      {/* ================= MISSION & VISION ================= */}

      <section className="bg-[#F4F8FB] px-5 py-20 sm:px-8 lg:px-16">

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

      <section className="overflow-hidden bg-[#071B35] px-5 py-20 text-white sm:px-8 lg:px-16">

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <Reveal direction="left">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#D9A52B]">
              How We Teach
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">

              Learning That Goes

              <span className="text-[#D9A52B]">
                {" "}Beyond Textbooks
              </span>

            </h2>

            <p className="mt-6 leading-8 text-slate-300">

              Effective education is not just about completing a syllabus.
              It is about understanding concepts, applying knowledge and
              developing the confidence to solve problems.

            </p>

            <div className="mt-8 space-y-5">

              {approaches.map((item, index) => (

                <div
                  key={index}
                  className="group flex items-start gap-4 transition-transform duration-300 hover:translate-x-2"
                >

                  <FaCheckCircle className="mt-1 shrink-0 text-lg text-[#D9A52B]" />

                  <p className="text-slate-200">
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
                className="relative h-[330px] w-full rounded-2xl object-cover shadow-2xl transition-transform duration-700 hover:scale-[1.03] sm:h-[420px]"
              />

            </div>

          </Reveal>

        </div>

      </section>


      {/* ================= ACADEMIC PROGRAMS ================= */}

      <section className="bg-[#F4F8FB] px-5 py-20 sm:px-8 lg:px-16">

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
                  className="group relative block h-[350px] overflow-hidden rounded-2xl bg-[#071B35] shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                >

                  <img
                    src={program.image}
                    alt={program.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B35] via-[#071B35]/65 to-[#071B35]/10 transition-all duration-500 group-hover:via-[#071B35]/80" />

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

      <section className="bg-[#F4F8FB] px-5 py-20 sm:px-8 lg:px-16">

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

              <div className="group rounded-2xl bg-[#071B35] p-8 text-white shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl sm:p-10">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D9A52B] text-2xl text-[#071B35] transition-transform duration-300 group-hover:rotate-6">

                  <FaGraduationCap />

                </div>

                <h3 className="text-2xl font-bold sm:text-3xl">
                  More Than Just Education
                </h3>

                <p className="mt-5 leading-8 text-slate-300">

                  Education is a journey of continuous improvement. We aim
                  to help students develop the knowledge, discipline and
                  confidence that will support them beyond the classroom.

                </p>

                <div className="mt-8 border-t border-white/20 pt-6">

                  <p className="text-lg font-semibold text-[#D9A52B]">
                    Learn. Understand. Grow.
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    Rizen Science Academy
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