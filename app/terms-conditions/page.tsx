import type { Metadata } from "next";
import { LegalContent } from "@/components/legal/legal-content";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms and conditions governing use of ${SITE.brand}'s website and services.`,
};

export default function TermsPage() {
  return (
    <LegalContent
      title="Terms & Conditions"
      updated="6 July 2026"
      intro={`These terms govern your use of the ${SITE.brand} website and enrolment in any coaching program or counselling service offered by ${SITE.legalName}. By using our website or enrolling in a program, you agree to these terms.`}
      sections={[
        {
          heading: "1. Our Services",
          body: (
            <p>
              SKC provides JEE, NEET, and competitive exam coaching, along with career
              counselling, psychometric testing, and admission guidance. Program structure,
              batch timings, and faculty are subject to change to maintain teaching quality.
            </p>
          ),
        },
        {
          heading: "2. Enrolment & Fees",
          body: (
            <p>
              Enrolment is confirmed only after the applicable fee is paid in full or as per an
              agreed instalment plan. Fee structures are communicated directly by our counselling
              team and are subject to the specific program and batch chosen.
            </p>
          ),
        },
        {
          heading: "3. Refunds & Cancellations",
          body: (
            <p>
              Refund requests are evaluated on a case-by-case basis and must be raised in
              writing to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> within the window
              communicated at the time of enrolment.
            </p>
          ),
        },
        {
          heading: "4. Student Conduct",
          body: (
            <p>
              Students are expected to attend classes and tests punctually and to engage
              respectfully with faculty and peers. SKC reserves the right to suspend access to
              classes in cases of serious misconduct.
            </p>
          ),
        },
        {
          heading: "5. Intellectual Property",
          body: (
            <p>
              All study material, test papers, and content provided by SKC remain the
              intellectual property of {SITE.legalName} and may not be reproduced or
              redistributed without written permission.
            </p>
          ),
        },
        {
          heading: "6. Limitation of Liability",
          body: (
            <p>
              While SKC provides structured, result-oriented coaching, we do not guarantee
              specific exam ranks or admission outcomes, which depend on multiple factors
              outside our control.
            </p>
          ),
        },
        {
          heading: "7. Governing Law",
          body: <p>These terms are governed by the laws of India.</p>,
        },
      ]}
    />
  );
}
