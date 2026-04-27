export const profile = {
  name: "Abhishek Shimpi",
  title: "Frontend Developer | Angular | React | 3 YOE",
  location: "Pune, India",
  tagline:
    "I build scalable, performant frontends for real users—enterprise Angular microfrontends, React at scale, and APIs wired end-to-end.",
  email: "abhishekshimpi23@gmail.com",
  phone: "+91 77091 55477",
  /** Live portfolio (from resume). */
  portfolioUrl: "https://abhishekshimpiportfolio.onrender.com",
  social: {
    linkedin: "https://www.linkedin.com/in/abhishek-shimpi-2261141a1/",
    github: "https://github.com/abhi-shimpi",
    leetcode: "https://leetcode.com/u/theDynamicVector/",
  },
  resumePath: "/Resume_Abhishek_Shimpi.pdf",
} as const;

/** Contact / closing CTA section */
export const cta = {
  headline: "Let's build scalable frontend experiences—together",
  valueProp:
    "I specialize in high-performance, product-grade UIs: Angular, React, TypeScript, microfrontends, and data-heavy views that scale with your team.",
  availabilityLabel: "Open to opportunities",
  closingLine: "Always open to meaningful work and impactful products.",
} as const;

export const aboutSummary = [
  "3+ years shipping production UIs across telecom, fintech, and L&D—owning features from spec to release.",
  "Deep in Angular and React: microfrontend layout, state with Redux and RxJS, and tight collaboration with design and API teams.",
  "I optimize for user-perceived performance, maintainability, and measurable impact: fewer round-trips, clearer data flows, faster time-to insight.",
] as const;

/** **text** in bullet strings is rendered in accent (metrics, scale). */
export type ExperienceBulletKind = "performance" | "data" | "architecture" | "product";

export type ExperienceBullet = {
  kind: ExperienceBulletKind;
  text: string;
};

export type ExperienceMetric = {
  value: string;
  label: string;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string;
  /** One scannable line: domain + focus. */
  context: string;
  /** 1–2 short stats for the recruiter scan. */
  metrics: readonly ExperienceMetric[];
  highlights: ExperienceBullet[];
  tech: string[];
  /** Optional small logo in /public/... */
  logo?: string;
  /** One-line label for mobile tab strip (must be unique). */
  tabLabel: string;
};

export const experience: Experience[] = [
  {
    id: "iauro-sde",
    company: "Iauro Systems Pvt. Ltd.",
    role: "Software Engineer",
    location: "Pune",
    start: "Jul 2023",
    end: "Present",
    context: "Telecom / ops platforms, L&D, and fintech UIs in production with cross-functional product teams.",
    metrics: [
      { value: "10K+", label: "data points in dense telco views" },
      { value: "~30%", label: "lighter heaviest ECharts pages" },
    ],
    logo: "/experience/Iuaro_logo.jpeg",
    tabLabel: "Iauro · Software Developer",
    highlights: [
      {
        kind: "architecture",
        text: "Shaped **microfrontend** delivery with module federation, shared design tokens, and clear boundaries so squads could ship and roll back **independently**.",
      },
      {
        kind: "data",
        text: "Built ECharts operations dashboards: aggregation, throttled updates, and lazy init so high-volume **10K+ point** series stayed scannable, not sluggish.",
      },
      {
        kind: "product",
        text: "**RMU Learning Hub** multi-tenant LMS: course lifecycle, gamification, analytics, and role-based **Admin / Creator / Learner** flows; led frontend for dashboard and dynamic content management in production.",
      },
      {
        kind: "performance",
        text: "**HabitQuest** : React, TypeScript, **Redux Toolkit**, Node/REST, Axios interceptors, protected routing, and push—habit lifecycle, rewards, and analytics end-to-end.",
      },
    ],
    tech: [
      "Angular",
      "React",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "RxJS",
      "ECharts / dashboards",
      "Node.js",
      "REST",
      "Microfrontends",
      "Gridster",
    ],
  },
  {
    id: "iauro-intern",
    company: "Iauro Systems Pvt. Ltd.",
    role: "Software Intern",
    location: "Pune",
    start: "Jan 2023",
    end: "Jun 2023",
    context: "Enterprise survey platform (authoring + responses) after a structured ramp in web and deployment.",
    metrics: [
      { value: "6 mo", label: "internship (Jan 2023 – Jun 2023)" },
      { value: "2023", label: "path to full-time offer" },
    ],
    logo: "/experience/Iuaro_logo.jpeg",
    tabLabel: "Iauro · Intern",
    highlights: [
      {
        kind: "product",
        text: "Ramped on **HTML/CSS/JS** and **Docker** deployment, then shipped on a **Google Forms–class** product used internally for data collection at scale.",
      },
      {
        kind: "architecture",
        text: "Implemented **REST** APIs and Figma-faithful UI for author and respondent flows; patterns the team **reused** in later modules.",
      },
      {
        kind: "product",
        text: "Early exposure to **Node.js/Express** and full-stack course modules (per **skills** section) plus **Git**-based collaboration.",
      },
    ],
    tech: ["JavaScript", "Node.js", "HTML/CSS", "REST", "Docker"],
  },
  {
    id: "geca-edc",
    company: "GECA Entrepreneurship Development Cell",
    role: "Web & Tech Head",
    location: "Aurangabad",
    start: "Apr 2021",
    end: "Jan 2023",
    context: "Public E-Cell site and digital presence for programs, events, and recruitment.",
    metrics: [{ value: "2+ yrs", label: "owning the club web channel" }, { value: "100%", label: "responsive, stakeholder-led IA" }],
    logo: "/experience/EDC_logo.jpeg",
    tabLabel: "GECA · Web & Tech",
    highlights: [
      {
        kind: "architecture",
        text: "Owned end-to-end **info architecture** and responsive layout for the E-Cell public site, aligning content with events and program leads.",
      },
      {
        kind: "product",
        text: "Rolled out stakeholder-friendly updates (programs, CTA) with **low-friction** handoff so non-dev leads could request changes on time.",
      },
      {
        kind: "performance",
        text: "Shipped **lean** static-first pages for fast **first load** and predictable updates during peak admission and event season.",
      },
    ],
    tech: ["HTML", "CSS", "JavaScript"],
  },
];

export type Project = {
  id: string;
  name: string;
  /** Single line for the card preview (recruiter scan). */
  oneLiner: string;
  problem: string;
  built: string;
  /** Use `**text**` for impact metrics. */
  impact: string;
  stack: string[];
  github: string;
  live: string;
};

/** Project blurbs are taken from the resume PDF. */
export const projects: Project[] = [
  {
    id: "rmu-lms",
    name: "RMU Learning Hub",
    oneLiner: "Multi-tenant LMS: courses, gamification, analytics, and role-based UIs.",
    problem:
      "Admins and learners across tenants needed configurable dashboards and content without constant engineering involvement.",
    built:
      "LMS with user management, **course** lifecycle, **gamification**, and **analytics**; I led **frontend** for **dashboard** customization, **dynamic** **CMS-style** config, and **Admin / Creator / Learner** **flows** .",
    impact:
      "End-to-end product delivery: component centralization, version upgrades, performance and UI consistency, working cross-functionally in production.",
    stack: ["Angular", "TypeScript", "RxJS", "REST", "Material UI", "Multi-tenancy", "RBAC"],
    github: "https://github.com/abhi-shimpi",
    live: "#",
  },
  {
    id: "telco-ops",
    name: "Telco operations & insights",
    oneLiner: "Dense telemetry and service views for ops—without sluggish dashboards.",
    problem: "Ops teams needed dense telemetry and service views without sluggish dashboards or layout thrash on large series.",
    built: "Microfrontend-integrated views with ECharts, lazy routes, and shared theming; aligned with design tokens and team boundaries.",
    impact: "Improved scannability of **10K+ point** series; **~30%** lighter perceived load on the heaviest chart pages through lazy init and throttled updates.",
    stack: ["Angular", "TypeScript", "ECharts", "Gridster", "Microfrontends", "RxJS", "Maps/geo viz"],
    github: "https://github.com/abhi-shimpi",
    live: "#",
  },
  {
    id: "banking-tools",
    name: "Banking & internal tools",
    oneLiner: "Regulated, high-trust UIs for back-office and transaction workflows.",
    problem: "A regulated environment required clear transaction views and low-error data entry for internal, role-based users.",
    built: "React + Redux on REST: validation-heavy forms, list/detail, and table density tuned for **thousands of rows** and audit-friendly flows.",
    impact: "Fewer support round-trips and more **predictable** data entry on daily bulk operations.",
    stack: ["React", "Redux", "TypeScript", "REST"],
    github: "https://github.com/abhi-shimpi",
    live: "#",
  },
  {
    id: "pmt-workspace",
    name: "Project management workspace",
    oneLiner: "Single place for project status, comms, and handoffs for internal delivery.",
    problem: "Internal teams needed visibility into projects and workstreams in one place without context switching across tools.",
    built: "UI modules for tracking and communication: API-backed screens, optimistic feedback, and defensive empty or error states.",
    impact: "Tighter handoffs between product and engineering—**less** sheet-of-the-moment work and **clearer** status at standups.",
    stack: ["React", "TypeScript", "REST"],
    github: "https://github.com/abhi-shimpi",
    live: "#",
  },
  // {
  //   id: "habitquest",
  //   name: "HabitQuest",
  //   oneLiner: "Full-stack habit & rewards: React, RTK, Node, REST, push.",
  //   problem:
  //     "A habit product needed reliable auth, progress, rewards, and analytics in one coherent stack (resume).",
  //   built:
  //     "**React, TypeScript, Node.js**; **Redux Toolkit**, **protected** **routing**, **Axios** interceptors; REST for habits, **progress**, **rewards**, and **dashboard** **analytics**; **push** (resume).",
  //   impact:
  //     "Journey **tracking**, **dynamic** **forms**, **reward** **store**—**consistent** **data** **flow** and **responsive** UX across the app (resume).",
  //   stack: ["React", "TypeScript", "Redux Toolkit", "Node.js", "Express", "REST", "Axios", "Push notifications"],
  // }
];

export const skills = {
  Frontend: [
    "React",
    "Angular",
    "TypeScript",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Material UI",
    "Angular Material",
  ],
  "State & data": [
    "Redux Toolkit",
    "RxJS",
    "REST APIs",
    "ECharts / operations dashboards",
    "Axios (interceptors)",
  ],
  "Backend & databases": [
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
  ],
  "Tools & platform": [
    "Git",
    "Docker (basics)",
    "Figma",
    "Jira/Agile",
    "Cursor",
  ],
  "Architecture & delivery": [
    "Microfrontends & module boundaries",
    "Component libraries & design handoff",
    "CI-friendly structure & code review"
  ]
} as const;

export const achievements = [
  {
    label: "B.Tech, Computer Science — 8.78",
    detail: "Government Engineering College, Aurangabad (GEC).",
  },
  {
    label: "HSC, Pratap College (Amalner) — 84% | MHT-CET 99.10 percentile",
    detail: "Science track; state entrance performance (2018 / CET 2019).",
  },
  {
    label: "ODE-TO-CODE: 2nd place (Wings-2023, GECA)",
    detail: "Wings-2023 competition, GECA.",
  },
  {
    label: "LeetCode — 400+ problems",
    detail: "Ongoing DSA and practice.",
    link: "https://leetcode.com/u/theDynamicVector/",
    linkText: "LeetCode",
  },
] as const;

export const certifications = [
  { name: "Front End — Full Stack Web Development (Certificate of Excellence)" },
  { name: "Back End — Full Stack Web Development in Node.js" },
  { name: "Data Structures and Algorithms — Certificate of Completion" },
] as const;
