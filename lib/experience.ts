export interface CareerEntry {
  description: string;
  role: string;
  startYear: number;
  endYear: number | null;
  location: string;
  locationSlug?: string;
  /** A short owner-approved summary, shown at every size. Highlights show only on the two newest jobs. */
  summary?: string;
  /** Slug of a case study built at this job (lib/case-studies.ts), linked under the summary at every size. */
  caseStudy?: string;
  highlights: string[];
  technologies: string[];
}

export const careerEntries: CareerEntry[] = [
  {
    description: "Web platforms, infrastructure, and ERP/CRM for printing and manufacturing",
    role: "Engineering Lead & Senior Software Engineer",
    startYear: 2021,
    endYear: null,
    location: "Remote",
    highlights: [
      "Lead infrastructure and engineering for a fleet of cloud servers and 125+ production sites while staying hands-on in the code",
      "Ran a fleet-wide security audit and remediation program, from scripted discovery to a prioritized, estimated workplan",
      "Consolidated nine legacy e-commerce storefronts into a single multi-tenant Next.js platform",
      "Modernized aging WordPress sites onto PHP 8, Git-based deploys, and managed hosting",
      "Built a CRM system for a commercial printing company, improving sales workflow efficiency by 19%",
      "Developed ERP modules for inventory management and production scheduling",
      "Migrated legacy systems to modern Rails and React stack",
    ],
    technologies: ["Next.js", "TypeScript", "tRPC", "Prisma", "PostgreSQL", "Ruby on Rails", "AWS", "WordPress", "n8n"],
  },
  {
    description: "Digital transformation consulting",
    role: "Senior Software Engineer",
    startYear: 2020,
    endYear: 2021,
    location: "Modesto, CA",
    locationSlug: "modesto",
    highlights: [
      "Led digital transformation for local businesses transitioning from manual to automated workflows",
      "Built WMS, ERP, and CRM systems for companies undergoing operational modernization",
    ],
    technologies: ["Ruby on Rails", "React", "Vue.js", "PostgreSQL", "Redis", "Docker"],
  },
  {
    description: "Pharmaceutical distribution and logistics",
    role: "Senior Software Engineer",
    startYear: 2018,
    endYear: 2020,
    location: "Saint George, UT",
    summary:
      "Built a warehouse management system that handles $200M+ a year in pharmaceutical distribution. Led development of the system connecting a distributor's React Native warehouse apps to its online store, including UPS labels, stored and scheduled payments, and real-time reports for executives.",
    // Jason confirmed he built the Pharma WMS at this job (2027-01-02).
    caseStudy: "pharma-wms",
    highlights: [
      "Designed barcode-driven workflows and real-time inventory tracking across 4 facilities",
      "Achieved 98% reduction in compliance incidents",
    ],
    technologies: ["Ruby on Rails", "React", "React Native", "PostgreSQL", "Redis", "AWS"],
  },
  {
    description: "Full-stack web application development",
    role: "Senior Software Engineer",
    startYear: 2016,
    endYear: 2018,
    location: "Salt Lake City, UT",
    summary:
      "Built a CRM that sales staff used for orders, change orders and freight quotes, and an API that connected its two separate databases.",
    highlights: [],
    technologies: ["PHP", "Ruby on Rails", "Angular", "MySQL"],
  },
  {
    description: "EdTech SaaS platform",
    role: "Software Engineer",
    startYear: 2014,
    endYear: 2016,
    location: "Provo, UT",
    summary:
      "Rebuilt a core part of a SaaS education platform, so searches came back in near real time without a page reload.",
    highlights: [
      "Developed features for a learning management platform serving thousands of educators",
      "Built real-time collaboration tools and assessment engines",
    ],
    technologies: ["Ruby on Rails", "React", "MySQL", "ElasticSearch"],
  },
  {
    description: "Web development and consulting",
    role: "Web Developer",
    startYear: 2012,
    endYear: 2014,
    location: "Sacramento, CA",
    locationSlug: "sacramento",
    technologies: ["Ruby on Rails", "JavaScript", "MySQL", "HTML5", "CSS3"],
    highlights: ["Built Ruby on Rails applications for consulting clients"],
  },
  {
    description: "ISP, agency, and freelance web development",
    role: "Web Developer",
    startYear: 2000,
    endYear: 2012,
    location: "Various",
    highlights: [],
    technologies: ["HTML", "CSS", "JavaScript"],
  },
];

/** What I'd want to be hired for, not everything I've touched. */
export const coreStack = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "Ruby on Rails",
  "PostgreSQL",
  "WordPress",
  "AWS",
];

/** Keep to domains with a case study behind them. */
export const domains = [
  "Pharma & Logistics",
  "Print & Manufacturing",
  "E-commerce",
  "Nonprofit & Civic Tech",
  "Security & Infrastructure",
];
