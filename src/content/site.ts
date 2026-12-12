/**
 * ------------------------------------------------------------------
 * EVERYTHING EDITABLE LIVES HERE.
 * Change the copy, projects, links and colours below — the layout,
 * motion and case-study pages all read from this one file.
 * ------------------------------------------------------------------
 */

export const site = {
  name: "Adhi Narayan",
  role: "Backend & ML engineer",
  location: "Chengannur, Kerala, India",
  timeZone: "Asia/Kolkata",
  email: "adhinarayan206@gmail.com",
  availability: "Open to internships",
  availabilityNote: "Available for internships — 2026",
  tagline: "Building backend systems and ML pipelines that hold up.",
  description:
    "Adhi Narayan is a third-year Computer Science (AI & ML) student at College of Engineering Chengannur, building backend systems, relational databases and machine-learning pipelines. Open to internships.",
  url: "https://adhinarayan.dev", // ← edit me once the domain is live
  resume: "/resume.pdf",
  portrait: "/portrait.jpg", // ← drop your photo here (square or portrait crop)
  github: "https://github.com/AdhiNarayan206",
  socials: [
    { label: "GitHub", href: "https://github.com/AdhiNarayan206" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/adhinarayan2006/" },
  ],
};

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Stack", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  kicker: "Backend & ML · CS undergrad",
  headline: ["Software", "that holds up."],
  intro:
    "I'm Adhi — a third-year CS (AI & ML) student building APIs, relational schemas and ML pipelines that people can rely on. Currently looking for an internship where the problems are real.",
  primaryCta: { label: "See selected work", href: "/#work" },
  secondaryCta: { label: "Résumé", href: "/resume.pdf" },
  note: "Scroll for the receipts",
  badge: "Open to internships — 2026",
  marquee: [
    "Python",
    "Flask",
    "MySQL",
    "REST APIs",
    "scikit-learn",
    "LLM pipelines",
    "Django",
    "Git",
  ],
};

export const stats = [
  { value: "03", label: "Projects shipped, start to finish" },
  { value: "3rd", label: "Year of CS (AI & ML)" },
  { value: "100", label: "Top teams, Youth Ideathon 2023" },
  { value: "100+", label: "Hackathon participants, Built With AI" },
];

export const services = [
  {
    title: "Backend & APIs",
    body: "Flask and Django services with REST endpoints, session and role-based auth, and error responses that tell you something useful.",
    tags: ["Flask", "Django", "REST", "Auth"],
  },
  {
    title: "Databases",
    body: "Normalized MySQL schemas, transaction-safe writes and queries that stay readable after the third join.",
    tags: ["MySQL", "Schema design", "SQL"],
  },
  {
    title: "Machine learning",
    body: "Preprocessing, feature work and model training with scikit-learn — plus local LLMs through Ollama for the parts that need language.",
    tags: ["scikit-learn", "Pandas", "Ollama", "LLMs"],
  },
];

export const principles = [
  "Model the data",
  "Name things clearly",
  "Small, boring commits",
  "Test the edges",
  "Read the error",
  "Leave it faster",
];

export const about = {
  kicker: "About",
  headline: ["Engineer first.", "Student", "always."],
  bio: [
    "I'm Adhi Narayan, a third-year B.Tech CSE (AI & ML) student at College of Engineering Chengannur, Kerala. Most of what I build lives on the server: Flask APIs, MySQL schemas, scikit-learn pipelines and the occasional fine-tuned local model.",
    "I like problems with edges — joint bank accounts, high-value transfers, blood inventory that expires. The interesting part is rarely the happy path; it's what happens when two people press the same button at once.",
  ],
  closing:
    "I'm looking for an internship where I can own real surface area, learn from engineers who have shipped more than I have, and leave the codebase a little clearer than I found it. Also on the shelf: a 3rd prize from the Synapse Hackathon at NIT.",
  historyNote:
    "Coursework, community and a couple of hackathon podiums — plus a growing pile of side projects.",
  portraitCaption:
    "Third-year CS, somewhere between a schema diagram and a stack trace.",
};

export const experience = [
  {
    years: "2025 — Now",
    role: "Tech Lead",
    company: "AICE CEC",
    note: "Co-founded the AI department's student body and led development of the official AICE CEC website.",
  },
  {
    years: "Jan 2026 — Now",
    role: "AI Interest Group Lead",
    company: "µLearn CHN",
    note: "Campus AI sessions and mentoring; organised MuFifa Buildathon and Built With AI with Google for Developers.",
  },
  {
    years: "2023",
    role: "Top 100 — Youth Ideathon",
    company: "ThinkStartup × CBSE / IIT Delhi",
    note: "Top 100 teams out of 95,000+ nationwide.",
  },
  {
    years: "2024 — 2028",
    role: "B.Tech — CSE (AI & ML)",
    company: "College of Engineering Chengannur",
    note: "Third year. Coursework in DBMS, operating systems, machine learning and networks.",
  },
  {
    years: "2022 — 2024",
    role: "Class 12 CBSE — Computer Science",
    company: "Sree Narayana Central School",
    note: "89%. Where the Python habit started.",
  },
];

/** The full toolkit — shown in the Stack section. */
export const toolkit = [
  "Python",
  "C",
  "SQL",
  "JavaScript",
  "Flask",
  "Django",
  "REST APIs",
  "MySQL",
  "scikit-learn",
  "Pandas",
  "NumPy",
  "Ollama",
  "MCP",
  "Git",
];

/** On the workbench — shown in the Stack section. */
export const learning = [
  "Deep learning",
  "FastAPI",
  "System design",
  "Docker",
  "LLM evaluation",
  "Data modelling",
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  year: string;
  sector: string;
  role: string;
  timeline: string;
  stack: string[];
  summary: string;
  art: "bank" | "loan" | "blood";
  colors: { bg: string; ink: string; accent: string; soft: string };
  challenge: string;
  approach: { title: string; body: string }[];
  outcomes: { value: string; label: string }[];
  reflection: { text: string; label: string };
  url?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "comet-bank",
    name: "Comet Bank OS",
    tagline: "Banking, without the duct tape",
    year: "2025",
    sector: "Fintech / Banking",
    role: "Backend, database & auth",
    timeline: "Ongoing build",
    stack: ["Python", "Flask", "MySQL", "REST"],
    summary:
      "A full-stack banking platform with joint accounts, branch workflows and dual authentication for high-value transfers.",
    art: "bank",
    colors: { bg: "#121A22", ink: "#F2EFE6", accent: "#FF9100", soft: "#1E2A35" },
    challenge:
      "A bank demo is easy until it has to behave like a bank. Comet Bank needed joint accounts, branch-level roles, fraud checks and a second person approving large transfers — on a schema that had to stay consistent when two writes landed at once.",
    approach: [
      {
        title: "Model the money",
        body: "Started with the schema: customers, accounts, joint memberships, transfers and an append-only audit log. Money moves as balanced ledger entries, never as a quiet UPDATE.",
      },
      {
        title: "Two keys, not one",
        body: "High-value transfers move through a small state machine — initiate, hold, second-PIN approval, settle. Every transition writes an audit row, so the trail survives a failed request.",
      },
      {
        title: "APIs with edges",
        body: "Flask blueprints per domain, validation before SQL, and error responses that say what went wrong. The front end stays boring on purpose.",
      },
    ],
    outcomes: [
      { value: "2×", label: "Approval steps on high-value transfers" },
      { value: "100%", label: "Transfers written as balanced entries" },
      { value: "03", label: "Access levels — customer, staff, branch" },
    ],
    reflection: {
      text: "The schema is the product. Once the ledger was right, every feature after it was smaller than it looked.",
      label: "What I took away",
    },
    url: "https://github.com/AdhiNarayan206/BANK_SYSTEM_advanced",
    featured: true,
  },
  {
    slug: "loan-predictor",
    name: "Loan Predictor",
    tagline: "A second opinion, at scale",
    year: "2025",
    sector: "Machine learning / Fintech",
    role: "ML pipeline & inference API",
    timeline: "Semester project",
    stack: ["Python", "scikit-learn", "Ollama", "Flask", "React"],
    summary:
      "An end-to-end system that predicts loan eligibility with scikit-learn and explains the next step with a fine-tuned local LLM.",
    art: "loan",
    colors: { bg: "#EEF0E8", ink: "#1C2A22", accent: "#2F6B4F", soft: "#DCE4D6" },
    challenge:
      "Loan decisions are not just yes or no. The model had to predict approval, explain which factors moved the result, and recommend a product that actually fit — without sending a single row to a paid API.",
    approach: [
      {
        title: "Start simple, then compare",
        body: "Cleaned the dataset, engineered the features that mattered, and put logistic regression next to a random forest. The simpler model stayed as a baseline so the extra complexity had to earn its place.",
      },
      {
        title: "Explain the number",
        body: "The output is a probability with the top contributing features, not a black box. If the answer is no, the interface says which inputs to revisit.",
      },
      {
        title: "A local model for the last mile",
        body: "Fine-tuned loanexplorerV2 and served it through Ollama to turn the model output into a plain-language recommendation. Flask handles inference; the React front end stays thin.",
      },
    ],
    outcomes: [
      { value: "02", label: "Models trained and compared" },
      { value: "01", label: "Fine-tuned local LLM" },
      { value: "0", label: "Rows sent to a paid API" },
    ],
    reflection: {
      text: "The classifier was the easy half. Making a rejection feel fair and actionable was the real engineering problem.",
      label: "What I took away",
    },
    url: "https://github.com/AdhiNarayan206/loan_approval_predicter_and_recommendation_system",
    featured: true,
  },
  {
    slug: "blood-bank",
    name: "Blood Bank",
    tagline: "Inventory that can't run dry",
    year: "2024",
    sector: "Healthcare / Databases",
    role: "Backend & schema design",
    timeline: "Course project",
    stack: ["Python", "Flask", "MySQL", "REST"],
    summary:
      "A database-driven system for donors, donations, blood inventory and hospital requests — built around expiry, not just stock counts.",
    art: "blood",
    colors: { bg: "#F2ECE5", ink: "#2B1A18", accent: "#C03A2B", soft: "#E5D5C9" },
    challenge:
      "Blood inventory is not a number. Units expire, components split, and a hospital request cannot wait for a stocktake. The system had to track donors, donations, units and requests without ever promising stock that was no longer usable.",
    approach: [
      {
        title: "Time is a column",
        body: "Every unit carries a collected date, a component type and an expiry date. Available stock is a query, not a counter, so expired units can never be handed out.",
      },
      {
        title: "Design the request flow",
        body: "Hospitals request by blood group and component; the system reserves units, records fulfilment or cancellation, and keeps the history attached to the donor.",
      },
      {
        title: "A schema you can audit",
        body: "Normalized tables for donors, donations, units, requests and hospitals, with foreign keys doing the work. The API mirrors those boundaries instead of inventing new ones.",
      },
    ],
    outcomes: [
      { value: "08", label: "Blood groups tracked, plus components" },
      { value: "03", label: "Request states — open, reserved, closed" },
      { value: "01", label: "Normalized schema, no duplicate stock" },
    ],
    reflection: {
      text: "Expiry taught me to model time properly. A stock count without a date is a lie waiting to happen.",
      label: "What I took away",
    },
    url: "https://github.com/AdhiNarayan206/BLOOD_BANK_SYSTEM",
    featured: true,
  },
];

export const contact = {
  kicker: "Contact",
  headline: ["Hiring", "an intern?"],
  body: "I'm open to backend, platform and ML internships for 2026 — and to small collaborations where I can build something real. Tell me what the team is working on.",
  emailLabel: "Email me",
  budgetLabel: "What brings you here?",
  budgets: ["Internship", "Backend build", "ML project", "Just saying hi"],
  formNote:
    "Prefer email? Write to adhinarayan206@gmail.com. I read everything and reply within a couple of days.",
  footerNote:
    "Built in Chengannur, Kerala. Next.js, TypeScript, Tailwind and a stubborn preference for boring infrastructure.",
};

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
