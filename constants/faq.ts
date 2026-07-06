import type { FaqItem } from "@/types";
import { PROGRAMS } from "@/constants/programs";

const PROGRAM_FAQS: FaqItem[] = PROGRAMS.flatMap((program) =>
  program.faqs.map((faq) => ({
    category: program.shortName,
    question: faq.question,
    answer: faq.answer,
  }))
);

const GENERAL_FAQS: FaqItem[] = [
  {
    category: "General",
    question: "How can I contact SKC?",
    answer: "You can reach us by phone call, WhatsApp, email, or by filling out the contact form on our Contact page.",
  },
  {
    category: "General",
    question: "Do you provide online counselling sessions?",
    answer: "Yes, we provide both online and offline counselling sessions for students and parents.",
  },
  {
    category: "General",
    question: "Can I visit the office directly?",
    answer: "Yes, students and parents can visit either of our centres directly during working hours for counselling and guidance.",
  },
  {
    category: "General",
    question: "How quickly do you respond to enquiries?",
    answer: "Our team usually responds within a few hours during business working days.",
  },
  {
    category: "General",
    question: "Is the first counselling session free?",
    answer: "Yes, we offer an initial consultation session to understand the student's needs and goals at no cost.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [...GENERAL_FAQS, ...PROGRAM_FAQS];

export const FAQ_CATEGORIES = [
  "All",
  ...Array.from(new Set(FAQ_ITEMS.map((item) => item.category))),
];
