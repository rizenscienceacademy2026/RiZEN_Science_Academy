
import { Link } from "react-router-dom";
import EnquirySection from "./EnquirySection";
import ExamPreparationPage from "./ExamPreparationPage";

const subjects = [
  {
    name: "Physics",
    topics: [
      "Physical World and Measurement",
      "Kinematics",
      "Laws of Motion",
      "Work, Energy and Power",
      "Rotational Motion",
      "Gravitation",
      "Thermodynamics",
      "Electrostatics",
      "Current Electricity",
      "Optics",
      "Modern Physics",
    ],
  },
  {
    name: "Chemistry",
    topics: [
      "Some Basic Concepts of Chemistry",
      "Atomic Structure",
      "Chemical Bonding",
      "Thermodynamics",
      "Chemical Equilibrium",
      "Electrochemistry",
      "Organic Chemistry",
      "Hydrocarbons",
      "Coordination Compounds",
      "Biomolecules",
    ],
  },
  {
    name: "Botany",
    topics: [
      "The Living World",
      "Biological Classification",
      "Plant Kingdom",
      "Morphology of Flowering Plants",
      "Anatomy of Flowering Plants",
      "Cell Structure and Function",
      "Plant Physiology",
      "Plant Reproduction",
      "Genetics and Evolution",
      "Ecology",
    ],
  },
  {
    name: "Zoology",
    topics: [
      "Animal Kingdom",
      "Structural Organisation in Animals",
      "Human Physiology",
      "Breathing and Respiration",
      "Body Fluids and Circulation",
      "Excretory Products",
      "Locomotion and Movement",
      "Neural Control",
      "Human Reproduction",
      "Human Health and Disease",
    ],
  },
];

const features = [
  "NCERT-based conceptual learning",
  "Chapter-wise practice sessions",
  "NEET pattern-based MCQ practice",
  "Important diagrams and concepts",
  "Previous year question practice",
  "Regular mock examinations",
  "Performance tracking and analysis",
  "Time management techniques",
];

export default function Neet() {
  return (
    <section>
    
    <div className="mt-15">
      <ExamPreparationPage
        exam="NEET"
        subtitle="NATIONAL ELIGIBILITY CUM ENTRANCE TEST"
        description="Build a strong foundation in Physics, Chemistry and Biology with structured learning, regular practice and focused preparation for medical entrance examinations."
        overview="Our NEET preparation program focuses on building strong conceptual understanding across all four subject areas. With NCERT-oriented teaching, systematic revision, question-solving practice and regular assessments, students develop the knowledge and confidence required for medical entrance examinations."
        subjects={subjects}
        features={features}
        imageLabel="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD_1N4hy0INBrWTVjj8fgTKCPIWL6GwCE1shuMC39XWb9KB3HhGhA1NmJH&s=10"
      />

      {/* ENQUIRY SECTION */}
      <div className="bg-linear-to-r from-[#08172E] via-[#102A4C] to-[#1E3A8A] py-14 px-5 text-center text-white">

        
        <h2 className="bg-linear-to-r from-white to-sky-300 bg-clip-text text-3xl md:text-4xl font-bold text-transparent mb-4">
          Ready to Start Your NEET Preparation?
        </h2>

        <p className="text-slate-200 mb-7 max-w-2xl mx-auto">
          Get expert guidance and take the next step towards your dream
          medical career with Rizen Science Academy.
        </p>

        <EnquirySection subject="NEET" />
      </div>
    </div>
    </section>
  );
}
