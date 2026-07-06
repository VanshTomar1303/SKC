export interface GalleryItem {
  id: string;
  category: "Classroom" | "Counselling" | "Achievements" | "Exam Prep";
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "classroom-1",
    category: "Classroom",
    image: "/images/hero/hero-classroom.jpg",
    alt: "Students attending a lecture at SKC",
  },
  {
    id: "classroom-2",
    category: "Classroom",
    image: "/images/programs/jee-coaching-small.jpg",
    alt: "JEE aspirants in a classroom session",
  },
  {
    id: "counselling-1",
    category: "Counselling",
    image: "/images/programs/career-counselling.jpg",
    alt: "A mentor reviewing results with a student",
  },
  {
    id: "exam-prep-1",
    category: "Exam Prep",
    image: "/images/programs/competitive-exam.jpg",
    alt: "Students preparing for competitive exams",
  },
  {
    id: "achievements-1",
    category: "Achievements",
    image: "/images/programs/neet-coaching.jpg",
    alt: "NEET aspirants working through practice questions",
  },
];

export const GALLERY_CATEGORIES = ["All", "Classroom", "Counselling", "Exam Prep", "Achievements"] as const;
