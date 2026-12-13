
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import ScrollToTop from "./components/ScrollToTop";

import Hero from "./components/Heropage";
import Cards from "./components/Cards";
import TopAchievers from "./components/TopAchievers";
import About from "./components/About";
import ContactUs from "./components/ContactUs";
import EnquiryNow from "./components/EnquiryNow";

import JeePage from "./components/iit-jee";
import JeeAdvanced from "./components/jee-advanced";
import MhtCet from "./components/mhtcet";
import Nda from "./components/nda";
import Neet from "./components/neet";
import JeeMain from "./components/jee-main";
import Courses from "./components/Courses";

function Home() {
  return (
    <>
      <Hero />
      <Cards />
      <TopAchievers />
    </>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/enquirynow" element={<EnquiryNow />} />

        <Route path="/iit-jee" element={<JeePage />} />
        <Route path="/jee-main" element={<JeeMain />} />
        <Route path="/jee-advanced" element={<JeeAdvanced />} />
        <Route path="/neet" element={<Neet />} />
        <Route path="/nda" element={<Nda />} />
        <Route path="/mht-cet" element={<MhtCet />} />
        <Route path="/courses" element={<Courses />} />
      </Routes>

      <Footer />
      <FloatingActions />
    </>
  );
}
