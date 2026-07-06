"use server";

import { contactFormSchema, type ContactFormValues } from "@/lib/schemas/contact";

export interface ContactActionState {
  status: "idle" | "success" | "error";
  message?: string;
}

export async function submitContactForm(
  values: ContactFormValues
): Promise<ContactActionState> {
  const parsed = contactFormSchema.safeParse(values);

  if (!parsed.success) {
    return { status: "error", message: "Please check the form and try again." };
  }

  // TODO: wire up an email provider (e.g. Resend) with a real API key to
  // deliver this enquiry to the SKC team. For now the submission is logged
  // server-side so the flow can be verified end-to-end.
  console.log("[contact-form] New enquiry:", parsed.data);

  return {
    status: "success",
    message: "Thank you! Our team will get back to you within a few hours.",
  };
}
