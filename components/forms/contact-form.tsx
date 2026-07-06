"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";

import { contactFormSchema, type ContactFormValues, INTEREST_OPTIONS } from "@/lib/schemas/contact";
import { submitContactForm } from "@/app/actions/contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { SITE } from "@/constants/site";

export function ContactForm() {
  const [result, setResult] = useState<{ status: "success" | "error"; message: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      interest: "general-enquiry",
      message: "",
      consent: false,
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setResult(null);
    const res = await submitContactForm(values);
    if (res.status === "success") {
      setResult({ status: "success", message: res.message ?? "Thank you!" });
      reset();
    } else {
      setResult({ status: "error", message: res.message ?? "Something went wrong." });
    }
  }

  return (
    <div className="glass rounded-3xl p-7 sm:p-9">
      <AnimatePresence mode="wait">
        {result?.status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-4 py-10 text-center"
          >
            <CheckCircle2 className="size-14 text-primary" strokeWidth={1.5} />
            <h3 className="font-heading text-xl font-semibold">Message Sent</h3>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {result.message}
            </p>
            <Button variant="outline" onClick={() => setResult(null)}>
              Send Another Message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
            noValidate
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Full Name</label>
                <Input placeholder="Your name" {...register("fullName")} />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-destructive">{errors.fullName.message}</p>
                )}
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Phone Number</label>
                <Input placeholder="+91 90000 00000" {...register("phone")} />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-destructive">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">Email Address</label>
              <Input type="email" placeholder="you@example.com" {...register("email")} />
              {errors.email && (
                <p className="mt-1.5 text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">Interested In</label>
              <Select {...register("interest")}>
                {INTEREST_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">Your Message</label>
              <Textarea placeholder="Tell us a little about what you need help with..." {...register("message")} />
              {errors.message && (
                <p className="mt-1.5 text-xs text-destructive">{errors.message.message}</p>
              )}
            </div>

            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
              <input type="checkbox" className="mt-0.5 size-4 accent-primary" {...register("consent")} />
              I agree to receive messages from {SITE.brand} via WhatsApp, Email, and other
              communication channels.
            </label>
            {errors.consent && (
              <p className="-mt-3 text-xs text-destructive">{errors.consent.message}</p>
            )}

            {result?.status === "error" && (
              <p className="text-sm text-destructive">{result.message}</p>
            )}

            <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2">
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              Send Message
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
