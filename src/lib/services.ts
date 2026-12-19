export type ServiceIcon =
  | "fingerprint"
  | "briefcase"
  | "graduation"
  | "mapPin"
  | "scale"
  | "userCheck"
  | "fileText"
  | "building"
  | "badgeCheck"
  | "creditCard"
  | "globe"
  | "clipboardCheck"
  | "flask";

export type ServiceStep = {
  title: string;
  description: string;
};

export type Service = {
  slug: string;
  title: string;
  category: string;
  icon: ServiceIcon;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  covers: string[];
  why: string[];
  process: ServiceStep[];
  requiredInfo: string[];
  limitations: string[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "identity-verification",
    title: "Identity Verification",
    category: "Identity",
    icon: "fingerprint",
    summary:
      "Establish that a candidate is who they claim to be through structured validation of approved identity documents.",
    seoTitle: "Identity Verification Services | Trishul Verify",
    seoDescription:
      "Identity document validation, PAN verification through authorised channels and consent-led identity checks for employee screening across India.",
    intro:
      "Identity verification is the foundation of a reliable screening programme. Trishul Verify validates the identity details a candidate provides against approved documents and permitted verification channels, so that the rest of the background check is anchored to a confirmed identity.",
    covers: [
      "Structured validation of government-issued identity documents",
      "PAN verification through authorised channels",
      "Aadhaar-related checks only through permitted channels and with candidate consent",
      "Validation and cross-checking of other approved identity documents",
      "Name, date-of-birth and document-detail consistency checks",
    ],
    why: [
      "False identities and mismatched documents create legal, financial and reputational exposure for employers. A credible identity check reduces the risk of hiring decisions being made on incomplete or inaccurate information.",
      "Identity verification also improves the quality of every subsequent check, because employment, education and address records are matched against a confirmed candidate identity.",
      "Organisations in regulated sectors and high-trust roles rely on identity verification as a standard component of their onboarding and screening policies.",
    ],
    process: [
      {
        title: "Collect details and consent",
        description:
          "The candidate shares identity information and authorises the required checks through a clear consent record.",
      },
      {
        title: "Validate the documents",
        description:
          "Submitted details are checked for structure, consistency and validity through approved validation methods.",
      },
      {
        title: "Verify through permitted channels",
        description:
          "Where applicable, details are confirmed through authorised verification channels rather than publicly available data alone.",
      },
      {
        title: "Document the outcome",
        description:
          "Findings are recorded accurately in the verification report, including any discrepancies or items requiring clarification.",
      },
    ],
    requiredInfo: [
      "Full name as per identity document",
      "Date of birth",
      "Identity document type and number",
      "A copy of the identity document where applicable",
      "Signed candidate consent and any authorisation required for the selected channel",
    ],
    limitations: [
      "Aadhaar-related checks are conducted only through permitted channels and where valid consent and authorisation are available.",
      "Some checks depend on third-party source availability and may be delayed when a source does not respond.",
      "An outcome reflects the information available at the time of verification and should be read together with the report notes.",
    ],
    related: ["employment-verification", "cv-validation", "education-verification"],
  },
  {
    slug: "employment-verification",
    title: "Employment Verification",
    category: "Employment",
    icon: "briefcase",
    summary:
      "Confirm employment history, designation, tenure and other role details with previous employers and authorised HR contacts.",
    seoTitle: "Employment Verification Services | Trishul Verify",
    seoDescription:
      "Previous and current employment verification, designation and tenure checks, HR confirmation and employment gap checks for corporate hiring teams.",
    intro:
      "Employment verification confirms that a candidate's stated work history is accurate. Trishul Verify coordinates with previous employers, HR teams and reporting managers to validate designations, tenure, responsibilities and reasons for leaving, and to review gaps in the employment record.",
    covers: [
      "Previous employment verification across one or more employers",
      "Current employment confirmation where permitted and appropriate",
      "Designation and job-title verification",
      "Employment tenure and date-of-joining / date-of-exit confirmation",
      "Reporting manager or HR confirmation",
      "Employment gap checks and explanation of periods not accounted for",
    ],
    why: [
      "Exaggerated designations, altered dates and undisclosed employment gaps are among the most common discrepancies found in hiring. Employment checks help employers confirm that a candidate's experience matches the role requirements and their stated profile.",
      "For roles with financial responsibility, access to sensitive data or people-management duties, a verified work history is a basic control in the hiring process.",
      "Employment verification also supports reference checks and provides a documented record for internal audit and compliance purposes.",
    ],
    process: [
      {
        title: "Confirm the employment details",
        description:
          "The candidate provides employer names, designations, dates and contact details for HR or reporting managers.",
      },
      {
        title: "Initiate contact with the source",
        description:
          "Verification requests are sent to the employer's HR or authorised representative, with candidate consent where required.",
      },
      {
        title: "Follow up and reconcile",
        description:
          "Our team follows up with the source and reconciles the response against the candidate's declared details.",
      },
      {
        title: "Report the finding",
        description:
          "Confirmed details and any discrepancies are documented clearly in the verification report.",
      },
    ],
    requiredInfo: [
      "Employer name and complete address or registered office details",
      "Designation as declared by the candidate",
      "Date of joining and date of exit (if applicable)",
      "HR contact details, reporting manager name or a payslip / relieving letter where available",
      "Candidate consent to contact previous employers",
    ],
    limitations: [
      "Verification depends on the employer or its authorised representative responding to our request. Organisations that do not respond may result in an 'unable to verify' or 'insufficient information' outcome.",
      "Some employers verify only through a designated HR or third-party channel and may require specific documents before responding.",
      "Certain employers may not confirm current employment for confidentiality reasons; in such cases we document the limitation and may offer alternative permissible confirmation routes.",
    ],
    related: ["reference-verification", "uan-epfo-verification", "cv-validation"],
  },
  {
    slug: "education-verification",
    title: "Education Verification",
    category: "Education",
    icon: "graduation",
    summary:
      "Validate degrees, diplomas and professional certifications directly with universities, boards and awarding bodies.",
    seoTitle: "Education Verification Services | Trishul Verify",
    seoDescription:
      "University degree verification, diploma and certificate validation and professional certification checks for employee background screening in India.",
    intro:
      "Education verification confirms the qualifications a candidate claims to hold. Trishul Verify validates degrees, diplomas and professional certifications with the awarding institution or an authorised verification channel, helping employers identify qualification mismatches early.",
    covers: [
      "University and college verification of degrees and diplomas",
      "Academic certificate validation",
      "Professional certification verification with issuing bodies",
      "Confirmation of course name, institution, year of passing and candidate details",
      "Ambiguous or incomplete qualification records requiring clarification",
    ],
    why: [
      "Educational credentials are frequently used to assess role suitability, and inflated or inaccurate qualifications can undermine hiring decisions and create compliance issues.",
      "For roles in education, healthcare, engineering, finance and other regulated fields, qualification verification is often a mandatory part of the hiring process.",
      "A documented education check gives employers confidence in the candidate's stated profile and creates an audit trail for their screening records.",
    ],
    process: [
      {
        title: "Collect qualification details",
        description:
          "The candidate provides institution names, qualification titles, passing years and copies of certificates or marksheets.",
      },
      {
        title: "Submit the verification request",
        description:
          "Requests are raised with the university, board or awarding body through their official verification process or authorised channels.",
      },
      {
        title: "Follow up with the institution",
        description:
          "Our team tracks the request, responds to queries from the institution and arranges any additional information required.",
      },
      {
        title: "Record the outcome",
        description:
          "Confirmed qualifications and any discrepancies are documented in the verification report.",
      },
    ],
    requiredInfo: [
      "Name of institution and university or board",
      "Qualification and specialisation",
      "Year of passing (and month where available)",
      "Roll number or registration number where available",
      "Copy of the certificate or marksheet",
      "Candidate consent and any authorisation form required by the institution",
    ],
    limitations: [
      "Verification outcomes depend on the institution's response and processing timelines, which vary widely between universities and boards.",
      "Some institutions charge verification fees or require original documents or specific authorisation forms; these are communicated to the client before proceeding.",
      "Institutions that do not respond within a reasonable follow-up period may result in an 'unable to verify' or 'insufficient information' outcome.",
    ],
    related: ["identity-verification", "cv-validation", "employment-verification"],
  },
  {
    slug: "address-verification",
    title: "Address Verification",
    category: "Address",
    icon: "mapPin",
    summary:
      "Confirm current and permanent addresses through physical field visits or digital verification, depending on the requirement.",
    seoTitle: "Address Verification Services | Trishul Verify",
    seoDescription:
      "Current and permanent address verification, physical field visits, digital address checks and documented field observations for corporate screening.",
    intro:
      "Address verification confirms that a candidate resides at the address they have declared. Trishul Verify offers physical field verification and digital address verification, selected according to the client's requirement, the candidate's location and the risk profile of the role.",
    covers: [
      "Current and permanent address checks",
      "Physical field verification visits by trained field personnel",
      "Digital address verification where appropriate",
      "Documented field observations, including locality, occupancy and contactability",
      "Cross-check of address details provided by the candidate",
    ],
    why: [
      "An address check confirms that the candidate's declared residence details are accurate and provides an additional layer of identity assurance.",
      "Physical verification can also surface inconsistencies that document-only checks may miss, and provides documented observations for the client's screening record.",
      "Address verification is widely used for roles involving remote working, field responsibilities or access to customer premises.",
    ],
    process: [
      {
        title: "Collect address details",
        description:
          "The candidate provides the addresses to be verified, along with supporting proof and contact information.",
      },
      {
        title: "Plan the verification mode",
        description:
          "The client selects physical, digital or combined verification, based on the role and coverage requirement.",
      },
      {
        title: "Conduct the check",
        description:
          "Field personnel visit the address or our team completes the digital verification, recording observations in a structured format.",
      },
      {
        title: "Share documented findings",
        description:
          "The report records whether the candidate was contactable, the address was confirmed and any observations noted during the visit.",
      },
    ],
    requiredInfo: [
      "Complete address to be verified (current and/or permanent)",
      "Candidate contact number and convenient time for a visit, where applicable",
      "Address proof document where available",
      "Nearest landmark and locality details",
      "Candidate consent for a field visit or digital check",
    ],
    limitations: [
      "Field verification outcomes depend on the candidate being contactable and available at the address during the visit window.",
      "Some locations may require additional travel time or may be outside standard coverage; any such constraint is communicated in advance.",
      "Observations recorded during field visits are factual notes at the time of visit and should not be treated as proof of ownership or legal title.",
    ],
    related: ["identity-verification", "cv-validation", "employment-verification"],
  },
  {
    slug: "criminal-record-verification",
    title: "Criminal Record Verification",
    category: "Risk",
    icon: "scale",
    summary:
      "Lawful court-record and public-record searches to screen for relevant criminal history, with documented scope and limitations.",
    seoTitle: "Criminal Background Verification Services | Trishul Verify",
    seoDescription:
      "Criminal record verification using applicable court-record searches and lawful public-record checks for employer background screening in India.",
    intro:
      "Criminal record verification screens candidates using applicable court-record searches and lawful public-record sources. Trishul Verify clearly defines the scope of each search so employers understand what has been checked and the limits of what can be confirmed.",
    covers: [
      "Applicable court-record searches based on the candidate's stated addresses and jurisdictions",
      "Checks of relevant public records through lawful sources",
      "Criminal background screening using lawful sources and permitted channels",
      "Review and documentation of any records identified, including case status and available details",
    ],
    why: [
      "Employers have a duty to create safe workplaces and meet obligations under applicable laws, regulations and client contracts. A criminal record check is a standard part of responsible hiring.",
      "For roles involving access to vulnerable people, financial authority, sensitive data or security responsibilities, a documented criminal record check is often expected by clients, regulators and auditors.",
      "A well-scoped check helps employers make informed decisions while respecting candidate rights and applicable legal limitations.",
    ],
    process: [
      {
        title: "Define the search scope",
        description:
          "The client confirms the required search scope, which may be based on the candidate's declared residential history.",
      },
      {
        title: "Obtain consent and details",
        description:
          "The candidate provides consent and the identifying information required to conduct lawful searches.",
      },
      {
        title: "Conduct court and public-record searches",
        description:
          "Searches are run against applicable courts and lawful public-record sources for the defined jurisdictions.",
      },
      {
        title: "Review and report",
        description:
          "Any record identified is reviewed for relevance and identity match, and findings are documented with available details and limitations.",
      },
    ],
    requiredInfo: [
      "Full name, date of birth and father's name (as applicable)",
      "Address history for the relevant jurisdictions",
      "Identity document details for matching purposes",
      "Signed candidate consent and authorisation",
    ],
    limitations: [
      "Criminal record checks are limited to the courts and public-record sources searched and the jurisdictions covered by the agreed scope. They are not a guarantee that no record exists elsewhere.",
      "Records may be unavailable, incomplete, sealed or not indexed in accessible sources.",
      "Name matches require careful review and are not treated as confirmed findings without sufficient identifying information. Trishul Verify does not claim unrestricted access to government databases.",
    ],
    related: ["global-database-screening", "identity-verification", "address-verification"],
  },
  {
    slug: "reference-verification",
    title: "Reference Verification",
    category: "Employment",
    icon: "userCheck",
    summary:
      "Structured conversations with professional references to validate performance, conduct and working relationships.",
    seoTitle: "Reference Check Verification Services | Trishul Verify",
    seoDescription:
      "Professional reference checks, previous reporting manager and supervisor verification conducted by Trishul Verify.",
    intro:
      "Reference verification adds context that documents alone cannot provide. Trishul Verify conducts structured reference checks with professional referees such as previous reporting managers and supervisors, capturing their feedback in a consistent, documented format.",
    covers: [
      "Professional reference checks with nominated or approved referees",
      "Previous reporting manager verification",
      "Supervisor and peer verification where appropriate",
      "Documentation of feedback on role, responsibilities, performance and conduct",
      "Verification that the referee's relationship with the candidate matches the declared details",
    ],
    why: [
      "References help employers validate a candidate's professional conduct, dependability and working style, and can surface concerns that a purely documentary check may not reveal.",
      "A structured reference check also confirms that the candidate's stated reporting relationships and responsibilities are consistent with the referee's perspective.",
      "For managerial and client-facing roles, reference feedback is a valuable complement to employment and education verification.",
    ],
    process: [
      {
        title: "Collect referee details",
        description:
          "The candidate provides referee names, designations, organisations and contact information.",
      },
      {
        title: "Brief the referee",
        description:
          "Our team contacts the referee, explains the purpose of the check and confirms their relationship with the candidate.",
      },
      {
        title: "Conduct the interview",
        description:
          "A structured reference discussion is held covering role, responsibilities, performance and conduct, in line with the agreed scope.",
      },
      {
        title: "Document the feedback",
        description:
          "The reference feedback is summarised objectively in the report, with the referee's relationship and contact date recorded.",
      },
    ],
    requiredInfo: [
      "Referee full name, designation, organisation and relationship to the candidate",
      "Referee contact number and email address",
      "Candidate's period of working with the referee",
      "Candidate consent to contact the referee",
    ],
    limitations: [
      "Reference checks depend on the referee's availability and willingness to participate. Some referees may provide only factual confirmation of employment.",
      "Feedback is recorded as the referee's stated opinion and is not treated as a verification of facts unless independently confirmed.",
      "Where a referee cannot be reached after reasonable attempts, the outcome is recorded as 'unable to verify'.",
    ],
    related: ["employment-verification", "cv-validation", "uan-epfo-verification"],
  },
  {
    slug: "cv-validation",
    title: "CV Validation",
    category: "Employment",
    icon: "fileText",
    summary:
      "A structured review of the candidate's resume against supporting documents and verified findings to surface discrepancies.",
    seoTitle: "CV Validation and Resume Verification Services | Trishul Verify",
    seoDescription:
      "Resume and CV validation checking document consistency, experience discrepancies, qualification mismatches and employment history.",
    intro:
      "CV validation reviews a candidate's resume for internal consistency and alignment with the documents and findings from other checks. It is designed to surface discrepancies early, so that employers can seek clarification before a hiring decision is finalised.",
    covers: [
      "Resume and supporting document consistency review",
      "Experience discrepancies, including dates, designations and responsibilities",
      "Qualification mismatches between the resume and supporting certificates",
      "Employment history validation, including unexplained gaps and overlapping periods",
      "Alignment of the CV with findings from other verification checks",
    ],
    why: [
      "Resumes are a candidate's own summary of their career and can contain unintentional errors or material overstatements. A structured validation helps ensure the information used in hiring decisions is accurate.",
      "CV validation is an efficient way to focus employer attention on the details that matter most for the role, and to prioritise which checks should be initiated.",
      "When combined with employment and education verification, CV validation provides a clear picture of any gaps between the candidate's claims and verified facts.",
    ],
    process: [
      {
        title: "Review the CV and documents",
        description:
          "Our team examines the resume alongside the documents provided by the candidate for consistency and completeness.",
      },
      {
        title: "Flag discrepancies",
        description:
          "Inconsistencies in dates, designations, qualifications or employment history are identified and categorised.",
      },
      {
        title: "Cross-check with verification findings",
        description:
          "Flagged items are reviewed against the results of other checks, where those have been initiated.",
      },
      {
        title: "Document and share",
        description:
          "A structured summary of observations and clarifications sought is included in the report.",
      },
    ],
    requiredInfo: [
      "Candidate's latest CV or resume",
      "Copies of relevant qualification and experience documents",
      "Any additional information or clarification provided by the candidate",
    ],
    limitations: [
      "CV validation is a documentary review and does not by itself confirm the accuracy of the underlying claims; it identifies items for verification and clarification.",
      "Findings are based on the documents and information available at the time of review.",
      "Where the client requires confirmation of a specific claim, the corresponding source verification service should also be initiated.",
    ],
    related: ["employment-verification", "education-verification", "identity-verification"],
  },
  {
    slug: "uan-epfo-verification",
    title: "UAN / EPFO Verification",
    category: "Employment",
    icon: "building",
    summary:
      "Employment-related checks through authorised channels and with candidate consent, using UAN and EPFO records where available.",
    seoTitle: "UAN / EPFO Verification Services | Trishul Verify",
    seoDescription:
      "UAN and EPFO employment verification through authorised channels with candidate consent for employee background checks.",
    intro:
      "UAN / EPFO verification checks employment-related records associated with a candidate's Universal Account Number through authorised channels and with the candidate's consent. It can help corroborate employment periods and employer names declared by the candidate.",
    covers: [
      "Employment-related checks through authorised channels",
      "Confirmation of employer names and employment periods linked to the UAN, where available",
      "Consistency checks between EPFO records and the candidate's declared employment history",
      "Candidate-consented retrieval of applicable records",
    ],
    why: [
      "EPFO records can provide an independent indication of formal employment history for eligible candidates and help identify discrepancies in declared tenure or employer names.",
      "For organisations hiring at scale, UAN-based checks can support faster confirmation of employment history when used appropriately alongside employer verification.",
      "The check is conducted with candidate consent and within the limits of authorised access, making it a responsible addition to the screening scope.",
    ],
    process: [
      {
        title: "Obtain consent and UAN",
        description:
          "The candidate provides their UAN and authorises the check through the required consent process.",
      },
      {
        title: "Initiate the authorised check",
        description:
          "The verification is initiated through permitted channels using the candidate's authorisation.",
      },
      {
        title: "Review the records",
        description:
          "Available employment records are reviewed and compared with the candidate's declared history.",
      },
      {
        title: "Document the outcome",
        description:
          "Findings, including any inconsistencies, are recorded in the verification report with appropriate notes on coverage.",
      },
    ],
    requiredInfo: [
      "Candidate's UAN (Universal Account Number)",
      "Candidate consent and any authentication required by the authorised channel",
      "Declared employment history for comparison",
    ],
    limitations: [
      "Access to EPFO-related information is limited to authorised channels and may depend on the candidate's account status, history and consent.",
      "Records may not cover all employment periods, particularly where an employer was not registered or contributions were not made.",
      "The check does not replace direct employment verification where the client requires confirmation from the employer itself.",
    ],
    related: ["employment-verification", "reference-verification", "cv-validation"],
  },
  {
    slug: "police-clearance-certificate-assistance",
    title: "Police Clearance Certificate Assistance",
    category: "Compliance",
    icon: "badgeCheck",
    summary:
      "Practical guidance and coordination support for candidates and employers navigating applicable police clearance requirements.",
    seoTitle: "Police Clearance Certificate (PCC) Assistance | Trishul Verify",
    seoDescription:
      "Support with applicable police clearance certificate requirements for candidates and employers, coordinated by Trishul Verify.",
    intro:
      "Police Clearance Certificate assistance helps employers and candidates understand and navigate applicable PCC requirements. Trishul Verify provides guidance on documentation, coordinates with the candidate, and supports the process within the limits of applicable rules and available channels.",
    covers: [
      "Guidance on applicable police clearance requirements for the relevant jurisdiction",
      "Support with understanding documentation and application steps",
      "Coordination with the candidate to collect information and track progress",
      "Assistance with queries and follow-up within permitted channels",
    ],
    why: [
      "Police clearance certificates are commonly required for international assignments, visa applications, regulated roles and certain client contracts.",
      "The process can be unfamiliar to candidates and varies by jurisdiction. Structured support reduces delays caused by incomplete documentation or incorrect applications.",
      "Employers benefit from a consistent, documented process for PCC-related requirements across their hiring locations.",
    ],
    process: [
      {
        title: "Assess the requirement",
        description:
          "We review the applicable PCC requirement based on the role, location and client or regulatory need.",
      },
      {
        title: "Guide documentation",
        description:
          "The candidate is guided on the required documents, application steps and expected timelines.",
      },
      {
        title: "Coordinate and track",
        description:
          "Our team supports coordination and follows up on the application status through permitted channels.",
      },
      {
        title: "Share status updates",
        description:
          "Progress and outcomes are communicated to the client and candidate as appropriate.",
      },
    ],
    requiredInfo: [
      "Candidate identity and address documents",
      "Purpose of the PCC requirement and intended use",
      "Any jurisdiction-specific forms or authorisations",
      "Candidate consent for coordination and follow-up",
    ],
    limitations: [
      "PCC issuance is governed by the relevant police or government authority. Trishul Verify provides assistance and coordination and does not issue or guarantee a clearance certificate.",
      "Timelines and outcomes are controlled by the issuing authority and may vary by jurisdiction and individual circumstances.",
      "Requirements and fees are subject to change by the issuing authority; any such changes are communicated as they arise.",
    ],
    related: ["criminal-record-verification", "identity-verification", "global-database-screening"],
  },
  {
    slug: "credit-verification",
    title: "Credit Verification",
    category: "Risk",
    icon: "creditCard",
    summary:
      "Role-relevant credit checks where legally permissible and appropriately authorised, for financial and fiduciary positions.",
    seoTitle: "Credit Verification for Employee Screening | Trishul Verify",
    seoDescription:
      "Role-relevant credit verification conducted where legally permissible and authorised for financial, BFSI and fiduciary roles.",
    intro:
      "Credit verification reviews credit-related records for roles where financial responsibility or fiduciary trust makes such checks relevant. Trishul Verify conducts these checks only where legally permissible, with proper authorisation and in line with the client's stated role requirements.",
    covers: [
      "Role-relevant credit checks where legally permissible",
      "Verification conducted with appropriate candidate authorisation",
      "Review of available credit-related records relevant to the role",
      "Documentation of findings in line with applicable reporting norms",
    ],
    why: [
      "Certain roles involve handling cash, customer funds, credit decisions or confidential financial data. For these positions, employers may require an additional creditworthiness-related check as part of their screening policy.",
      "Credit verification can help identify significant financial risk indicators that are relevant to the responsibilities of the role.",
      "Conducting the check with explicit authorisation and clear purpose limitation helps employers meet their obligations while respecting candidate rights.",
    ],
    process: [
      {
        title: "Confirm role relevance and legality",
        description:
          "The client confirms the role and the legal basis for the check, and Trishul Verify reviews the applicable requirements.",
      },
      {
        title: "Obtain candidate authorisation",
        description:
          "The candidate provides explicit consent and authorisation for the credit check.",
      },
      {
        title: "Initiate the authorised check",
        description:
          "The check is conducted through permitted and authorised channels.",
      },
      {
        title: "Report findings",
        description:
          "Relevant findings are documented in the report, with clear notes on scope and applicable limitations.",
      },
    ],
    requiredInfo: [
      "Candidate identity and contact details",
      "Role details and justification for the check",
      "Explicit candidate consent and authorisation as required by the applicable channel",
    ],
    limitations: [
      "Credit verification is offered only where legally permissible and appropriately authorised, and may not be available for every role or jurisdiction.",
      "Some checks require specific consent or authorisation processes and may be limited by the policies of the authorised source.",
      "Credit findings are relevant to role assessment only where the client's policy provides for them and are reported within applicable norms.",
    ],
    related: ["identity-verification", "employment-verification", "criminal-record-verification"],
  },
  {
    slug: "global-database-screening",
    title: "Global Database Screening",
    category: "Risk",
    icon: "globe",
    summary:
      "Sanctions, watchlist and global database screening through authorised sources for compliance-sensitive roles.",
    seoTitle: "Global Database Screening and Sanctions Checks | Trishul Verify",
    seoDescription:
      "Sanctions and watchlist screening and global database searches through authorised sources for compliance and risk-sensitive hiring.",
    intro:
      "Global database screening checks candidate names against sanctions, watchlist and other global database sources through authorised channels. It is designed for organisations that need to meet compliance, anti-money-laundering or third-party risk obligations.",
    covers: [
      "Sanctions and watchlist screening through authorised sources",
      "Global database searches through authorised channels",
      "Name-matching review with supporting identifiers to reduce false positives",
      "Documentation of any potential matches and the review outcome",
    ],
    why: [
      "Regulatory and contractual obligations in banking, financial services, international trade and certain regulated industries require screening of employees and counterparties against sanctions and watchlists.",
      "Global database screening helps employers avoid hiring or engaging individuals who may be subject to restrictions, and supports a documented compliance process.",
      "When combined with identity verification, database screening produces more reliable matches and clearer audit records.",
    ],
    process: [
      {
        title: "Collect candidate details",
        description:
          "The candidate provides full name and supporting identifiers, along with consent for the screening.",
      },
      {
        title: "Run authorised database searches",
        description:
          "Searches are conducted against sanctions, watchlist and global database sources through authorised channels.",
      },
      {
        title: "Review potential matches",
        description:
          "Any potential match is reviewed against supporting identifiers to determine whether it relates to the candidate.",
      },
      {
        title: "Report the outcome",
        description:
          "The search scope, match review and outcome are documented in the verification report.",
      },
    ],
    requiredInfo: [
      "Full legal name (and any aliases or previous names where relevant)",
      "Date of birth and nationality",
      "Address history for the jurisdictions required",
      "Candidate consent for screening",
    ],
    limitations: [
      "Screening covers only the databases and jurisdictions included in the agreed scope and authorised sources.",
      "Database content and coverage vary by provider and jurisdiction; a 'no match' result does not confirm the absence of any record globally.",
      "Potential matches are reviewed for identity and relevance, and are not treated as confirmed findings without sufficient supporting information.",
    ],
    related: ["criminal-record-verification", "vendor-due-diligence", "identity-verification"],
  },
  {
    slug: "vendor-due-diligence",
    title: "Vendor Due Diligence",
    category: "Business",
    icon: "clipboardCheck",
    summary:
      "Background checks on businesses, vendors and third parties to support responsible procurement and risk assessment.",
    seoTitle: "Vendor Due Diligence and Third-Party Risk Checks | Trishul Verify",
    seoDescription:
      "Business and vendor background verification, third-party risk assessment and due diligence support for procurement and compliance teams.",
    intro:
      "Vendor due diligence helps organisations understand the businesses and third parties they engage with. Trishul Verify conducts structured checks on vendor entities, their registration details and relevant public records to support procurement, compliance and risk-assessment decisions.",
    covers: [
      "Business and vendor background checks",
      "Third-party risk assessment support",
      "Verification of business registration and entity-related details where available",
      "Review of relevant public records and adverse information",
      "Documented findings to support procurement and onboarding decisions",
    ],
    why: [
      "Third-party relationships can expose organisations to operational, financial, legal and reputational risk. Due diligence on vendors and partners is a core control in responsible procurement.",
      "Regulated organisations often need to demonstrate that they have assessed their vendors and third parties before engagement.",
      "Structured vendor checks help procurement teams make consistent, documented decisions and establish appropriate contract and monitoring requirements.",
    ],
    process: [
      {
        title: "Define the vendor and scope",
        description:
          "The client shares the vendor entity details and the risk assessment scope required.",
      },
      {
        title: "Conduct structured checks",
        description:
          "Our team verifies available registration, entity and public-record information through lawful sources.",
      },
      {
        title: "Review and assess",
        description:
          "Findings are reviewed and summarised against the scope agreed with the client.",
      },
      {
        title: "Deliver the due diligence report",
        description:
          "A structured report is shared with the client's authorised representatives for their risk assessment.",
      },
    ],
    requiredInfo: [
      "Legal name and registered address of the vendor or entity",
      "Registration or licence details, where available",
      "Names of promoters, directors or authorised signatories as relevant",
      "Scope of the due diligence requirement",
    ],
    limitations: [
      "Due diligence findings are based on information available through lawful public and authorised sources at the time of the check.",
      "The scope is limited to the checks agreed with the client and does not constitute legal, financial or audit advice.",
      "Certain entities or jurisdictions may have limited publicly accessible information; such limitations are documented in the report.",
    ],
    related: ["global-database-screening", "criminal-record-verification", "identity-verification"],
  },
  {
    slug: "drug-and-alcohol-testing-coordination",
    title: "Drug and Alcohol Testing Coordination",
    category: "Workforce",
    icon: "flask",
    summary:
      "Coordination of lawful workforce drug and alcohol testing through appropriate service providers.",
    seoTitle: "Drug and Alcohol Testing Coordination | Trishul Verify",
    seoDescription:
      "Workforce drug and alcohol testing coordination through appropriate service providers and lawful processes for employers.",
    intro:
      "Drug and alcohol testing coordination supports employers with workplace safety and fitness-for-duty requirements. Trishul Verify coordinates testing through appropriate service providers and lawful processes, ensuring that candidate consent, confidentiality and applicable requirements are respected.",
    covers: [
      "Coordination with appropriate and qualified testing service providers",
      "Support for pre-employment and role-based testing requirements where lawful",
      "Candidate consent and documentation support",
      "Logistics coordination for sample collection and reporting",
      "Confidential handling of testing-related information",
    ],
    why: [
      "Safety-sensitive roles and certain regulated work environments may require drug and alcohol testing as part of employment screening or ongoing fitness-for-duty programmes.",
      "Coordinating testing through qualified providers helps employers ensure that the process is conducted properly and that results are handled responsibly.",
      "A structured process supports consistent treatment of candidates and employees and creates clear documentation for the employer.",
    ],
    process: [
      {
        title: "Confirm the testing requirement",
        description:
          "The client defines the roles, testing type and applicable policy requirements.",
      },
      {
        title: "Coordinate consent and logistics",
        description:
          "The candidate's consent is obtained and collection logistics are arranged with the service provider.",
      },
      {
        title: "Manage the testing process",
        description:
          "Trishul Verify coordinates with the provider to support collection, tracking and reporting.",
      },
      {
        title: "Share the authorised outcome",
        description:
          "Results are communicated in line with the agreed process and applicable confidentiality requirements.",
      },
    ],
    requiredInfo: [
      "Role and testing requirement details",
      "Candidate details and consent as required",
      "Location and scheduling preferences for sample collection",
      "Any client-specific policy or provider requirements",
    ],
    limitations: [
      "Testing is performed by appropriate service providers, not by Trishul Verify directly, and results are subject to the provider's processes and accreditation.",
      "Testing is coordinated only where lawful, with proper consent and in line with applicable policy and legal requirements.",
      "Turnaround and outcomes depend on the testing provider, sample collection logistics and any confirmatory testing required.",
    ],
    related: ["identity-verification", "employment-verification", "criminal-record-verification"],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getServiceTitle(slug: string) {
  return getService(slug)?.title ?? slug;
}
