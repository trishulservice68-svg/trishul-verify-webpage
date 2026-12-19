export type Industry = {
  slug: string;
  name: string;
  icon:
    | "code"
    | "banknote"
    | "landmark"
    | "heartPulse"
    | "users"
    | "factory"
    | "truck"
    | "shoppingBag"
    | "shield"
    | "briefcase";
  description: string;
  focus: string;
  checks: string[];
};

export const industries: Industry[] = [
  {
    slug: "information-technology-ites",
    name: "Information Technology & ITES",
    icon: "code",
    description:
      "Technology and IT-enabled services organisations hire rapidly across engineering, product, operations and support roles, often across multiple locations and employment models.",
    focus:
      "Screening programmes for IT and ITES teams typically balance speed for high-volume hiring with deeper checks for roles that access client systems, production environments or sensitive data.",
    checks: [
      "Identity Verification",
      "Employment Verification",
      "Education Verification",
      "Address Verification",
      "Criminal Record Verification",
    ],
  },
  {
    slug: "banking-financial-services",
    name: "Banking & Financial Services",
    icon: "landmark",
    description:
      "Banks, NBFCs, insurers and financial institutions operate in a regulated environment where employee integrity and suitability for fiduciary roles are essential.",
    focus:
      "Financial services screening commonly includes identity, employment, education and criminal record checks, along with role-appropriate credit and database screening where lawful and authorised.",
    checks: [
      "Identity Verification",
      "Employment Verification",
      "Education Verification",
      "Criminal Record Verification",
      "Credit Verification",
      "Global Database Screening",
    ],
  },
  {
    slug: "nbfcs-fintech",
    name: "NBFCs & Fintech",
    icon: "banknote",
    description:
      "Fast-growing NBFCs and fintech companies combine technology-driven operations with financial risk exposure, making structured onboarding controls important at scale.",
    focus:
      "Checks are tailored to the role: product and engineering hires may focus on employment and education history, while credit, collections and finance roles may also require role-relevant credit and database checks.",
    checks: [
      "Identity Verification",
      "Employment Verification",
      "Education Verification",
      "Criminal Record Verification",
      "Global Database Screening",
    ],
  },
  {
    slug: "healthcare-pharmaceuticals",
    name: "Healthcare & Pharmaceuticals",
    icon: "heartPulse",
    description:
      "Hospitals, clinics, diagnostic chains and pharmaceutical companies hire professionals whose qualifications and conduct directly affect patient safety and regulatory compliance.",
    focus:
      "Qualification and registration verification often receive greater emphasis in healthcare screening, alongside employment history and criminal record checks appropriate to the role.",
    checks: [
      "Education Verification",
      "Employment Verification",
      "Identity Verification",
      "Criminal Record Verification",
      "Reference Verification",
    ],
  },
  {
    slug: "staffing-recruitment",
    name: "Staffing & Recruitment Agencies",
    icon: "users",
    description:
      "Staffing firms and recruitment agencies screen candidates on behalf of multiple client organisations, often under tight timelines and varied client requirements.",
    focus:
      "Agencies benefit from flexible, configurable packages that can be applied across different client mandates, with clear documentation that can be shared with authorised client representatives.",
    checks: [
      "Identity Verification",
      "Employment Verification",
      "Education Verification",
      "Address Verification",
      "Criminal Record Verification",
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "factory",
    description:
      "Manufacturing organisations hire across plant, technical, supervisory and corporate roles, with requirements that vary significantly by function and site.",
    focus:
      "Screening for plant and field roles may emphasise identity, address and employment checks, while corporate, finance and management roles often include additional qualification and criminal record verification.",
    checks: [
      "Identity Verification",
      "Employment Verification",
      "Address Verification",
      "Education Verification",
      "Criminal Record Verification",
    ],
  },
  {
    slug: "logistics-supply-chain",
    name: "Logistics & Supply Chain",
    icon: "truck",
    description:
      "Logistics, warehousing and supply chain organisations depend on distributed workforces, third-party vendors and field teams where trust and reliability are critical.",
    focus:
      "High-volume and distributed hiring benefits from efficient identity and address verification, supplemented by employment and criminal record checks for warehouse, transport and vendor-facing roles.",
    checks: [
      "Identity Verification",
      "Address Verification",
      "Employment Verification",
      "Criminal Record Verification",
      "Vendor Due Diligence",
    ],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    icon: "shoppingBag",
    description:
      "Retail and e-commerce businesses manage large seasonal and permanent workforces across stores, fulfilment centres and corporate functions.",
    focus:
      "Screening can be scaled by role: store and fulfilment teams may prioritise identity, address and employment checks, while finance, data and corporate roles may require additional verification.",
    checks: [
      "Identity Verification",
      "Address Verification",
      "Employment Verification",
      "Education Verification",
      "Criminal Record Verification",
    ],
  },
  {
    slug: "security-facility-management",
    name: "Security & Facility Management",
    icon: "shield",
    description:
      "Security agencies and facility management companies deploy personnel to client premises, where trustworthiness, identity assurance and reliability are paramount.",
    focus:
      "Screening programmes often include identity, address, employment and criminal record checks, with verification tailored to the site, client contract and role requirements.",
    checks: [
      "Identity Verification",
      "Address Verification",
      "Criminal Record Verification",
      "Employment Verification",
      "Reference Verification",
    ],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    icon: "briefcase",
    description:
      "Consulting firms, audit practices, legal firms and other professional services organisations place a high premium on credentials, professional standing and client trust.",
    focus:
      "Professional services screening frequently emphasises education, professional certification and employment verification, supported by references and role-relevant background checks.",
    checks: [
      "Education Verification",
      "Employment Verification",
      "Reference Verification",
      "Identity Verification",
      "Global Database Screening",
    ],
  },
];

export type ProcessStage = {
  number: string;
  title: string;
  short: string;
  description: string;
  details: string[];
};

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Requirement Gathering",
    short: "Define the scope",
    description:
      "We begin by understanding your organisation, the employee roles to be verified and the scope of checks required for each role.",
    details: [
      "Align on role categories and the checks applicable to each",
      "Confirm jurisdiction, locations and client-specific policy requirements",
      "Agree on reporting format, escalation contacts and service expectations",
    ],
  },
  {
    number: "02",
    title: "Candidate Consent & Information Collection",
    short: "Consent first",
    description:
      "Necessary candidate information and authorisation are collected before any verification activity begins.",
    details: [
      "Issue the agreed consent and authorisation process to candidates",
      "Collect only the information required for the selected checks",
      "Record consent and handle information confidentially from the point of collection",
    ],
  },
  {
    number: "03",
    title: "Verification Initiation",
    short: "Launch the checks",
    description:
      "The selected verification checks are initiated in a structured sequence, with clear tracking of each component.",
    details: [
      "Initiate each check according to the agreed package",
      "Route checks to the appropriate verification channel or team",
      "Keep the client's authorised contacts informed of progress",
    ],
  },
  {
    number: "04",
    title: "Source Verification",
    short: "Verify at source",
    description:
      "We coordinate with relevant employers, educational institutions, verification channels and permitted databases to confirm details.",
    details: [
      "Contact employers, institutions and authorised sources directly",
      "Follow up on pending responses through structured escalation",
      "Where field verification is required, document observations at the address",
    ],
  },
  {
    number: "05",
    title: "Quality Review",
    short: "Review every finding",
    description:
      "Findings are reviewed, discrepancies documented and appropriate quality checks performed before the report is released.",
    details: [
      "Reconcile source responses against the candidate's declared details",
      "Document discrepancies, clarifications sought and outcomes",
      "Perform a quality review of every report before delivery",
    ],
  },
  {
    number: "06",
    title: "Report Delivery",
    short: "Structured report",
    description:
      "A structured verification report is prepared and shared with authorised client representatives.",
    details: [
      "Deliver a clear report with verified, discrepancy and insufficient-information outcomes",
      "Share findings through the agreed secure channel with authorised contacts",
      "Provide support for any follow-up queries or clarification requests",
    ],
  },
];

export type Differentiator = {
  title: string;
  description: string;
  icon:
    | "clipboardCheck"
    | "heartHandshake"
    | "lock"
    | "eye"
    | "shieldCheck"
    | "messageCircle"
    | "layers"
    | "headphones";
};

export const differentiators: Differentiator[] = [
  {
    icon: "clipboardCheck",
    title: "Professional Verification Coordination",
    description:
      "Every check is managed by a coordinated team using structured workflows, clear ownership and follow-up discipline from initiation to delivery.",
  },
  {
    icon: "heartHandshake",
    title: "Candidate-Conscious Processes",
    description:
      "We communicate respectfully with candidates, collect only what is needed, and keep the experience clear, consistent and transparent.",
  },
  {
    icon: "lock",
    title: "Confidential Information Handling",
    description:
      "Candidate information is treated as sensitive throughout its lifecycle, with restricted access and secure handling practices.",
  },
  {
    icon: "eye",
    title: "Transparent Reporting",
    description:
      "Reports clearly state what was verified, what was found and any limitations, so your team can understand each outcome without ambiguity.",
  },
  {
    icon: "shieldCheck",
    title: "Structured Quality Checks",
    description:
      "A review layer reconciles source responses against declared details and checks every report for accuracy before delivery.",
  },
  {
    icon: "messageCircle",
    title: "Clear Communication",
    description:
      "Dedicated points of contact keep you updated on progress, pending items and any clarifications needed, without unnecessary jargon.",
  },
  {
    icon: "layers",
    title: "Flexible Verification Packages",
    description:
      "Check combinations are configured by role, industry and policy so you can apply the right depth of screening to each category of hire.",
  },
  {
    icon: "headphones",
    title: "Dedicated Corporate Support",
    description:
      "Your authorised representatives have a responsive team to coordinate requirements, answer questions and support programme administration.",
  },
];

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "What is background verification and why does it matter?",
    answer:
      "Background verification is the structured process of checking the information a candidate provides, such as identity, employment history, qualifications and address details, against source records or authorised channels. It helps organisations make informed hiring decisions, reduce risk and create safer workplaces.",
  },
  {
    question: "How does candidate consent work?",
    answer:
      "Verification checks are initiated only with the candidate's consent. Depending on the checks required, the candidate receives a consent and authorisation process that explains the purpose of the verification and the information needed. We collect only the information necessary for the selected checks.",
  },
  {
    question: "How long does a background verification take?",
    answer:
      "Timelines vary by check type and depend on how quickly the relevant employer, university, court or other source responds, as well as the completeness of the information provided. Some documentary checks can be completed relatively quickly, while source-dependent checks such as education or employment verification may take longer. We provide status updates and do not promise fixed turnaround times.",
  },
  {
    question: "Which checks should our organisation choose?",
    answer:
      "The right combination depends on the role, industry, regulatory obligations and your internal policy. We help you map checks to role categories, so entry-level, field, corporate, finance and leadership roles can have different verification packages as appropriate.",
  },
  {
    question: "What happens if a discrepancy is found?",
    answer:
      "If a source response does not match the candidate's declared details, we document the discrepancy along with the source's response and any clarification sought. Where appropriate, the candidate is given an opportunity to explain or provide additional information. The report presents the documented outcome for your authorised team to review.",
  },
  {
    question: "How is candidate information protected?",
    answer:
      "Candidate information is handled confidentially, accessed only by authorised personnel involved in the verification, and used only for the agreed verification purpose. We follow secure document handling and restricted-access practices, and support our clients' obligations under applicable Indian data protection law.",
  },
  {
    question: "Do you use government or restricted databases?",
    answer:
      "We do not claim unrestricted access to government databases. Where a check uses an authorised channel, such as PAN or EPFO-related checks, it is conducted through permitted channels and with candidate consent. Criminal record and database checks are limited to lawful sources and the scope agreed with the client.",
  },
  {
    question: "How do we get started with Trishul Verify?",
    answer:
      "Request a consultation through our contact form or email us at contact@trishulverify.com. We will discuss your roles, locations and verification requirements, and propose a package configuration that fits your screening policy.",
  },
  {
    question: "How does Trishul Verify use AI in background verification?",
    answer:
      "We use AI-assisted tools to support our verification workflow — for example, helping read candidate-provided documents, compare declared details for inconsistencies and organise follow-ups. These tools are designed to assist our team and improve consistency; they do not replace verification with the relevant source.",
  },
  {
    question: "Are AI-assisted findings reported automatically?",
    answer:
      "No. AI-assisted outputs act as a prompt for closer review. Trained verification analysts examine flagged items, coordinate with the relevant source and document the confirmed outcome. Reports are based on source confirmation and quality review.",
  },
];

export const operatingPrinciples = [
  {
    title: "Accuracy",
    description:
      "Findings are checked against source responses and declared details, and reports state clearly what was verified and what could not be confirmed.",
  },
  {
    title: "Confidentiality",
    description:
      "Candidate information is treated as sensitive and accessed only by authorised personnel for the agreed verification purpose.",
  },
  {
    title: "Structured Verification",
    description:
      "Every check follows a defined workflow, with clear ownership, follow-up and quality review before delivery.",
  },
  {
    title: "Professional Coordination",
    description:
      "Clients and candidates experience a coordinated process with clear communication and a single point of contact for queries.",
  },
  {
    title: "Responsible Hiring",
    description:
      "We report facts and documented observations so organisations can make balanced, informed and defensible hiring decisions.",
  },
  {
    title: "Candidate Privacy",
    description:
      "Consent comes first, purpose is limited to the agreed checks, and we collect only the information needed to complete them.",
  },
  {
    title: "Transparent Communication",
    description:
      "We set realistic expectations, explain dependencies and keep clients informed about pending items and clarifications.",
  },
];

export type AiCapabilityIcon =
  | "scan"
  | "fileCheck"
  | "workflow"
  | "userCheck"
  | "shield"
  | "lock";

export type AiCapability = {
  tag: string;
  title: string;
  description: string;
  points: [string, string, string];
  icon: AiCapabilityIcon;
};

export const aiCapabilities: AiCapability[] = [
  {
    icon: "fileCheck",
    tag: "Document intelligence",
    title: "Structured document reading",
    description:
      "AI-assisted extraction helps convert candidate-provided documents into structured fields, reducing manual data entry and highlighting details that need a closer look.",
    points: ["Key-field extraction", "Mismatch flagging", "Analyst verification"],
  },
  {
    icon: "scan",
    tag: "CV consistency",
    title: "CV and profile cross-checks",
    description:
      "Declared employment dates, designations and qualifications are compared across the CV and supporting information to surface inconsistencies for review.",
    points: ["Employment timeline checks", "Qualification comparison", "Discrepancy summaries"],
  },
  {
    icon: "workflow",
    tag: "Orchestration",
    title: "Coordinated verification workflows",
    description:
      "Every check follows a tracked workflow with clear ownership, structured follow-ups and status visibility across multiple sources and verification modes.",
    points: ["Check-wise status tracking", "Follow-up discipline", "Clear escalation paths"],
  },
  {
    icon: "userCheck",
    tag: "Human review",
    title: "Analyst-led verification",
    description:
      "AI-assisted signals are decision support, not conclusions. Trained verification analysts review every flagged item and confirm outcomes with the relevant source.",
    points: ["Source-confirmed findings", "Flagged items reviewed", "Documented rationale"],
  },
  {
    icon: "shield",
    tag: "Quality assurance",
    title: "Structured quality gates",
    description:
      "Findings are reconciled against declared details and checked for consistency, completeness and clear outcome categorisation before any report is released.",
    points: ["Pre-release review", "Outcome categorisation", "Limitations recorded"],
  },
  {
    icon: "lock",
    tag: "Privacy & audit",
    title: "Consent-led data handling",
    description:
      "Information is collected only after consent, used only for the agreed checks and handled through restricted access with a clear record of scope, sources and outcomes.",
    points: ["Consent before checks", "Purpose limitation", "Audit-ready records"],
  },
];

export type AiPipelineStage = {
  step: string;
  tag: string;
  title: string;
  description: string;
};

export const aiPipelineStages: AiPipelineStage[] = [
  {
    step: "01",
    tag: "Consent first",
    title: "Consent & structured intake",
    description:
      "Candidate details and authorisation are captured in a standardised format before any verification activity begins.",
  },
  {
    step: "02",
    tag: "AI-assisted",
    title: "AI-assisted consistency checks",
    description:
      "Declared details are compared across documents and records to surface mismatches that warrant closer attention.",
  },
  {
    step: "03",
    tag: "Verify",
    title: "Source verification",
    description:
      "Checks are routed to employers, institutions and authorised channels with tracked follow-ups and escalation.",
  },
  {
    step: "04",
    tag: "Human review",
    title: "Analyst review",
    description:
      "Trained analysts examine flagged items, reconcile findings and document what the relevant source has confirmed.",
  },
  {
    step: "05",
    tag: "Report",
    title: "Quality review & report",
    description:
      "Findings pass through a quality review and are delivered with clear outcomes and limitations noted.",
  },
];

export type SolutionTeam = {
  title: string;
  description: string;
  checks: string[];
  icon:
    | "briefcase"
    | "users"
    | "landmark"
    | "factory"
    | "clipboardCheck"
    | "sparkles";
};

export const solutionTeams: SolutionTeam[] = [
  {
    icon: "briefcase",
    title: "HR & Talent Acquisition",
    description:
      "Role-based verification packages with consent-led candidate communication and clear status visibility for recruiting teams.",
    checks: ["Identity", "Employment", "Education"],
  },
  {
    icon: "users",
    title: "Staffing & Recruitment Agencies",
    description:
      "Repeatable screening across client mandates, configured to each client's policy and shareable with authorised representatives.",
    checks: ["Identity", "Address", "Employment"],
  },
  {
    icon: "landmark",
    title: "BFSI & Compliance Teams",
    description:
      "Deeper screening for fiduciary and regulated roles, including role-relevant credit and database checks where lawful and authorised.",
    checks: ["Employment", "Criminal record", "Credit"],
  },
  {
    icon: "factory",
    title: "Plant, Field & Facility Teams",
    description:
      "High-volume, distributed screening with physical address verification and documented field observations where required.",
    checks: ["Identity", "Address", "Employment"],
  },
  {
    icon: "clipboardCheck",
    title: "Procurement & Vendor Management",
    description:
      "Structured due diligence on vendors and third parties to support responsible onboarding and ongoing risk review.",
    checks: ["Vendor due diligence", "Database screening"],
  },
  {
    icon: "sparkles",
    title: "Growing Businesses & Startups",
    description:
      "Simple, scalable screening for early teams and fast hiring — from foundational checks to deeper packages as you grow.",
    checks: ["Identity", "Education", "CV validation"],
  },
];

export type ResponsibleAiPrinciple = {
  title: string;
  description: string;
};

export const responsibleAiPrinciples: ResponsibleAiPrinciple[] = [
  {
    title: "Human accountability",
    description:
      "AI-assisted tools support our analysts — they do not make hiring decisions or replace verification at source.",
  },
  {
    title: "Source-confirmed outcomes",
    description:
      "Reported findings are based on source responses and documented review, not on automated inference alone.",
  },
  {
    title: "Transparency with clients",
    description:
      "We explain how checks are performed, what each outcome means and any limitations that apply to the report.",
  },
  {
    title: "Purpose limitation",
    description:
      "Candidate information is used only for the agreed verification scope and is not repurposed for unrelated purposes.",
  },
  {
    title: "Data minimisation",
    description:
      "We collect only the information needed for the selected checks and handle it through restricted-access processes.",
  },
  {
    title: "Client oversight",
    description:
      "Clients remain responsible for their hiring decisions and can review documented findings with our team.",
  },
];

export const technologyFaqs: Faq[] = [
  {
    question: "How does Trishul Verify use AI in background verification?",
    answer:
      "We use AI-assisted tools to support our verification workflow — for example, helping read candidate-provided documents, compare declared details for inconsistencies and organise follow-ups. These tools are designed to assist our team and improve consistency; they do not replace verification with the relevant source.",
  },
  {
    question: "Are AI-assisted findings included in reports automatically?",
    answer:
      "No. AI-assisted outputs act as a prompt for closer review. Trained verification analysts examine flagged items, coordinate with the relevant source and document the confirmed outcome. Reports are based on source confirmation and quality review.",
  },
  {
    question: "Does AI replace human verification analysts?",
    answer:
      "No. Our process is human-led and technology-enabled. Analysts remain accountable for verifying information, applying judgment to discrepancies and preparing reports that clearly state what was confirmed and any limitations.",
  },
  {
    question:
      "How is candidate data protected when technology tools are used?",
    answer:
      "Candidate information is collected only after consent, used only for the agreed checks and accessed only by authorised personnel. We apply restricted-access practices and handle documents confidentially throughout the verification lifecycle.",
  },
];

