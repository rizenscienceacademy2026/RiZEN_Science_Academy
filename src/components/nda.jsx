
import EnquirySection from "./EnquirySection";
import ExamPreparationPage from "./ExamPreparationPage";

const subjects = [
  {
    name: "Mathematics",
    topics: [
      "Algebra",
      "Matrices and Determinants",
      "Trigonometry",
      "Analytical Geometry",
      "Differential Calculus",
      "Integral Calculus",
      "Differential Equations",
      "Vector Algebra",
      "Statistics",
      "Probability",
    ],
  },
  {
    name: "English",
    topics: [
      "Grammar and Usage",
      "Vocabulary Development",
      "Comprehension",
      "Sentence Improvement",
      "Spotting Errors",
      "Synonyms and Antonyms",
      "Ordering of Words",
      "Idioms and Phrases",
    ],
  },
  {
    name: "General Science",
    topics: [
      "Basic Physics",
      "Fundamentals of Chemistry",
      "Biology and Human Body",
      "Scientific Discoveries",
      "Everyday Science",
      "Environment and Ecology",
    ],
  },
  {
    name: "General Knowledge",
    topics: [
      "Indian History",
      "Indian Constitution",
      "Indian Geography",
      "World Geography",
      "Indian Economy",
      "Current Affairs",
      "Defence Awareness",
      "National and International Events",
    ],
  },
];

const features = [
  "Complete NDA Mathematics preparation",
  "English language development",
  "General Ability Test preparation",
  "Current affairs and defence awareness",
  "Previous year NDA question practice",
  "Regular written mock examinations",
  "Speed and accuracy improvement",
  "SSB interview awareness and guidance",
];

export default function Nda() {
  return (
    <div>
        {/* Background Behind Existing Navbar */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[#041226]"
            />
    <div className=" mt-15">
      <ExamPreparationPage
        exam="NDA"
        subtitle="NATIONAL DEFENCE ACADEMY ENTRANCE EXAMINATION"
        description="Prepare for a career in the Indian Armed Forces with focused training in Mathematics, English and General Ability, along with a strong foundation for the NDA written examination."
        overview="Our NDA preparation program is designed to strengthen mathematical ability, English communication and general awareness. Students receive structured guidance across the Mathematics and General Ability Test syllabus, with regular practice and examination-oriented assessments."
        subjects={subjects}
        features={features}
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaXhg0JwJvqlmZbe5jZaCEJN1XjZn-0k33ZVk_Oovmmw&s=10"
      />

      {/* ENQUIRY SECTION */}
      <div className="bg-[#F1F5FA] py-14 px-5 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#17233F] mb-4">
          Ready to Start Your NDA Preparation?
        </h2>

        <p className="text-gray-600 mb-7 max-w-2xl mx-auto">
          Get expert guidance and take the next step towards your dream
          career in the Indian Armed Forces with Rizen Science Academy.
        </p>

        <EnquirySection subject="NDA" />
      </div>
    </div>
    </div>
  );
}
