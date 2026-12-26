export type Stat = { value: string; label: string };
export type SkillGroup = { group: string; items: string[] };
export type Experience = { role: string; period: string; points: string[] };
export type LearningTrack = { period: string; title: string; note: string; status?: string };
export type FeaturedBuild = { name: string; desc: string; href: string; year: string };

export const site = {
  name: "Ashutosh Singh",
  firstName: "Ashutosh",
  role: "Backend / Full-Stack Developer",
  tagline:
    "I engineer production systems across hotel platforms, real-time telematics, and geospatial intelligence.",
  summary:
    "3.5+ years building scalable backend services, microservices, and production-grade React / Next.js applications. Deep in TypeScript, Node.js, and event-driven architecture; hands-on with real-time WebSocket systems, geospatial pipelines, and CI/CD at 80%+ test coverage.",
  github: "https://github.com/Ashutosh-7Singh",
  location: "India",
  availability: "Open to senior backend / full-stack opportunities",
  stats: [
    { value: "3.5+", label: "years building production systems" },
    { value: "1,000+", label: "vehicles tracked in real time" },
    { value: "3", label: "production product platforms" },
    { value: "80%+", label: "test coverage enforced via CI" },
  ] as Stat[],
  marquee: [
    "TypeScript",
    "Node.js",
    "NestJS",
    "Next.js",
    "React",
    "PostgreSQL",
    "Drizzle ORM",
    "MongoDB",
    "Redis",
    "Kafka",
    "RabbitMQ",
    "WebSocket",
    "Docker",
    "GCP",
    "AWS",
    "Leaflet",
    "TiTiler",
    "Potree",
    "OAuth2 / JWT",
    "CI/CD",
  ],
  skills: [
    {
      group: "Backend & Architecture",
      items: [
        "Node.js",
        "NestJS",
        "Express.js",
        "TypeScript",
        "REST APIs",
        "WebSocket",
        "Socket.IO",
        "Microservices",
        "OOP & SOLID",
      ],
    },
    {
      group: "Data & Messaging",
      items: [
        "PostgreSQL",
        "Drizzle ORM",
        "MongoDB",
        "Redis",
        "Kafka / KafkaJS",
        "RabbitMQ",
        "Async Processing",
      ],
    },
    {
      group: "Frontend",
      items: [
        "React.js",
        "Next.js",
        "Redux Toolkit",
        "Redux-Persist",
        "TailwindCSS",
        "Mantine UI",
        "Vite",
        "React Native",
      ],
    },
    {
      group: "Geospatial & Maps",
      items: ["Leaflet", "TiTiler", "Potree", "MapmyIndia APIs", "Point Cloud (LAS)", "Raster (DSM)"],
    },
    {
      group: "Cloud & DevOps",
      items: ["GCP", "AWS (S3, EC2)", "Docker", "Azure DevOps", "GitHub Actions", "CI/CD", "SonarQube"],
    },
    {
      group: "Security",
      items: ["OAuth2", "JWT", "OWASP"],
    },
  ] as SkillGroup[],
  experience: [
    {
      role: "Backend / Full Stack Developer",
      period: "Jan 2023 — Present",
      points: [
        "Designed and scaled Node.js / NestJS backend services and REST APIs across microservices architectures, following OOP & SOLID principles.",
        "Built data layers with PostgreSQL + Drizzle ORM, MongoDB, and Redis caching to improve query performance and state management.",
        "Implemented event-driven pipelines with Kafka / KafkaJS and RabbitMQ — decoupled background tasks and legacy-to-microservices migrations.",
        "Secured APIs with OAuth2, JWT, and OWASP best practices across API gateways and multi-role client platforms.",
        "Delivered real-time features with WebSocket / Socket.IO — live notifications, asset tracking, and synchronized dashboard updates at low latency.",
        "Containerized services with Docker and automated CI/CD (Azure DevOps, GitHub Actions, Jest/Vitest, SonarQube quality gates) on GCP and AWS with 80%+ coverage.",
        "Led full-stack React / Next.js platforms for timesheet and asset management using Redux Toolkit (Thunk + Persist), TailwindCSS, and Mantine UI.",
        "Built large-scale data-migration validation dashboards and Monaco-embedded in-browser code execution for quiz workflows.",
      ],
    },
  ] as Experience[],
  education: {
    degree: "Master of Computer Applications (MCA)",
    school: "Dr. B. R. Ambedkar Bihar University",
    note: "85% · 2022",
  },
  certifications: [
    { name: "React — Namaste React", href: "https://namastedev.com/ashutosh_dev/certificates/namaste-react" },
    { name: "JavaScript — Namaste JavaScript", href: "https://namastedev.com/ashutosh_dev/certificates/namaste-javascript" },
    { name: "Node.js — Namaste Node.js", href: "https://namastedev.com/ashutosh_dev/certificates/namaste-node" },
    { name: "Oracle Cloud Infrastructure 2025 AI Foundations Associate", href: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=34B5601BA063D644F8FFE981456EACA756FEAFB62BDD90A17E318A7A1C8C7632" },
    { name: "Hackathon Winner — Full Stack" },
  ],
};

export const learning = {
  summary:
    "Since 2024 I've kept a public learning streak — 47 practice repositories spanning frontend, backend, systems, and now LLM agents. Courses get consumed, then rebuilt from scratch; every repo is a lesson published instead of a bookmark saved.",
  stats: [
    { value: "47+", label: "practice repositories" },
    { value: "10+", label: "tracks explored" },
    { value: "5+", label: "languages" },
    { value: "2+ yrs", label: "of consistent practice" },
  ] as Stat[],
  now: ["MERN full-stack rebuilds", "Python", "Shell & Linux", "LLM agents · LangGraph"],
  tracks: [
    {
      period: "2026",
      title: "LLM agents & orchestration",
      note: "Production-style agents with LangChain and LangGraph in TypeScript — tools, state machines, human-in-the-loop.",
      status: "active",
    },
    {
      period: "2026",
      title: "Python & systems",
      note: "Python crash course, Linux from scratch guide, and shell scripting — going below the app layer.",
    },
    {
      period: "2025",
      title: "C# & Java",
      note: "Enterprise-language deep dives with practice code and experiments, alongside TypeScript.",
    },
    {
      period: "2025",
      title: "Full-stack from scratch",
      note: "devTinder — a long-running practice product (auth, feeds, chat) rebuilt across iterations; leave-management system with approval workflows.",
    },
    {
      period: "2025",
      title: "JavaScript mastery",
      note: "40-day JavaScript challenge, DSA in JS, and logic-building problem sets.",
    },
    {
      period: "2024",
      title: "React & Next.js",
      note: "Namaste React deep-dive, Next.js course builds, and a music app end-to-end.",
    },
    {
      period: "2024",
      title: "Backend systems",
      note: "Node.js + Express + MongoDB from the ground up — complete auth systems, CRUD apps, background jobs.",
    },
    {
      period: "2024",
      title: "Foundations",
      note: "JavaScript series, GSAP animations, and frontend fundamentals before frameworks clicked.",
    },
  ] as LearningTrack[],
  featured: [
    {
      name: "SummarizeTube",
      desc: "AI YouTube summarizer — Next.js 14, Strapi, Shadcn UI, with OpenAI + LangChain pipelines.",
      href: "https://github.com/Ashutosh-7Singh/SummarizeTube",
      year: "2024",
    },
    {
      name: "Production AI Agents",
      desc: "LangChain + LangGraph agents written in TypeScript — tool use and orchestration patterns.",
      href: "https://github.com/Ashutosh-7Singh/Production-AI-Agents-with-JavaScript-LangChain-LangGraph",
      year: "2026",
    },
    {
      name: "MERN CRUD rebuild",
      desc: "Fresh full-stack CRUD practice on the MERN stack — MongoDB, Express, React, Node.",
      href: "https://github.com/Ashutosh-7Singh/MERN-Stack-CRUD-Application--01",
      year: "2026",
    },
  ] as FeaturedBuild[],
};