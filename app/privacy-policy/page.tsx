import type { Metadata } from "next";
import { LegalContent } from "@/components/legal/legal-content";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.legalName} collects, uses, and protects your personal information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalContent
      title="Privacy Policy"
      updated="6 July 2026"
      intro={`${SITE.legalName} ("SKC", "we", "us") respects your privacy and understands the importance of protecting personally identifiable information such as name, address, and contact details shared with us. This policy explains what we collect, why, and how it is used.`}
      sections={[
        {
          heading: "1. Information We Collect",
          body: (
            <ul>
              <li>Contact details you provide via our forms, calls, or WhatsApp — name, phone number, email address, and city.</li>
              <li>Academic details relevant to counselling — current class, target exam, and areas of interest.</li>
              <li>Usage data such as pages visited and general device/browser information, collected automatically for analytics.</li>
            </ul>
          ),
        },
        {
          heading: "2. How We Use Your Information",
          body: (
            <ul>
              <li>To respond to enquiries and schedule counselling sessions or coaching batches.</li>
              <li>To send updates about programs, batches, and offers via WhatsApp, email, SMS, or RCS — only where you have consented.</li>
              <li>To improve our website, programs, and student support based on aggregated, non-identifying usage patterns.</li>
            </ul>
          ),
        },
        {
          heading: "3. Sharing of Information",
          body: (
            <p>
              We do not sell your personal information. We may share limited information with
              trusted service providers (such as email or communication platforms) strictly to
              deliver the services you have requested, under confidentiality obligations.
            </p>
          ),
        },
        {
          heading: "4. Data Retention",
          body: (
            <p>
              We retain enquiry and student data only as long as necessary to provide our
              services or as required by applicable law, after which it is securely deleted or
              anonymised.
            </p>
          ),
        },
        {
          heading: "5. Your Rights",
          body: (
            <p>
              You may request access to, correction of, or deletion of your personal
              information at any time by writing to{" "}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
          ),
        },
        {
          heading: "6. Contact Us",
          body: (
            <p>
              For any questions about this Privacy Policy, contact us at{" "}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phone}.
            </p>
          ),
        },
      ]}
    />
  );
}
