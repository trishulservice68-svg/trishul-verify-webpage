import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing the use of the Trishul Verify website and enquiries relating to background verification and employee screening services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="The terms governing your use of the Trishul Verify website and enquiries submitted through it."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="wrap">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-5 py-4 text-[13.5px] leading-relaxed text-amber-950/80">
              <strong className="font-semibold">Review draft:</strong> These
              terms are prepared for legal review. Entity details, liability
              provisions and dispute-resolution clauses marked in square
              brackets are to be confirmed before publication.
            </div>

            <div className="prose-corporate">
              <p>
                <strong>Last updated:</strong> 19 December 2026
              </p>

              <h2>1. Acceptance of terms</h2>
              <p>
                By accessing or using the website{" "}
                <Link href="/">trishulverify.com</Link> (the
                &ldquo;Website&rdquo;), you agree to these Terms and
                Conditions. If you do not agree, please do not use the
                Website. These terms apply to the Website only; services
                provided to client organisations are governed by separate
                written agreements.
              </p>

              <h2>2. About the Website</h2>
              <p>
                The Website is a public-facing marketing and lead-generation
                website for Trishul Verify&apos;s background verification and
                employee screening services. The Website does not provide a
                client login, candidate login, document upload facility, case
                tracking or any operational verification portal.
              </p>
              <p>
                [Legal entity name and registered details to be confirmed for
                legal review.]
              </p>

              <h2>3. Information on the Website</h2>
              <p>
                We aim to keep the information on the Website accurate and
                current. However, content describing services, processes,
                checks and outcomes is general in nature and is provided for
                information only. It does not constitute a binding offer,
                legal advice, guarantee of any outcome or commitment to
                timelines. Verification outcomes depend on source responses,
                information completeness, scope and applicable limitations.
              </p>
              <p>
                Illustrative dashboards, sample data and outcome categories
                shown on the Website are clearly labelled as illustrative and
                do not represent live client or candidate data.
              </p>

              <h2>4. Acceptable use</h2>
              <p>You agree not to:</p>
              <ul>
                <li>Use the Website in any way that breaches applicable law or regulation;</li>
                <li>Submit false, misleading or unlawful information through any form;</li>
                <li>Upload or transmit viruses, malicious code or harmful material;</li>
                <li>Attempt to gain unauthorised access to the Website or its infrastructure;</li>
                <li>Use automated means to scrape, harvest or overload the Website except as permitted by law;</li>
                <li>Submit sensitive identity documents, candidate information or third-party personal data through public enquiry forms or email.</li>
              </ul>

              <h2>5. Enquiries and submissions</h2>
              <p>
                Submitting an enquiry through the Website does not create a
                client relationship or a binding agreement. We may contact you
                using the details provided to discuss your requirements. Any
                engagement for verification services will be subject to a
                separate written agreement covering scope, consent, data
                protection, fees and related terms.
              </p>
              <p>
                Please do not send confidential candidate information or
                sensitive identity documents through the enquiry form. Such
                information should be shared only through the agreed candidate
                verification process.
              </p>

              <h2>6. Intellectual property</h2>
              <p>
                The Website, including its design, text, graphics, logos,
                icons and underlying code, is owned by or licensed to Trishul
                Verify and is protected by applicable intellectual property
                laws. You may view and print pages for your own legitimate
                business evaluation purposes. You may not copy, reproduce,
                modify, distribute or use the content for commercial purposes
                without our prior written permission. The Trishul Verify name
                and logo may not be used without authorisation.
              </p>

              <h2>7. Third-party content and links</h2>
              <p>
                The Website may include embedded maps or links to third-party
                websites and services. Such content is provided for
                convenience only. We do not control and are not responsible
                for third-party content, services, availability or privacy
                practices, and inclusion of a link does not imply endorsement.
              </p>

              <h2>8. Disclaimer of warranties</h2>
              <p>
                The Website is provided on an &ldquo;as is&rdquo; and
                &ldquo;as available&rdquo; basis to the extent permitted by
                law. We do not warrant that the Website will be uninterrupted,
                error-free, secure or free of harmful components, or that any
                information on it is complete or current. [Warranty and
                liability wording to be confirmed for legal review.]
              </p>

              <h2>9. Limitation of liability</h2>
              <p>
                To the maximum extent permitted by applicable law, Trishul
                Verify and its personnel shall not be liable for any indirect,
                incidental, special, consequential or punitive loss or damage
                arising from your use of, or inability to use, the Website or
                reliance on its content. [Liability provisions to be confirmed
                for legal review.] Nothing in these terms limits liability
                that cannot be limited under applicable law.
              </p>

              <h2>10. Indemnity</h2>
              <p>
                You agree to be responsible for any loss or claim arising from
                your breach of these terms or misuse of the Website, to the
                extent permitted by law.
              </p>

              <h2>11. Privacy</h2>
              <p>
                Our handling of personal information is described in our{" "}
                <Link href="/privacy-policy">Privacy Policy</Link> and{" "}
                <Link href="/compliance">Privacy &amp; Compliance</Link> page,
                which form part of these terms by reference.
              </p>

              <h2>12. Changes to these terms</h2>
              <p>
                We may update these Terms and Conditions from time to time.
                The revised terms will be posted on this page with an updated
                &ldquo;Last updated&rdquo; date. Continued use of the Website
                after changes are posted constitutes acceptance of the revised
                terms.
              </p>

              <h2>13. Governing law and jurisdiction</h2>
              <p>
                These terms are governed by the laws of India. Subject to
                applicable law, the courts at Mumbai, Maharashtra shall have
                exclusive jurisdiction over disputes arising in connection
                with the Website. [Dispute-resolution wording to be confirmed
                for legal review.]
              </p>

              <h2>14. Contact</h2>
              <p>
                For questions about these Terms and Conditions, please
                contact:
              </p>
              <p>
                Trishul Verify
                <br />
                {site.address.lines.join(" ")}
                <br />
                Email: <a href={`mailto:${site.email}`}>{site.email}</a>
                <br />
                Phone: {site.phones.map((phone) => phone.display).join(" / ")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
