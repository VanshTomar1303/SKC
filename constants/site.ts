import type { NavLink, Office, Stat } from "@/types";

export const SITE = {
  name: "SKC",
  legalName: "Soumyakalpana Consultancy Pvt. Ltd.",
  brand: "SKC Education",
  tagline: "Your Future Starts Here.",
  subtitle:
    "Guiding Indian students to success in JEE, NEET, competitive exams and confident career choices — since 2011.",
  description:
    "SKC Education (Soumyakalpana Consultancy Pvt. Ltd.) is India's result-driven coaching and career-counselling institute for JEE, NEET, competitive exams, and admission guidance.",
  url: "https://www.skceducations.com",
  phone: "+91 91246 74415",
  phoneHref: "tel:+919124674415",
  whatsappHref: "https://wa.me/919124674415",
  email: "soumyakalpanaconsultancy@gmail.com",
  founded: 2011,
  social: {
    instagram: "https://www.instagram.com",
    facebook: "https://www.facebook.com",
  },
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Locations", href: "/locations" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_PROGRAM_LINKS: NavLink[] = [
  { label: "JEE Coaching", href: "/programs/jee-coaching" },
  { label: "NEET Coaching", href: "/programs/neet-coaching" },
  { label: "Competitive Exams", href: "/programs/competitive-exam" },
  { label: "Career Counselling", href: "/programs/career-counselling" },
];

export const OFFICES: Office[] = [
  {
    slug: "new-delhi",
    city: "New Delhi",
    state: "Delhi",
    label: "SKC Delhi Centre",
    address: "BE-183, Block B, Front Side, Ground Floor, Hari Nagar, New Delhi - 110064",
    mapQuery: "BE-183 Block B Hari Nagar New Delhi 110064",
    timings: "Mon – Sat, 10:00 AM – 7:00 PM",
  },
  {
    slug: "cuttack",
    city: "Cuttack",
    state: "Odisha",
    label: "SKC Cuttack Centre",
    address: "Plot No. 1178/7D, Sector-9, CDA, Cuttack, Odisha - 753014",
    mapQuery: "Plot 1178/7D Sector 9 CDA Cuttack Odisha 753014",
    timings: "Mon – Sat, 10:00 AM – 7:00 PM",
  },
];

export const HOME_STATS: Stat[] = [
  { value: 1000, suffix: "+", label: "Students Trained" },
  { value: 500, suffix: "+", label: "Selections in JEE & NEET" },
  { value: 95, suffix: "%", label: "Exam Success Rate" },
  { value: 13, suffix: "+", label: "Years of Mentorship" },
];
