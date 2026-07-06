import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name.").max(100),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number.")
    .max(15, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email address."),
  interest: z.enum([
    "jee-coaching",
    "neet-coaching",
    "competitive-exam",
    "career-counselling",
    "general-enquiry",
    "other",
  ]),
  message: z.string().min(10, "Please tell us a little more (at least 10 characters).").max(1000),
  consent: z.boolean().refine((v) => v === true, {
    message: "Please agree to be contacted before submitting.",
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const INTEREST_OPTIONS: { value: ContactFormValues["interest"]; label: string }[] = [
  { value: "jee-coaching", label: "JEE Coaching" },
  { value: "neet-coaching", label: "NEET Coaching" },
  { value: "competitive-exam", label: "Competitive Exam" },
  { value: "career-counselling", label: "Career Counselling" },
  { value: "general-enquiry", label: "General Enquiry" },
  { value: "other", label: "Other" },
];
