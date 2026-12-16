export interface ResearchResource {
  id: string;
  category: "Procedural" | "UNSC & Security" | "Human Rights" | "Indian Committees" | "Economics & Treaties";
  title: string;
  summary: string;
  keyTopics: string[];
  links: { label: string; url: string; source: string }[];
}

export const RESEARCH_RESOURCES: ResearchResource[] = [
  {
    id: "un-charter-rop",
    category: "Procedural",
    title: "UN Charter & Rules of Procedure (UNA-USA)",
    summary:
      "Master the foundational legal document of the United Nations alongside standard motions, points, yield rules, and resolution formatting used across Delhi NCR and international MUN circuits.",
    keyTopics: [
      "Chapter VI vs. Chapter VII Enforcement",
      "Points of Order, Personal Privilege & Inquiry",
      "Moderated vs. Unmoderated Caucus Strategy",
      "Preambulatory & Operative Clause Structure",
    ],
    links: [
      { label: "Full Text of the UN Charter", url: "https://www.un.org/en/about-us/un-charter/full-text", source: "United Nations" },
      { label: "UNA-USA MUN Preparation Guide", url: "https://www.unausa.org/model-un/", source: "UNA-USA" },
      { label: "UN Dag Hammarskjöld Research Library", url: "https://research.un.org/en/mun", source: "UN Library" },
    ],
  },
  {
    id: "position-papers",
    category: "Procedural",
    title: "Position Papers & Foreign Policy Framing",
    summary:
      "How to turn raw news articles into a crisp one-page country stance backed by past voting records, domestic legislation, and actionable solutions.",
    keyTopics: [
      "Bloc Alignment & Past UNGA Voting History",
      "Separating National Interest from Personal Opinion",
      "Citing Official Treaties & UN Resolutions",
      "Drafting Actionable Operative Clauses",
    ],
    links: [
      { label: "UN Digital Library (Voting Records)", url: "https://digitallibrary.un.org/", source: "UN Digital Library" },
      { label: "UN Treaty Collection", url: "https://treaties.un.org/", source: "United Nations" },
    ],
  },
  {
    id: "unsc-maritime",
    category: "UNSC & Security",
    title: "UNSC: Sovereignty, Sanctions & Maritime Security",
    summary:
      "Essential primary sources for Security Council agendas covering territorial disputes, UNCLOS maritime zones, peacekeeping mandates, and P5 veto dynamics.",
    keyTopics: [
      "UNCLOS Territorial Waters & EEZ Rules",
      "Security Council Sanctions Committees",
      "Responsibility to Protect (R2P) Doctrine",
      "ICJ Advisory Opinions & Binding Rulings",
    ],
    links: [
      { label: "UN Security Council Resolutions Archive", url: "https://www.un.org/securitycouncil/content/resolutions", source: "UNSC" },
      { label: "International Court of Justice Cases", url: "https://www.icj-cij.org/cases", source: "ICJ" },
      { label: "UN Peacekeeping Mandates", url: "https://peacekeeping.un.org/en", source: "UN Peacekeeping" },
    ],
  },
  {
    id: "disec-arms",
    category: "UNSC & Security",
    title: "DISEC: Disarmament, Cyber Warfare & Non-Proliferation",
    summary:
      "Data-backed research portals for First Committee agendas on autonomous weapons, nuclear non-proliferation (NPT), and state-sponsored cyber operations.",
    keyTopics: [
      "Nuclear Non-Proliferation Treaty (NPT) & IAEA",
      "Lethal Autonomous Weapons Systems (LAWS)",
      "Tallinn Manual & Cyber Sovereignty",
      "Arms Trade Treaty (ATT) Compliance",
    ],
    links: [
      { label: "SIPRI Arms Transfers & Military Data", url: "https://www.sipri.org/databases", source: "SIPRI" },
      { label: "UN Office for Disarmament Affairs", url: "https://disarmament.unoda.org/", source: "UNODA" },
      { label: "IAEA Safeguards Overview", url: "https://www.iaea.org/topics/safeguards-in-practice", source: "IAEA" },
    ],
  },
  {
    id: "unhrc-rights",
    category: "Human Rights",
    title: "UNHRC: Refugee Protection & Digital Privacy",
    summary:
      "Humanitarian law references for Human Rights Council debates covering asylum law, statelessness, conflict-zone accountability, and surveillance.",
    keyTopics: [
      "Universal Declaration of Human Rights (UDHR)",
      "1951 Refugee Convention & Non-Refoulement",
      "Universal Periodic Review (UPR) Reports",
      "Geneva Conventions & International Humanitarian Law",
    ],
    links: [
      { label: "OHCHR Country Human Rights Reports", url: "https://www.ohchr.org/en/countries", source: "UN OHCHR" },
      { label: "UNHCR Global Refugee Statistics", url: "https://www.unhcr.org/refugee-statistics/", source: "UNHCR" },
      { label: "ICRC International Humanitarian Law DB", url: "https://ihl-databases.icrc.org/", source: "ICRC" },
    ],
  },
  {
    id: "aippm-lok-sabha",
    category: "Indian Committees",
    title: "AIPPM & Lok Sabha: Indian Constitutional & Policy Debates",
    summary:
      "Authoritative legislative trackers, parliamentary rules, and Supreme Court digests for Indian committees like AIPPM and Lok Sabha.",
    keyTopics: [
      "Constitutional Articles & Seventh Schedule",
      "Pending Bills & Standing Committee Reports",
      "Ministry of External Affairs Briefs",
      "Centre-State Fiscal Federalism & GST Council",
    ],
    links: [
      { label: "PRS Legislative Research (Bills & Acts)", url: "https://prsindia.org/", source: "PRS India" },
      { label: "Ministry of External Affairs India", url: "https://www.mea.gov.in/", source: "MEA India" },
      { label: "Digital Sansad (Lok Sabha Debates)", url: "https://sansad.in/ls", source: "Parliament of India" },
    ],
  },
  {
    id: "ecosoc-climate",
    category: "Economics & Treaties",
    title: "ECOSOC, UNEP & G20: Climate Finance & Global Debt",
    summary:
      "Economic indicators and environmental treaty portals for sustainability, carbon pricing, Loss and Damage funds, and sovereign debt restructuring.",
    keyTopics: [
      "Paris Agreement & Nationally Determined Contributions",
      "IMF Special Drawing Rights & Sovereign Debt",
      "UNFCCC Loss and Damage Fund Architecture",
      "WHO International Health Regulations",
    ],
    links: [
      { label: "World Bank Open Data", url: "https://data.worldbank.org/", source: "World Bank" },
      { label: "UN Environment Programme Reports", url: "https://www.unep.org/resources", source: "UNEP" },
      { label: "IMF World Economic Outlook", url: "https://www.imf.org/en/Publications/WEO", source: "IMF" },
    ],
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  category: "Delegates" | "Secretariat" | "Procedure";
  date: string;
  readTime: string;
  summary: string;
  paragraphs: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-pick-portfolios-without-wasting-ranks",
    title: "How to Rank Your 3 MUN Committees Without Losing Your Top Choice",
    category: "Delegates",
    date: "14 Dec 2026",
    readTime: "4 min read",
    summary:
      "Most delegates put P5 countries for all three ranks and end up in a fallback committee. Here is how smart portfolio ranking actually works.",
    paragraphs: [
      "Every conference week, hundreds of delegates rank United States, Russia, and China in UNSC as their only real targets, then get surprised when they land in a backup allocation. When 40 applicants ask for the same 5 seats, ranking strategy matters almost as much as your MUN count.",
      "A stronger approach is the Tiered Anchor Method: keep Rank 1 as your dream high-profile portfolio (like France in UNSC or India in DISEC), make Rank 2 a pivotal regional actor in a committee with fewer bottlenecks (like Brazil, Japan, or South Africa), and use Rank 3 for a high-impact committee you genuinely want to debate in.",
      "With live portfolio availability visible during registration on Delegato, you do not have to guess from outdated Google Sheets matrices. Check which portfolios are still open before locking your form, and tailor your choices to countries where you can actually drive a bloc.",
    ],
  },
  {
    slug: "why-spreadsheets-break-48-hours-before-mun",
    title: "Why Conference Spreadsheets Always Break 48 Hours Before Opening Ceremony",
    category: "Secretariat",
    date: "07 Dec 2026",
    readTime: "5 min read",
    summary:
      "Duplicate UPI screenshots, mismatched names across tabs, and last-minute seat swaps turn delegate affairs into chaos. Here is how Secretariats avoid it.",
    paragraphs: [
      "A small 80-delegate MUN can survive on a Google Form and an Excel sheet for the first week. The trouble begins in the final 72 hours before Day 1, when school delegations ask for replacements, two delegates claim the same portfolio, and 60 payment screenshots arrive on WhatsApp at midnight.",
      "One accidental sort on Column C without selecting the entire sheet can misalign phone numbers and allotment rows. Worse, delegates keep texting the Secretary-General asking whether their payment was verified or which country they received.",
      "Separating intake, payment verification, and allotment into one structured workflow removes the friction completely. Once verified, publishing allotments lets every delegate check their own placard and background guide link using their registration ID.",
    ],
  },
  {
    slug: "first-moderated-caucus-speech-structure",
    title: "The 45-Second Rule: Structuring Your Opening Speech in Any Committee",
    category: "Procedure",
    date: "30 Nov 2026",
    readTime: "4 min read",
    summary:
      "Executive boards hear 50 speeches on the same topic. A clear three-part opening structure makes your country stand out immediately.",
    paragraphs: [
      "Do not spend your first 30 seconds defining the agenda—every delegate in the room already read the background guide. Chairs look for delegates who establish foreign policy direction and invite allies right away.",
      "Split a 60-second GSL or 45-second Moderated Caucus speech into three tight blocks: 10 seconds stating your country's direct stake in the crisis, 25 seconds presenting one concrete mechanism or legal precedent, and 15 seconds naming the exact solution framework you want to build in unmoderated caucus.",
      "End with a clear call to action so nearby blocs know why they should approach you when the floor opens for lobbying.",
    ],
  },
  {
    slug: "managing-school-delegations-cleanly",
    title: "Running School Delegations Without 14 Separate Emails Per Faculty Advisor",
    category: "Secretariat",
    date: "23 Nov 2026",
    readTime: "3 min read",
    summary:
      "School teams bring momentum and quality debate to an MUN, provided head delegates and teachers do not have to fill 15 individual forms.",
    paragraphs: [
      "School delegations are the backbone of high-school MUN circuits across Delhi NCR, Mumbai, and Bengaluru. Yet most registration portals force a teacher coordinator to either submit 12 separate Google Forms or email an unformatted spreadsheet.",
      "Collecting the entire delegation under one group entry—with per-student discounted fees calculated automatically and individual delegate preferences captured in one place—saves hours for both the visiting school and your Secretariat.",
    ],
  },
];

export interface PlatformFeature {
  id: string;
  number: string;
  title: string;
  description: string;
  note: string;
  image: string;
  imageAlt: string;
  bgColor: string;
  reverse: boolean;
}

export const PLATFORM_FEATURES: PlatformFeature[] = [
  {
    id: "no-spreadsheets",
    number: "01",
    title: "Kill the midnight spreadsheet chaos",
    description:
      "Every registration, fee proof, and committee choice lands in one table. Seat counts and accurate revenue totals update on their own without complex calculations.",
    note: "Zero broken formulas. Accurate revenue & profit tracking.",
    image: "/illustrations/excel-headache.png",
    imageAlt: "Student overwhelmed by messy spreadsheets late at night",
    bgColor: "#E6F0FA",
    reverse: false,
  },
  {
    id: "auto-allotment",
    number: "02",
    title: "Smart AutoAllotment in one click",
    description:
      "Match delegates to ranked preferences automatically. Preview the matrix and adjust any seat before publishing.",
    note: "Fair preference matching across every committee.",
    image: "/illustrations/auto-allotment.png",
    imageAlt: "Delegato AutoAllotment board assigning MUN placards",
    bgColor: "#E0EEFB",
    reverse: true,
  },
  {
    id: "secretariat-teamwork",
    number: "03",
    title: "Built for the whole Secretariat",
    description:
      "Delegate Affairs, Finance, and Faculty Advisors share one workspace. Verify UPI receipts and manage school delegations together.",
    note: "Made for student teams running conferences together.",
    image: "/illustrations/team-collaboration.png",
    imageAlt: "Indian student organizing team collaborating happily",
    bgColor: "#E0EDFC",
    reverse: false,
  },
  {
    id: "systematic-sorting",
    number: "04",
    title: "Less chasing, systematic sorting",
    description:
      "Delegates check payment status and view their digital placard from their own link. Fewer WhatsApp pings for your team.",
    note: "Clear updates for delegates, calm nights for organizers.",
    image: "/illustrations/night-workload.png",
    imageAlt: "Organized secretariat workflow saving late night workload",
    bgColor: "#DEECFD",
    reverse: true,
  },
];
