// The five insurance lines. Phone numbers are the tracking numbers from the
// old product pages. The quote form for each line stays on the lead platform
// at /<slug>/form (see formUrl).

export interface Term {
  term: string;
  def: string;
}

export interface GlossarySection {
  tab: string;
  /** Panel heading as [plain part, bold part]; defaults to the tab label. */
  heading?: [string, string];
  intro?: string;
  items?: Term[];
  list?: string[];
  /** Show list items exactly as written (e.g. with their own "-"), without bullets. */
  plainList?: boolean;
}

export interface Product {
  slug: string;
  name: string; // short label for pickers and nav
  title: string; // page heading
  icon: string; // lucide icon name
  phone: string; // digits for tel:
  phoneDisplay: string;
  blurb: string; // one line for cards
  heroLead: string;
  heroText: string;
  postTopic?: string;
  glossary: GlossarySection[];
  /** Optional licensed photos: `hero` beside the quote box, `basics` beside the 101 heading. */
  photos?: { hero?: Photo; basics?: Photo };
}

export interface Photo {
  name: string; // files are /images/<slug minus "-insurance">/<name>-640.webp and -1100.webp
  alt: string;
  focus?: string; // CSS object-position for the crop
}

const PLATFORM = import.meta.env.PUBLIC_PLATFORM_ORIGIN ?? "";

/** The platform's multi-step quote form (keeps TrustedForm, LeadiD and TCPA consent). */
export const formUrl = (slug: string) => `${PLATFORM}/${slug}/form`;
export const platformUrl = (path: string) => `${PLATFORM}${path}`;

const basics = (what: string): Term[] => [
  {
    term: "Claim",
    def: `If you have a loss that is covered by the terms of your ${what} insurance, you can file a claim with your insurance company for coverage, compensation, or representation if you are liable for damages.`,
  },
  {
    term: "Deductible",
    def: "The amount you pay before your insurance company begins to pay for your damages or loss. You choose the deductible amount when you buy insurance.",
  },
  {
    term: "Premium",
    def: "The amount you agree to pay in exchange for protection from an insurance company. Most people pay annually or monthly; others pay semi-annually or quarterly.",
  },
  {
    term: "Liability",
    def: "An obligation, or something you owe someone, as a legal financial debt. Liability insurance protects you against legal costs and payouts you would otherwise pay out of pocket.",
  },
];

export const products: Product[] = [
  {
    slug: "auto-insurance",
    photos: {
      hero: {
        name: "family-car",
        alt: "Smiling family with two young children looking out of their car window",
        focus: "36% 40%",
      },
      basics: {
        name: "road-trip",
        alt: "Family laughing together at the open back of their car in a grassy field",
        focus: "38% 50%",
      },
    },
    name: "Auto",
    title: "Auto insurance",
    icon: "car",
    phone: "8332459517",
    phoneDisplay: "(833) 245-9517",
    blurb: "Compare car insurance quotes for your vehicle and driving history.",
    heroLead: "Compare auto insurance",
    heroText:
      "Enter your zip code and answer a few questions about your vehicle and driving history. It takes about three minutes, and it's free.",
    postTopic: "auto",
    glossary: [
      { tab: "Basic terms", items: basics("car") },
      {
        tab: "Coverage, simplified",
        items: [
          {
            term: "Bodily injury liability",
            def: "Required in nearly every state. Covers bodily injuries to a third party in an accident that was deemed your fault.",
          },
          {
            term: "Property damage liability",
            def: "Required in nearly every state. Covers property damage and loss of use to a third party.",
          },
          {
            term: "Collision",
            def: "Pays to repair or replace your own car after a crash with another vehicle or an object, regardless of fault.",
          },
          {
            term: "Comprehensive",
            def: "Covers damage from events other than a collision, such as theft, fire, falling objects, weather, or hitting an animal.",
          },
        ],
      },
      {
        tab: "What affects your rate",
        items: [
          {
            term: "Location",
            def: "Where you live is one of the biggest factors in your rate. Premiums for state-minimum coverage vary widely from state to state.",
          },
          {
            term: "Car make and model",
            def: "Safer vehicles are often cheaper to insure, since they're less likely to need expensive repairs. What you drive matters as much as how you drive.",
          },
          {
            term: "Driving record",
            def: "Accidents and speeding tickets raise premiums. Insurance companies reward safe driving habits.",
          },
          {
            term: "Credit history",
            def: "Many states let insurance companies consider credit history. Drivers with good credit can often pay less each month.",
          },
        ],
      },
    ],
  },
  {
    slug: "home-insurance",
    photos: {
      hero: {
        name: "family-house",
        alt: "Happy family with two young children in front of their house",
        focus: "50% 40%",
      },
      basics: {
        name: "new-home",
        alt: "Family hugging in front of their new house beside a sold sign",
        focus: "100% 60%",
      },
    },
    name: "Home",
    title: "Home insurance",
    icon: "house",
    phone: "8332205087",
    phoneDisplay: "(833) 220-5087",
    blurb: "Protect your home and belongings, and compare what coverage costs.",
    heroLead: "Compare home insurance",
    heroText:
      "Enter your zip code and tell us a little about your home. It takes about three minutes, and it's free.",
    glossary: [
      { tab: "Basic terms", items: basics("home") },
      {
        tab: "Coverage, simplified",
        items: [
          {
            term: "Dwelling",
            def: "Pays to repair or rebuild the physical structure of your home after a covered loss.",
          },
          {
            term: "Personal property",
            def: "Pays to repair or replace everything inside your home, from furniture to clothing to electronics.",
          },
          {
            term: "Personal liability",
            def: "Pays legal and medical expenses if you're legally responsible for someone's injury or damage to their property.",
          },
          {
            term: "Loss of use",
            def: "Covers hotel stays, meals out, and other added living costs if you can't live in your home during repairs.",
          },
        ],
      },
      {
        tab: "What affects your rate",
        items: [
          {
            term: "Location",
            def: "Your premium depends heavily on your home's risk of burglary, fire, and weather damage where you live.",
          },
          {
            term: "Your home's characteristics",
            def: "Age, square footage, number of rooms, building type, and construction materials all affect what it costs to insure.",
          },
          {
            term: "Dwelling amount",
            def: "The cost to rebuild your home and the amount of personal property protection you choose.",
          },
          {
            term: "Deductible",
            def: "The lower your deductible, the higher your premium will usually be.",
          },
        ],
      },
    ],
  },
  {
    slug: "health-insurance",
    photos: {
      hero: {
        name: "checkup",
        alt: "Smiling mother with her toddler at a doctor's checkup",
        focus: "62% 40%",
      },
      basics: {
        name: "pediatrician",
        alt: "Doctor examining a baby held by its mother",
        focus: "50% 40%",
      },
    },
    name: "Health",
    title: "Health insurance",
    icon: "heart-pulse",
    phone: "8332120887",
    phoneDisplay: "(833) 212-0887",
    blurb: "Review individual and family health plan options, including ACA plans.",
    heroLead: "Compare health insurance",
    heroText:
      "Check your enrollment eligibility and review individual and family plan options. Enter your zip code to start. It's free.",
    glossary: [
      {
        tab: "Basic terms",
        items: [
          {
            term: "Premium",
            def: "What you pay for your health insurance. With employer coverage, the premium is split between you and your employer. If you buy your own, you pay the premium, which may be subsidized through the Affordable Care Act.",
          },
          {
            term: "Deductible",
            def: "What you pay before your insurance company begins to cover expenses. Plans with higher deductibles usually have lower premiums.",
          },
          {
            term: "Out-of-pocket maximum",
            def: "The most you would pay for covered care in a plan year. After you reach it, the plan pays 100% of covered costs.",
          },
          {
            term: "Health savings account (HSA)",
            def: "An account that lets you save pre-tax dollars for medical expenses. HSAs pair with high-deductible health plans.",
          },
        ],
      },
      {
        tab: "The Affordable Care Act",
        intro:
          "The Affordable Care Act (ACA) is the comprehensive health care reform law and its amendments. It addresses health insurance coverage, health care costs, and preventive care. It was enacted in two parts: the Patient Protection and Affordable Care Act, signed into law on March 23, 2010, and the Health Care and Education Reconciliation Act, signed on March 30, 2010.",
      },
      {
        tab: "Types of health plans",
        intro: "ACA plans are grouped into metal tiers by how costs are shared, on average:",
        items: [
          { term: "Platinum", def: "The plan pays about 90% of medical costs; you pay about 10%." },
          { term: "Gold", def: "The plan pays about 80%; you pay about 20%." },
          { term: "Silver", def: "The plan pays about 70%; you pay about 30%." },
          { term: "Bronze", def: "The plan pays about 60%; you pay about 40%." },
          {
            term: "Catastrophic",
            def: "Pays after you reach a very high deductible. These plans still cover the first three primary care visits and preventive care before you meet the deductible.",
          },
        ],
      },
    ],
  },
  {
    slug: "medicare-insurance",
    name: "Medicare Advantage",
    title: "Medicare Advantage",
    icon: "shield-plus",
    phone: "8332000712",
    phoneDisplay: "(833) 200-0712",
    blurb: "Review Medicare Advantage plan options and check enrollment eligibility.",
    heroLead: "Review Medicare Advantage plans",
    heroText: "",
    glossary: [], // Medicare page copy is kept as approved; see medicare-insurance.astro
  },
  {
    slug: "final-expense-insurance",
    photos: {
      hero: {
        name: "kitchen",
        alt: "Smiling older couple sharing breakfast at their kitchen table",
        focus: "72% 30%",
      },
      basics: {
        name: "planning",
        alt: "Couple reviewing paperwork together at a table with a laptop",
        focus: "40% 40%",
      },
    },
    name: "Final Expense",
    title: "Final expense insurance",
    icon: "hand-heart",
    phone: "8332247696",
    phoneDisplay: "(833) 224-7696",
    blurb: "Small whole-life policies that help cover funeral and end-of-life costs.",
    heroLead: "Compare final expense insurance",
    heroText:
      "Final expense policies help your family cover funeral and end-of-life costs. Enter your zip code to compare options. It's free.",
    postTopic: "final-expense",
    glossary: [
      {
        tab: "Benefits",
        items: [
          {
            term: "Affordable, consistent premiums",
            def: "Final expense insurance is normally affordable, and the premium will not increase as you age.",
          },
          {
            term: "Easier to qualify",
            def: "Policies are available to applicants with health issues, and many don't require a medical exam.",
          },
          {
            term: "Guaranteed death benefit",
            def: "Your death benefit will not decrease unless you borrow against your policy's cash value.",
          },
          {
            term: "Tax-free death benefit",
            def: "The death benefit is paid to your beneficiary tax-free and is usually paid quickly.",
          },
        ],
      },
      {
        tab: "What does it cost?",
        intro:
          "It depends on your age, gender, health, where you live, and the coverage amount you want. For example, a 65-year-old woman seeking a $10,000 death benefit with no waiting period might pay around $41 a month, or about $51 for a guaranteed acceptance policy. A 65-year-old man might pay about $54 a month, or $66 for guaranteed acceptance.",
      },
      {
        tab: "How benefits are used",
        intro:
          "However your beneficiary wants. You may intend it for a funeral, flowers, medical bills, or nursing home costs, but the money belongs to your beneficiary, who can also use it for things like credit card debt or savings.",
      },
    ],
  },
];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug)!;
