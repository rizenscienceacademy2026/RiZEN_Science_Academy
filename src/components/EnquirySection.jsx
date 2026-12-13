
import { Link } from "react-router-dom";

export default function EnquirySection({ subject = "JEE Main" }) {
  return (
    <div className="flex justify-end px-6 py-6">
      <Link
        to={`/enquirynow?course=${encodeURIComponent(subject)}`}
        className="inline-flex items-center justify-center gap-2
        bg-[#073B70] hover:bg-[#F58220]
        text-white font-bold px-7 py-3 rounded-lg
        shadow-lg transition-all duration-300"
      >
        Enquire Now <span>→</span>
      </Link>
    </div>
  );
}
