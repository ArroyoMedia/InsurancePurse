// Medicare marketing copy is kept word for word from the old pages (each page
// carries its own SMID / material ID). Change it only with compliance sign-off.
import type { GlossarySection } from "./products";

export interface MedicarePage {
  path: string;
  formSlug: string; // platform form at /<formSlug>/form
  phone: string;
  phoneDisplay: string;
  hours: string;
  topLine: string; // the line above the old header ("navigation__callCenter")
  headingLead: string;
  headingHl: string;
  headingTail: string;
  intro: string;
  zipPlaceholder: string;
  submitLabel: string;
  callCta?: { label: string; tty: string }; // extra call link under the form
  twoColumn: { title: string; items: { heading: string; text: string }[] };
  enrollmentTitle: string;
  carriers?: string;
  glossary: GlossarySection[];
  enrollment: { term: string; def: string }[];
  enrollmentNote: string[];
  disclaimers: string[];
  materialId: string;
  metaTitle: string;
  metaDescription: string;
}

export const medicareAdvantage: MedicarePage = {
  path: "/medicare-insurance",
  formSlug: "medicare-insurance",
  phone: "8332000712",
  phoneDisplay: "[(833) 200-0712]",
  hours: "[Monday to Friday: 5:00 AM to 6:00 PM PT | Saturday: 5:00 AM to 5:00 PM PT | Sunday: Closed]",
  topLine: "Call to connect with a licensed insurance agent: [Mon-Fri 5am-6pm PT | Sat 5am-5pm PT | Sunday Closed]",
  headingLead: "Review",
  headingHl: "Medicare",
  headingTail: "Advantage Plans",
  intro:
    "To connect with a licensed insurance agent to check your enrollment eligibility, enter your zip code below. Your information is safe & secure.",
  zipPlaceholder: "Zip Code",
  submitLabel: "Get Quotes >",
  twoColumn: {
    title: "Review & Possibly Save on Your Insurance",
    items: [
      {
        heading: "Call Us To Possibly Save",
        text: "If you are Turning 65, New to Medicare Parts A & B, Moving or Losing Coverage, or within an enrollment period you may be eligible to enroll in a plan. Get connected with a licensed insurance agent to check your enrollment eligibility and review your plan options.",
      },
      {
        heading: "Our Licensed Insurance Agents Could Give You a Plan Review in Minutes",
        text: "Our licensed insurance agents will help review plans for your budget and needs.",
      },
    ],
  },
  enrollmentTitle: "Additional Information",
  carriers:
    "Medicare Advantage and Part D plans and benefits offered by the following carriers: Aetna Medicare, Anthem Blue Cross, Anthem Blue Cross and Blue Shield, Aspire Health Plan, Baylor Scott & White Health Plan, Capital Blue Cross, Cigna Healthcare, Dean Health Plan, Devoted Health, Florida Blue Medicare, Freedom Health, GlobalHealth, Health Care Service Corporation, Healthy Blue, HealthSun, Humana, Molina Healthcare, Mutual of Omaha, Medica Central Health Plan, Optimum HealthCare, Premera Blue Cross, SCAN Health Plan, Simply, UnitedHealthcare(R), Wellcare, WellPoint",
  glossary: [
    {
      tab: "Basic Terms to Know",
      heading: ["Medicare Advantage:", "Basic Terms to Know"],
      items: [
        { term: "Claim", def: "A payment request submitted to insurance providers for services that you believe are covered." },
        {
          term: "Deductible",
          def: "The overall cost for health care services or prescriptions which must be paid before insurance plans will pay anything.",
        },
        { term: "Premium", def: "The amount paid by the insured party to the insurance company." },
      ],
    },
    {
      tab: "Medicare Parts",
      heading: ["Medicare Parts:", "Simplified"],
      items: [
        {
          term: "Medicare Part A",
          def: "Inpatient care in a hospital, Skilled nursing facility care, Nursing home care (inpatient care in a skilled nursing facility that’s not custodial or long-term care), Hospice care, Home health care.",
        },
        {
          term: "Medicare Part B",
          def: "Helps covers physician services, outpatient hospital services, certain home health services, durable medical equipment, and certain other medical and health services not covered by Medicare Part A.",
        },
        {
          term: "Medicare Part C",
          def: "A Medicare Advantage Plan (like an HMO or PPO) is another Medicare health plan choice you may have as part of Medicare. Medicare Advantage Plans, sometimes called “Part C” or “MA Plans,” are offered by private companies approved by Medicare.",
        },
        { term: "Medicare Part D", def: "Helps covers prescription drug benefits." },
      ],
    },
    {
      tab: "Factors that Affect Plan Costs",
      heading: ["Factors that Affect Medicare Advantage", "Plan Costs"],
      intro:
        "Certain parts of your profile affect your Medicare Advantage Plan Costs more than others, and every insurance company has their own specific formula to determine your premiums.The following are the most heavily weighted factors used to determine Medicare Advantage Plan Costs:",
      items: [
        {
          term: "Part A Premiums",
          def: "Original Medicare recipients do not pay any premiums if they are over 65 and:",
        },
        {
          term: "Part B Premiums",
          def: "Medicare Part B is a premium that changes annually, determined by modified adjusted gross income and your tax filing status. However, it will be more if you reported above a certain level of modified adjusted gross income on your federal tax return two years ago.",
        },
        { term: "Part C Premiums", def: "Premium will vary depending on the insurance company you pick." },
        { term: "Part D Premiums", def: "Premium will vary depending on the insurance company you pick." },
      ],
      list: [
        "-Collect retirement benefits from Social Security or the Railroad Retirement Board.",
        "-Qualify for Social Security or Railroad benefits not yet claimed.",
        "-Employment with a Medicare-covered government agency.",
      ],
      plainList: true,
    },
  ],
  enrollment: [
    {
      term: "Initial Enrollment Period",
      def: "When turning 65. Enroll in Original Medicare and possibly a Medicare Advantage Plan. Enroll 3 months before your 65th birthday, your birthday month, and 3 months after 65th birthday month",
    },
    {
      term: "Medicare Advantage & Prescription Drug Plan Annual Enrollment Period",
      def: "Medicare Parts A & B Enrollees can reevaluate thier coverage & make changes between October 15 - December 7.",
    },
  ],
  enrollmentNote: [
    "Enrollment in the described plan type may be limited to certain times of the year unless you qualify for a Special Enrollment Period or you are in your Medicare Initial Enrollment Period",
    "Speak with a licensed insurance agent to review your plan options and possibly enroll in a Medicare Advantage Plan during one of these enrollment periods.",
  ],
  disclaimers: [
    "Enrollment in the described plan type may be limited to certain times of the year unless you qualify for a Special Enrollment Period.",
    "We represent Medicare Advantage HMO, PPO and PFFS organizations and stand-alone PDP prescription drug plans that are contracted with Medicare. Enrollment depends on the plan’s contract renewal or you are in your Medicare Initial Enrollment Period.",
  ],
  materialId: "SMID  MULTI-PLAN_SQGS2nvOef2023_C",
  metaTitle: "Medicare Advantage Plans | Insurance Purse",
  metaDescription:
    "Review Medicare Advantage plans and check your enrollment eligibility. Call (833) 200-0712, TTY 711.",
};

export const medicareBasics: MedicarePage = {
  path: "/medicare",
  formSlug: "medicare",
  phone: "8332150628",
  phoneDisplay: "(833) 215-0628",
  hours: "Monday to Friday: 5:00 AM to 6:00 PM CST - Saturday: 5:00 AM to 5:00 PM CST - Sunday: Closed",
  topLine: "Monday to Friday: 5:00 AM to 6:00 PM CST - Saturday: 5:00 AM to 5:00 PM CST - Sunday: Closed",
  headingLead: "Review",
  headingHl: "Medicare Advantage",
  headingTail: "Plans",
  intro:
    "New to Medicare, Aging into Medicare, or looking for general timeline information? Check your eligibility to enroll and review basic program parameters, enrollment milestones, and official government resources below. Check Your Eligibility To Enroll.",
  zipPlaceholder: "Zip Code",
  submitLabel: "Learn More",
  callCta: { label: "Learn More", tty: "TTY:711" },
  twoColumn: {
    title: "Review General Program Guidelines",
    items: [
      {
        heading: "Review General Program Guidelines",
        text: "Stay informed on standard terminology, foundational structures, and timelines associated with your insurance choices.",
      },
      {
        heading: "Informational Overview",
        text: "Understanding basic program guidelines helps you track official timelines and definitions safely.",
      },
    ],
  },
  enrollmentTitle: "Additional Information",
  glossary: [
    {
      tab: "Basic Terms to Know",
      heading: ["Original Medicare Part A & B:", "Basic Terms to Know"],
      items: [
        {
          term: "Claim",
          def: "A payment request submitted to the Medicare program or insurance providers for services received from an accepted healthcare provider.",
        },
        {
          term: "Deductible",
          def: "The amount you must pay out-of-pocket for health care services or prescriptions before insurance plans begin cost-sharing.",
        },
        { term: "Premium", def: "The monthly amount paid by an individual to maintain health insurance or program coverage." },
      ],
    },
    {
      tab: "Coverages",
      heading: ["Coverage:", "Simplified"],
      items: [
        {
          term: "Medicare Part A",
          def: "Inpatient care in a hospital, Skilled nursing facility care, Nursing home care, Hospice care, and Home health care.",
        },
        {
          term: "Medicare Part B",
          def: "Helps covers physician services, outpatient hospital services, certain home health services, durable medical equipment, and certain other medical and health services not covered by Medicare Part A.",
        },
        {
          term: "Medicare Part C",
          def: "A Medicare Advantage Plan (like an HMO or PPO) is a health plan choice option available to individuals enrolled in Original Medicare Part A & B, offered by private insurance companies.",
        },
        { term: "Medicare Part D", def: "Helps cover prescription drug benefits." },
      ],
    },
    {
      tab: "Factors that Affect Rates",
      heading: ["Factors that Affect:", "Rates"],
      intro:
        "Certain profile variables affect insurance rates, and individual companies utilize their own formulas to calculate plan premiums.",
      items: [
        {
          term: "Part A Premiums (According to Medicare.gov)",
          def: "Medicare Part A recipients do not pay any premiums if they are over 65 and meet standard Social Security tax history quarters.",
        },
        {
          term: "Part B Premiums",
          def: "Medicare Part B premiums change annually, determined by modified adjusted gross income and federal tax filing status from two years prior.",
        },
        { term: "Part C Premiums", def: "Plan premiums vary depending on the private insurance carrier selected" },
        { term: "Part D Premiums", def: "Plan premiums vary depending on the private insurance carrier selected" },
      ],
    },
  ],
  enrollment: [
    {
      term: "Initial Enrollment Period",
      def: "Upon turning 65, individuals may become eligible to enroll in Original Medicare, a Medicare Advantage Plan, or review plan options. The Initial Enrollment Period includes the 3 months before your 65th birthday, your birthday month, and 3 months after your 65th birthday month.",
    },
    {
      term: "Special Enrollment Period",
      def: "Special Enrollment Period eligibility varies. When you are aging-in, if you recently moved, you lost your health insurance coverage, or have other Special Enrollment Period qualifying conditions, the Special Enrollment Period eligibility varies by qualifying conditions.",
    },
  ],
  enrollmentNote: [
    "Speak with a licensed insurance agent to review your plan options and possibly enroll in a Medicare Advantage Plan.",
  ],
  disclaimers: [
    "Participating sales agencies represent Medicare Advantage HMO, PPO, and PFFS organizations and stand-alone PDP prescription drug plans that are contracted with Medicare. Enrollment depends on the plan’s contract renewal. We do not offer every plan available in your area. Currently, we represent 16 organizations which offer 99,387 products in your area. Please contact Medicare.gov or 1–800–MEDICARE for information on all your options.",
    "1-800-MEDICARE (TTY users should call 1-877-486-2048), available 24 hours a day/7 days a week. [Enrollment in a plan may be limited to certain times of the year unless you qualify for a Special Enrollment Period or you are in your Medicare Initial Enrollment Period.]",
    "This marketing material was developed with the assistance of artificial intelligence tools and strictly reviewed by human oversight to ensure accuracy. AI tools are not used to determine plan eligibility, calculate exact supplemental benefits, or execute plan enrollments. To review your specific Medicare options, please speak with a licensed insurance agent.",
  ],
  materialId: "MULTI-PLAN_olk64PY27_C",
  metaTitle: "Medicare Basics: Enrollment Periods and Program Guidelines | Insurance Purse",
  metaDescription:
    "New to Medicare or aging in? Review basic terms, coverage, enrollment periods, and official resources. Call (833) 215-0628, TTY 711.",
};
