const MAP_QUERY = encodeURIComponent(
  "Mangalwari Complex, Sadar, Nagpur, Maharashtra 440001"
);

export const ACADEMY_INFO = {
  name: "RiZEN Science Academy",
  shortDescription:
    "Empowering students with strong scientific foundations and academic excellence.",
  logoPath: "/Logo.png",
  phoneDisplay: "+91 8087811865",
  phoneHref: "tel:+918087811865",
  whatsappNumber: "918087811865",
  whatsappHref:
    "https://wa.me/918087811865?text=Hello%20RiZEN%20Science%20Academy%2C%20I%20would%20like%20to%20enquire%20about%20admissions.",
  email: "officialmail@gmail.com",
  emailHref: "mailto:officialmail@gmail.com",
  address: {
    display:
      "block no.70 ground floor NMC complex mangalwari bazar sadar nagpur 440001",
  },
  mapEmbedUrl: `https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
  mapDirectionsUrl: `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`,
  timings: [
    { days: "Monday – Saturday", hours: "8:00 AM – 8:00 PM" },
    { days: "Sunday", hours: "10:00 AM – 2:00 PM (Counseling)" },
  ],
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
};

export const ENQUIRY_COURSES = ["JEE", "NEET", "MHT-CET", "NDA"];
