export type Stat = { value: string; label: string };
export type SkillGroup = { group: string; items: string[] };
export type Experience = { role: string; period: string; points: string[] };
export type LearningTrack = { period: string; title: string; note: string; status?: string };
export type FeaturedBuild = { name: string; desc: string; href: string; year: string };

export const site = {
  name: "Ashutosh Singh",
  firstName: "Ashutosh",
  role: "IoT & Full-Stack Developer",
  tagline:
    "I engineer production systems across hotel platforms, real-time telematics, and geospatial intelligence.",
  summary:
    "3.5+ years building scalable web applications, real-time telemetry dashboards, and distributed backend microservices. Deep in TypeScript, Node.js, and event-driven architecture — IoT ingestion over MQTT / AWS IoT Core, Apache Kafka streaming, WebSocket real-time systems, geospatial pipelines, and CI/CD at 80%+ coverage.",
  email: "1709ashutosh@gmail.com",
  phone: "+91 88043 75604",
  github: "https://github.com/Ashutosh-7Singh",
  linkedin: "https://www.linkedin.com/in/ashutosh-singh-0154ab243",
  location: "India",
  availability: "Open to IoT & full-stack opportunities",
  stats: [
    { value: "3.5+", label: "years building production systems" },
    { value: "1,000+", label: "connected vehicles tracked in real time" },
    { value: "4", label: "production product platforms" },
    { value: "80%+", label: "test coverage enforced via CI" },
  ] as Stat[],
  impact: [
    { value: "99.9%", label: "fleet platform uptime" },
    { value: "<200ms", label: "telemetry round-trip latency" },
    { value: "45%", label: "faster page loads" },
    { value: "60%", label: "faster geospatial pipelines" },
  ] as Stat[],
  marquee: [
    "TypeScript",
    "Node.js",
    "FastAPI",
    "Next.js",
    "React",
    "MQTT",
    "AWS IoT Core",
    "Apache Kafka",
    "WebSocket",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Docker",
    "GCP",
    "AWS",
    "Leaflet",
    "Turf.js",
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
        "Express.js",
        "NestJS",
        "TypeScript",
        "Python",
        "FastAPI",
        "REST APIs",
        "WebSockets",
        "Microservices",
        "Multi-Tenant",
        "OOP & SOLID",
      ],
    },
    {
      group: "IoT & Real-Time",
      items: ["MQTT", "mTLS", "AWS IoT Core", "CAN Bus Telemetry", "FOTA Upgrades", "VictoriaMetrics TSDB"],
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
        "TanStack (Router / Query)",
        "ECharts",
        "Recharts",
        "TailwindCSS",
        "Mantine UI",
        "Vite",
        "React Native",
      ],
    },
    {
      group: "Geospatial & Maps",
      items: ["Leaflet", "Turf.js", "TiTiler", "Potree", "GeoJSON", "PDAL", "GDAL", "Entwine", "Point Cloud (LAS/LAZ)", "Raster (COG)"],
    },
    {
      group: "Cloud & DevOps",
      items: ["GCP", "AWS (S3, IoT Core)", "Azure", "Docker", "GitHub Actions", "Azure DevOps", "CI/CD", "Celery", "SonarQube"],
    },
    {
      group: "Security",
      items: ["OAuth2", "JWT", "OWASP", "Firebase Admin", "mTLS"],
    },
    {
      group: "AI Tooling",
      items: ["Cursor", "GitHub Copilot", "Prompt Engineering", "LLM Integration"],
    },
  ] as SkillGroup[],
  experience: [
    {
      role: "Senior Technologist Consultant · IoT & Full Stack",
      period: "Nov 2023 — Present",
      points: [
        "Architected enterprise operations portals with Next.js, React, TypeScript, and Mantine UI, wired to Node.js microservices for real-time fleet operations and device management.",
        "Engineered live tracking dashboards with Leaflet, Turf.js, and ECharts — vehicle routes, geofence alerts, motor current, and battery state streamed over WebSockets.",
        "Built IoT ingestion microservices in Node.js / TypeScript over MQTT (AWS IoT Core), decoupled through Apache Kafka event streaming for 1,000+ connected vehicles.",
        "Designed optimized MongoDB schemas with compound indexes and Redis write-throttling caches to eliminate bottlenecks under continuous high-frequency data streams.",
        "Engineered an mTLS Kafka bridge streaming live CAN telemetry to external OEM partner brokers and an internal VictoriaMetrics TSDB.",
        "Delivered a FOTA dual-firmware pipeline with SHA-256 / MD5 checksum verification and graduated percentile rollouts (5% → 100%).",
        "Built real-time spatial evaluation with Turf.js — polygonal geofences and off-hours time-fences, Redis deduplication, Firebase FCM alert dispatch, and remote immobilization with immutable audit trails.",
        "Shipped an Express API gateway with Firebase Admin token validation and a transparent 401 token-refresh interceptor.",
      ],
    },
    {
      role: "Full Stack Developer",
      period: "Jan 2023 — Oct 2023",
      points: [
        "Developed responsive SPAs using React.js, TypeScript, and TailwindCSS, managing complex state with Redux Toolkit and Context API for smooth CRUD workflows.",
        "Designed backend REST APIs in Node.js and Express.js with MongoDB and PostgreSQL; implemented JWT authentication, custom middleware, and optimized bundle loading.",
      ],
    },
  ] as Experience[],
  education: {
    degree: "Master of Computer Applications (MCA)",
    school: "Dr. B. R. Ambedkar Bihar University",
    note: "First Class with Distinction (85%) · 2020–2022",
  },
  certifications: [
    { name: "Hackathon Winner — Full Stack Developer", href: "https://drive.google.com/file/d/1lk8YOdPEPQcvxoOrfDh3VxJpC_efSo2U/view?usp=drive_link" },
    { name: "React — Namaste React", href: "https://namastedev.com/ashutosh_dev/certificates/namaste-react" },
    { name: "JavaScript — Namaste JavaScript", href: "https://namastedev.com/ashutosh_dev/certificates/namaste-javascript" },
    { name: "Node.js — Namaste Node.js", href: "https://namastedev.com/ashutosh_dev/certificates/namaste-node" },
    { name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", href: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=34B5601BA063D644F8FFE981456EACA756FEAFB62BDD90A17E318A7A1C8C7632" },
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
  now: ["MERN full-stack rebuilds", "Python", "DevOps · Docker · CI/CD", "LLM agents · LangGraph"],
  tracks: [
    {
      period: "2026",
      title: "LLM agents & orchestration",
      note: "Production-style agents with LangChain and LangGraph in TypeScript — tools, state machines, human-in-the-loop.",
      status: "active",
    },
    {
      period: "2026",
      title: "DevOps & infrastructure",
      note: "Just started — AWS (IAM, EC2), Docker containers, and CI/CD practice from the ground up.",
      status: "new",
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