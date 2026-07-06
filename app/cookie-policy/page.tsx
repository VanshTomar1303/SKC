import type { Metadata } from "next";
import { LegalContent } from "@/components/legal/legal-content";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `How ${SITE.brand} uses cookies on its website.`,
};

export default function CookiePolicyPage() {
  return (
    <LegalContent
      title="Cookie Policy"
      updated="6 July 2026"
      intro="This policy explains how our website uses cookies and similar technologies, and how you can manage your preferences."
      sections={[
        {
          heading: "1. What Are Cookies",
          body: (
            <p>
              Cookies are small text files placed on your device to help websites function, and
              to provide analytics and a better browsing experience.
            </p>
          ),
        },
        {
          heading: "2. Cookies We Use",
          body: (
            <ul>
              <li><strong>Essential cookies</strong> — required for core site functionality, such as remembering your theme preference.</li>
              <li><strong>Analytics cookies</strong> — help us understand how visitors use the site so we can improve it.</li>
            </ul>
          ),
        },
        {
          heading: "3. Managing Your Preferences",
          body: (
            <p>
              You can accept or decline non-essential cookies using the cookie banner shown on
              your first visit, and you can change your choice at any time by clearing your
              browser&apos;s site data for this domain.
            </p>
          ),
        },
        {
          heading: "4. Contact Us",
          body: (
            <p>
              Questions about this Cookie Policy can be sent to{" "}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
