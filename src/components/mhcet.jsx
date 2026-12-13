import { Link } from "react-router-dom";
import EnquirySection from "./EnquirySection";
import ExamPreparationPage from "./ExamPreparationPage";

const subjects = [
  {
    name: "Physics",
    topics: [
      "Rotational Dynamics",
      "Mechanical Properties of Fluids",
      "Kinetic Theory of Gases",
      "Thermodynamics",
      "Oscillations",
      "Wave Optics",
      "Electrostatics",
      "Current Electricity",
      "Magnetic Fields",
      "Electromagnetic Induction",
      "Semiconductors",
    ],
  },
  {
    name: "Chemistry",
    topics: [
      "Solid State",
      "Solutions",
      "Chemical Thermodynamics",
      "Electrochemistry",
      "Chemical Kinetics",
      "Elements of Groups 16, 17 and 18",
      "Transition and Inner Transition Elements",
      "Coordination Compounds",
      "Organic Compounds",
      "Biomolecules",
      "Polymers",
    ],
  },
  {
    name: "Mathematics",
    topics: [
      "Trigonometric Functions",
      "Straight Lines",
      "Circles",
      "Vectors",
      "Three Dimensional Geometry",
      "Line and Plane",
      "Differentiation",
      "Applications of Derivatives",
      "Indefinite Integration",
      "Definite Integration",
      "Probability Distributions",
    ],
  },
  {
    name: "Biology",
    topics: [
      "Biomolecules",
      "Respiration and Energy Transfer",
      "Human Nutrition",
      "Excretion and Osmoregulation",
      "Control and Coordination",
      "Reproduction in Plants",
      "Human Reproduction",
      "Genetics and Evolution",
      "Biotechnology",
      "Organisms and Populations",
      "Ecosystem and Biodiversity",
    ],
  },
];

const features = [
  "Maharashtra State Board syllabus coverage",
  "Concept-focused classroom learning",
  "Chapter-wise MCQ practice",
  "Previous year MHT-CET questions",
  "Speed and accuracy development",
  "Computer-based test preparation",
  "Regular mock examinations",
  "Detailed performance analysis",
];


export default function MhtCet() {
  return (
    <div>
        {/* Background Behind Existing Navbar */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[#041226]"
            />
    
      <div className="mt-15">
      <ExamPreparationPage
        exam="MHT-CET"
        subtitle="MAHARASHTRA COMMON ENTRANCE TEST"
        description="Prepare for Maharashtra's leading engineering and pharmacy entrance examination with structured subject-wise learning, extensive MCQ practice and examination-focused preparation."
        overview="Our MHT-CET preparation program focuses on the Maharashtra State Board syllabus and the examination pattern. Students strengthen their understanding of Physics, Chemistry, Mathematics or Biology through systematic teaching, targeted practice, regular assessments and mock examinations."
        subjects={subjects}
        features={features}
        src="https://images.careerindia.com/img/2022/04/mht-1611563405-1650630681.jpg"
      />

      {/* ENQUIRY SECTION AT THE END */}
      <div className="bg-[#F1F5FA] py-14 px-5 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#17233F] mb-4">
          Ready to Start Your MHT-CET Preparation?
        </h2>

        <p className="text-gray-600 mb-7 max-w-2xl mx-auto">
          Get expert guidance and take the next step towards your academic
          goals with Rizen Science Academy.
        </p>

        <EnquirySection subject="MHT-CET" />
      </div>
      </div>
    </div>
  );
}
