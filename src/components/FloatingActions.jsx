import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { MessageCircle } from "lucide-react";
import { ACADEMY_INFO } from "../data/academyInfo";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-[100] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <a
        href={ACADEMY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110 hover:bg-[#1ebe5d] focus:outline-none focus:ring-4 focus:ring-green-200"
      >
        <FaWhatsapp size={30} />
      </a>
      <Link
        to="/enquirynow"
        aria-label="Enquire now"
        className="flex items-center gap-2 rounded-full bg-amber-400 px-5 py-3 font-bold text-slate-950 shadow-xl transition hover:-translate-y-1 hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-200"
      >
        <MessageCircle size={19} />
        <span>Enquire Now</span>
      </Link>
    </div>
  );
}
