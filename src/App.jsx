import { Routes, Route } from "react-router-dom";

import Cards from "./components/Cards";
import Hero from "./components/Heropage";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Footer from "./components/Footer";
import ContactUs from "./components/ContactUs";
import EnquiryNow from "./components/EnquiryNow";
import FloatingActions from "./components/FloatingActions";
import JeePage from "./components/iit-jee";
import JeeMain from "./components/jee-main";
import JeeAdvanced from "./components/jee-advanced";
import Neet from "./components/neet";
import Nda from "./components/nda";
import EnquirySection from "./components/EnquirySection";
import MhtCet from "./components/mhcet";
import TopAchievers from "./components/TopAchievers";
import ScrollToTop from "./components/ScrollToTop";

function Home() {
  return (
    <>
      <Hero />
      <Cards />
      <TopAchievers/>
    </>
  );
}

function Courses(){
  return(
    <>
      <Neet/>
      <JeeMain/>
      <JeePage/>
      <JeeAdvanced/>
      <MhtCet/>
      <Nda/>
    </>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/courses" element={<Courses/>}/>
        <Route path="/enquirynow" element={<EnquiryNow />} />
        <Route path="/iit-jee" element={<JeePage/>}/>
        <Route path="/jee-main" element={<JeeMain/>}/>
        <Route path="/jee-advanced" element={<JeeAdvanced/>} />
        <Route path="/neet" element={<Neet/>} />
        <Route path="/nda" element={<Nda/>} />
        <Route path="/mht-cet" element={<MhtCet/>} />
        {/* <Route path="/enquiry" element={<EnquirySection/>} /> */}
      </Routes>
      <Footer />
      <FloatingActions />
    </>
  );
}
