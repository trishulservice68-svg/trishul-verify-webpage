import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Trishul Verify Privacy Policy covering how we collect, use, share, store and protect personal information submitted through our website and verification services.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Trishul Verify handles personal information collected through this website and in the course of providing background verification services."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="wrap">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-5 py-4 text-[13.5px] leading-relaxed text-amber-950/80">
              <strong className="font-semibold">Review draft:</strong> This
              policy is prepared for legal review. Statutory entity details,
              grievance officer particulars and retention periods marked in
              square brackets are to be confirmed before publication.
            </div>

            <div className="prose-corporate">
              <p>
                <strong>Last updated:</strong> 19 December 2026
              </p>

              <h2>1. Introduction</h2>
              <p>
                This Privacy Policy explains how Trishul Verify (together with
                its authorised personnel, &ldquo;Trishul Verify&rdquo;,
                &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;)
                handles personal information collected through the website{" "}
                <Link href="/">trishulverify.com</Link> and in the course of
                providing background verification and employee screening
                services to client organisations.
              </p>
              <p>
                We respect the privacy of website visitors, client
                representatives and candidates. We collect and use personal
                information only for the purposes described in this policy and
                in accordance with applicable law.
              </p>

              <h2>2. Who we are</h2>
              <p>
                Trishul Verify is a background verification services provider
                based at:
              </p>
              <p>
                {site.address.lines.join(" ")}
                <br />
                Email:{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <br />
                Phone: {site.phones.map((phone) => phone.display).join(" / ")}
              </p>
              <p>
                [Legal entity name, registration details and grievance officer
                details to be confirmed for legal review.]
              </p>

              <h2>3. Information we collect</h2>
              <h3>3.1 Website enquiries</h3>
              <p>
                When you submit our contact form or email us, we collect the
                information you provide, which may include your full name,
                company name, designation, work email address, contact number,
                service of interest, expected monthly verification volume and
                message content, along with your consent confirmation.
              </p>
              <p>
                Please do not submit candidate identity documents, sensitive
                identity numbers or other sensitive personal information
                through the website enquiry form or by email. Such information
                is collected only through the agreed verification process with
                appropriate consent.
              </p>

              <h3>3.2 Verification services</h3>
              <p>
                Where a client engages us to conduct background verification,
                we receive and process candidate information necessary for the
                agreed verification scope. Depending on the checks
                commissioned, this may include identity details, educational
                and employment details, address information, contact details,
                referee details and copies of supporting documents. This
                information is collected with candidate consent and used for
                the agreed verification purpose.
              </p>

              <h3>3.3 Technical information</h3>
              <p>
                Our website infrastructure may automatically process limited
                technical information such as browser type, device type,
                approximate location derived from IP address and pages
                accessed, for the purpose of maintaining website security,
                performance and reliability. This website does not currently
                use advertising or analytics tracking cookies.
              </p>

              <h2>4. How we use personal information</h2>
              <p>We use personal information to:</p>
              <ul>
                <li>Respond to enquiries and share information about our services;</li>
                <li>Configure and deliver background verification services as instructed by clients;</li>
                <li>Conduct verification checks through lawful sources and authorised channels;</li>
                <li>Prepare and share verification reports with authorised client representatives;</li>
                <li>Maintain records for quality review, audit and legal compliance;</li>
                <li>Improve the quality, security and reliability of our services;</li>
                <li>Comply with applicable legal, regulatory and contractual obligations.</li>
              </ul>

              <h2>5. Consent and purpose limitation</h2>
              <p>
                Verification checks are initiated with candidate notice and
                consent as required by the agreed scope and applicable law. We
                use candidate information only for the purpose of the agreed
                checks and reporting. We do not use candidate information for
                unrelated purposes or sell personal information.
              </p>
              <p>
                Where we act on behalf of a client organisation for candidate
                verification, the client is responsible for providing
                appropriate notice and obtaining consent as required, and we
                process the information in accordance with the agreed
                engagement and applicable law.
              </p>

              <h2>6. Sharing of information</h2>
              <p>We may share personal information only as necessary and with appropriate safeguards:</p>
              <ul>
                <li>
                  With the client organisation and its authorised
                  representatives, as part of the verification report and
                  service delivery;
                </li>
                <li>
                  With employers, educational institutions, referees,
                  verification channels and other lawful sources, solely to
                  conduct the commissioned verification checks;
                </li>
                <li>
                  With service providers and vendors who support our
                  operations (such as email, hosting and testing providers),
                  under appropriate confidentiality and data protection
                  obligations;
                </li>
                <li>
                  Where required by law, regulation, court order or a lawful
                  authority, or to protect our rights and lawful interests.
                </li>
              </ul>

              <h2>7. Confidentiality and security</h2>
              <p>
                We apply reasonable technical, operational and organisational
                safeguards designed to protect personal information against
                unauthorised access, disclosure, alteration or misuse. Access
                to candidate information is restricted to authorised personnel
                with a need to know for the performance of the verification or
                quality review.
              </p>
              <p>
                No method of transmission or storage is completely secure. We
                continuously review our practices and take reasonable steps to
                address identified risks.
              </p>

              <h2>8. Retention and deletion</h2>
              <p>
                We retain personal information only for as long as necessary
                for the purposes for which it was collected, the duration of
                the client engagement, and any period required by applicable
                law or contractual obligations. [Specific retention periods to
                be confirmed for legal review.] When information is no longer
                required, we take reasonable steps to delete, destroy or
                anonymise it in line with the applicable arrangements.
              </p>

              <h2>9. Your rights</h2>
              <p>
                Subject to applicable law, you may have the right to request
                access to personal information we hold about you, request
                correction of inaccurate information, request erasure or
                withdrawal of consent in applicable circumstances, or raise a
                concern about our handling of your information. Requests can
                be made using the contact details below. We may need to verify
                your identity before acting on a request and may be limited by
                applicable law or the rights of others.
              </p>

              <h2>10. Third-party links and embedded content</h2>
              <p>
                This website includes a Google Maps embed and links to Google
                Maps for directions. Use of those services is subject to the
                respective third party&apos;s terms and privacy practices. We
                are not responsible for the content or privacy practices of
                external websites.
              </p>

              <h2>11. Changes to this policy</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our practices or applicable requirements. The
                updated policy will be posted on this page with an updated
                &ldquo;Last updated&rdquo; date.
              </p>

              <h2>12. Contact us</h2>
              <p>
                For questions, requests or concerns about this Privacy Policy
                or the handling of personal information, please contact:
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
