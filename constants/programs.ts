import type { Program } from "@/types";

export const PROGRAMS: Program[] = [
  {
    slug: "jee-coaching",
    category: "Engineering",
    name: "JEE Main & Advanced Coaching",
    shortName: "JEE Coaching",
    tagline: "Crack IIT-JEE with Expert Guidance",
    heroTitle: "Crack",
    heroHighlight: "IIT-JEE",
    heroDescription:
      "Build strong concepts in Physics, Chemistry, and Mathematics with structured learning, daily practice, and expert mentorship. Start your journey towards the IITs with SKC.",
    heroImage: "/images/hero/hero-classroom.jpg",
    summary:
      "Comprehensive preparation for JEE Main & Advanced with expert mentorship, daily practice sheets, and weekly mock tests.",
    whatIs:
      "JEE (Joint Entrance Examination) is India's national-level engineering entrance exam for admission into the IITs, NITs, and IIITs. It tests Physics, Chemistry, and Mathematics based on the Class 11 and Class 12 syllabus, and ranks among the most competitive exams in the world.",
    highlights: [
      { title: "Expert Faculty", description: "Learn from mentors who specialise in JEE-level Physics, Chemistry and Mathematics." },
      { title: "Daily Practice Sheets", description: "Structured problem sets that build speed and conceptual depth every single day." },
      { title: "Weekly Mock Tests", description: "Exam-pattern mock tests with rank-wise performance analysis." },
      { title: "Doubt Clearing Sessions", description: "One-on-one doubt resolution so no concept is left half-understood." },
      { title: "IIT Strategy Guidance", description: "Personalised roadmap and time-management strategy for top ranks." },
    ],
    batches: [
      { tag: "Foundation", title: "Foundation Course", description: "Strong basics in Physics, Chemistry and Mathematics for Class 11 students." },
      { tag: "Popular", title: "JEE Main Course", description: "Complete syllabus coverage with regular mock tests." },
      { tag: "Advanced", title: "JEE Advanced", description: "High-level, IIT-focused preparation for top rankers." },
      { tag: "Crash", title: "Crash Course", description: "Fast-track revision program for quick preparation and a final rank boost." },
    ],
    subjects: [
      { name: "Physics", description: "Mechanics, Electricity, Magnetism, Optics and Modern Physics with true conceptual clarity.", topics: ["Mechanics", "Electricity & Magnetism", "Optics", "Modern Physics"] },
      { name: "Chemistry", description: "Physical, Organic and Inorganic Chemistry with structured problem-solving techniques.", topics: ["Physical Chemistry", "Organic Chemistry", "Inorganic Chemistry"] },
      { name: "Mathematics", description: "Algebra, Calculus, Trigonometry and Coordinate Geometry built for JEE success.", topics: ["Algebra", "Calculus", "Trigonometry", "Coordinate Geometry"] },
    ],
    roadmap: [
      { step: "01", title: "Foundation Building", description: "Strong basics of Physics, Chemistry and Mathematics from the Class 11 syllabus." },
      { step: "02", title: "Concept Strengthening", description: "Deep understanding of concepts with JEE-level problem solving practice." },
      { step: "03", title: "Mock Test Practice", description: "Regular tests, full-syllabus exams and detailed performance analysis." },
      { step: "04", title: "Final Revision", description: "Revision strategy, shortcuts and exam-focused preparation for success." },
    ],
    stats: [
      { value: 500, suffix: "+", label: "Selections" },
      { value: 1000, suffix: "+", label: "Students Trained" },
      { value: 95, suffix: "%", label: "Success Rate" },
      { value: 50, suffix: "+", label: "Top Ranks" },
    ],
    faqs: [
      { question: "When should I start JEE preparation?", answer: "Most successful aspirants begin in Class 11 to build a strong two-year foundation, though we also run crash courses for last-mile revision before the exam." },
      { question: "Do you offer both JEE Main and JEE Advanced coaching?", answer: "Yes. Our JEE Main course covers the complete syllabus for NITs, IIITs and government colleges, while our JEE Advanced batch is a high-level program built for IIT aspirants." },
      { question: "How many mock tests are conducted?", answer: "We run weekly chapter-wise tests along with full-syllabus mock exams on the real JEE pattern, each followed by a detailed performance report." },
      { question: "Is doubt-clearing support available outside class hours?", answer: "Yes, our faculty holds dedicated doubt-clearing sessions and is available for one-on-one mentorship throughout your preparation." },
    ],
  },
  {
    slug: "neet-coaching",
    category: "Medical",
    name: "NEET Coaching Program",
    shortName: "NEET Coaching",
    tagline: "Start Your Journey Towards Medical Success",
    heroTitle: "Crack",
    heroHighlight: "NEET",
    heroDescription:
      "Prepare for NEET with expert faculty, structured study plans, regular mock tests, and personalised mentorship designed to help you achieve a top medical rank.",
    heroImage: "/images/programs/neet-coaching.jpg",
    summary:
      "Structured NEET preparation covering Biology, Physics and Chemistry, built for medical aspirants who want a top rank.",
    whatIs:
      "NEET (National Eligibility cum Entrance Test) is India's national-level medical entrance examination for admission into MBBS, BDS, AYUSH and other medical courses. It is one of the most competitive exams in the country and demands strong preparation in Physics, Chemistry and Biology.",
    highlights: [
      { title: "Complete PCB Coverage", description: "Detailed preparation across Physics, Chemistry and Biology." },
      { title: "Mock Tests & Analysis", description: "Regular tests with performance tracking and a clear improvement strategy." },
      { title: "Expert Faculty Support", description: "Learn from experienced mentors focused purely on NEET success." },
      { title: "NCERT-First Approach", description: "A foundation built on NCERT, layered with exam-level practice." },
    ],
    batches: [
      { tag: "Class 11", title: "Foundation Batch", description: "Build strong basics in Physics, Chemistry and Biology from the Class 11 level." },
      { tag: "NEET UG", title: "NEET Main Batch", description: "Complete syllabus preparation with mock tests and concept-based learning." },
      { tag: "Fast Track", title: "Crash Course", description: "Intensive revision and practice sessions for last-minute NEET preparation." },
      { tag: "Repeaters", title: "Rank Improvement Batch", description: "A dedicated one-year NEET program focused purely on rank improvement." },
    ],
    subjects: [
      { name: "Physics", description: "Concepts, numericals and problem-solving techniques built for NEET.", topics: ["Mechanics", "Optics", "Electrostatics"] },
      { name: "Chemistry", description: "A strong focus on Physical, Organic and Inorganic Chemistry.", topics: ["Physical", "Organic", "Inorganic"] },
      { name: "Biology", description: "Complete coverage of Botany and Zoology with diagrams and NCERT-based learning.", topics: ["Botany", "Zoology", "Genetics"] },
    ],
    roadmap: [
      { step: "01", title: "Concept Building", description: "A strong foundation in Physics, Chemistry & Biology built on NCERT." },
      { step: "02", title: "Daily Practice", description: "Topic-wise questions to improve speed and accuracy." },
      { step: "03", title: "Mock Tests", description: "Regular exams with detailed performance analysis." },
      { step: "04", title: "Revision Strategy", description: "Repeated revision cycles designed for long-term memory retention." },
    ],
    stats: [
      { value: 500, suffix: "+", label: "Students Successfully Guided" },
      { value: 120, suffix: "+", label: "Students in Medical Colleges" },
      { value: 95, suffix: "%", label: "Success Rate in NEET" },
      { value: 50, suffix: "+", label: "Top Rank Holders" },
    ],
    faqs: [
      { question: "Who can join NEET coaching?", answer: "Students from Class 11, Class 12, and dropper batches who want to prepare for medical entrance exams can join our NEET coaching program." },
      { question: "Is NCERT enough for NEET preparation?", answer: "NCERT is the foundation, but practice questions, mock tests, and structured coaching guidance are equally important for scoring high in NEET." },
      { question: "How many mock tests are conducted?", answer: "Weekly tests, chapter-wise tests, and full-syllabus mock tests are conducted regularly to track and improve your performance." },
      { question: "Do you provide doubt-clearing sessions?", answer: "Yes, we provide regular doubt-clearing classes and one-on-one mentorship support for every student." },
    ],
  },
  {
    slug: "competitive-exam",
    category: "Competitive",
    name: "Competitive Exam Preparation",
    shortName: "Competitive Exams",
    tagline: "Crack Your Exam With Expert Guidance",
    heroTitle: "Crack Your Exam",
    heroHighlight: "With Confidence",
    heroDescription:
      "Prepare for JEE, NEET, WBJEE and other competitive exams with structured learning, expert faculty, test series, and result-driven coaching.",
    heroImage: "/images/programs/competitive-exam.jpg",
    summary:
      "Coaching and preparation guidance for JEE, NEET, WBJEE and other competitive and entrance examinations.",
    whatIs:
      "A competitive exam is an entrance test conducted to select students for admission into top engineering, medical, and professional courses based on merit and ranking. These exams evaluate conceptual understanding, problem-solving skill, and speed — typically 75–90 MCQ-based questions across a 3-hour paper, with negative marking, covering Physics, Chemistry, and Mathematics or Biology.",
    highlights: [
      { title: "Structured Courses", description: "Complete syllabus coverage with expert planning for every target exam." },
      { title: "Mock Tests", description: "Regular tests with detailed performance analysis after every attempt." },
      { title: "Expert Faculty", description: "Experienced teachers for Physics, Chemistry, and Maths or Biology." },
    ],
    batches: [
      { tag: "Popular", title: "JEE Main Preparation", description: "Complete syllabus coverage with practice, mock tests, and previous year questions." },
      { tag: "Top Choice", title: "NEET Preparation", description: "A strong foundation in Physics, Chemistry and Biology with NCERT-focused learning." },
      { tag: "Crash", title: "Crash Course", description: "A fast-track revision program for last-minute preparation and quick revision." },
      { tag: "Special Batch", title: "Dropper Batch", description: "A one-year intensive program focused on rank improvement and concept clarity." },
      { tag: "Foundation", title: "Foundation Course", description: "For Class 9–10 students building strong basics for future competitive exams." },
      { tag: "Advanced", title: "Advanced Batch", description: "High-level problem solving and IIT/AIIMS-level preparation strategy." },
    ],
    subjects: [
      { name: "Physics", description: "Concept building with numerical problem solving and real-world application.", topics: ["Mechanics", "Electricity & Magnetism", "Optics", "Modern Physics"] },
      { name: "Chemistry", description: "A strong foundation in Physical, Organic and Inorganic Chemistry.", topics: ["Physical Chemistry", "Organic Chemistry", "Inorganic Chemistry"] },
      { name: "Mathematics / Biology", description: "Based on your exam choice — JEE Mathematics or NEET Biology.", topics: ["Algebra / Genetics", "Calculus / Human Physiology", "Coordinate Geometry / Ecology"] },
    ],
    roadmap: [
      { step: "01", title: "Profile & Exam Mapping", description: "Understanding your target exam, timeline, and current preparation level." },
      { step: "02", title: "Structured Learning", description: "Subject-wise concept building aligned to your exam's syllabus." },
      { step: "03", title: "Test Series", description: "Weekly and full-syllabus mock exams with performance analysis." },
      { step: "04", title: "Final Sprint", description: "Focused revision, previous-year papers, and exam-day strategy." },
    ],
    stats: [
      { value: 500, suffix: "+", label: "Selections" },
      { value: 1000, suffix: "+", label: "Students Trained" },
      { value: 95, suffix: "%", label: "Success Rate" },
      { value: 50, suffix: "+", label: "Top Ranks" },
    ],
    faqs: [
      { question: "Do you provide doubt-clearing classes?", answer: "Yes, regular doubt-clearing sessions are provided for all students across every batch." },
      { question: "Is online coaching available?", answer: "Yes, we offer both online and offline coaching options depending on what works best for you." },
      { question: "Do you provide test series?", answer: "Yes, weekly mock tests and full-syllabus test series are available for every program." },
      { question: "What is the admission process?", answer: "Start with a counselling call, choose your course, complete registration, and begin classes — our team guides you through each step." },
    ],
  },
  {
    slug: "career-counselling",
    category: "Guidance",
    name: "Career Counselling & Educational Services",
    shortName: "Career Counselling",
    tagline: "Smart Career Guidance For Your Future",
    heroTitle: "Don't Choose a Career",
    heroHighlight: "Without Guidance",
    heroDescription:
      "We help students choose the right career path through expert counselling, psychometric testing, admission guidance, and personalised career planning.",
    heroImage: "/images/programs/career-counselling.jpg",
    summary:
      "Personalised counselling sessions, psychometric testing, and admission guidance to help students choose the right course and college with confidence.",
    whatIs:
      "Career counselling is the process of understanding a student's abilities, interests and personality through proper assessment, then matching that profile to the right course and career — rather than picking a course by guesswork. At SKC, we combine expert counselling with a data-driven, psychometric approach.",
    highlights: [
      { title: "Personalised Career Counselling", description: "One-on-one sessions built around each student's goals and personality." },
      { title: "Admission Guidance Support", description: "End-to-end support for course and college applications." },
      { title: "Psychometric Career Test", description: "A scientific assessment of aptitude, interest and personality." },
      { title: "College & Course Selection", description: "Shortlisting the right options based on goals, budget and scope." },
      { title: "Expert Mentorship", description: "Ongoing guidance from counsellors who know the Indian education landscape." },
    ],
    batches: [
      { tag: "Service", title: "Career Counselling", description: "Personalised guidance to help students choose the right career path." },
      { tag: "Service", title: "Admission Guidance", description: "Support in selecting and applying to the best colleges." },
      { tag: "Service", title: "Course Selection", description: "Helping students choose the right course based on interest and ability." },
      { tag: "Service", title: "College Selection", description: "Guidance for choosing the best college in India based on your career goals." },
    ],
    subjects: [
      { name: "Engineering", description: "Guidance for JEE, B.Tech, IIT, NIT and engineering career pathways.", topics: ["JEE / B.Tech routes", "IIT / NIT selection", "Branch counselling"] },
      { name: "Medical", description: "Complete guidance for NEET preparation and medical admission planning.", topics: ["NEET pathway", "MBBS / BDS / AYUSH", "College shortlisting"] },
      { name: "Management", description: "Guidance across BBA, MBA, and other business career opportunities.", topics: ["BBA / MBA routes", "Entrance exams", "College selection"] },
    ],
    roadmap: [
      { step: "01", title: "Profile Analysis", description: "Understanding academic background, interests, and goals." },
      { step: "02", title: "Psychometric Test", description: "Scientifically analysing personality and career suitability." },
      { step: "03", title: "Career Mapping", description: "Matching the student's profile with the best career options." },
      { step: "04", title: "Course Recommendation", description: "Suggesting the right course based on interest and future scope." },
      { step: "05", title: "College Selection", description: "Shortlisting the best colleges based on goals and budget." },
      { step: "06", title: "Admission Support", description: "Complete guidance until the final admission is confirmed." },
    ],
    stats: [
      { value: 1000, suffix: "+", label: "Students Counselled" },
      { value: 50, suffix: "+", label: "Colleges & Courses Mapped" },
      { value: 95, suffix: "%", label: "Would Recommend Us" },
      { value: 13, suffix: "+", label: "Years of Guidance" },
    ],
    faqs: [
      { question: "What is career counselling?", answer: "Career counselling helps students understand their interests, strengths, and future opportunities in order to choose the right career path." },
      { question: "Do you help with college admissions?", answer: "Yes, we provide complete admission guidance including college selection, application support, and counselling assistance." },
      { question: "What is a psychometric test?", answer: "A psychometric test evaluates personality, interests, aptitude, and skills to identify the career options best suited to a student." },
      { question: "Who can take career guidance?", answer: "Students after Class 10, Class 12, graduates, and even working professionals can take a career guidance session with us." },
      { question: "Can parents join the counselling session?", answer: "Yes, parents are encouraged to participate so they can better understand the student's strengths and career opportunities." },
    ],
  },
];

export function getProgramBySlug(slug: string): Program | undefined {
  return PROGRAMS.find((program) => program.slug === slug);
}
