export type Project = {
  slug: string;
  name: string;
  domain: string;
  tagline: string;
  summary: string;
  role: string;
  timeline: string;
  stack: string[];
  cover: [string, string];
  monogram: string;
  problem: string;
  solution: string;
  built: string[];
  impact: string[];
  features: { title: string; desc: string }[];
  architecture?: boolean;
};

export const projects: Project[] = [
  {
    slug: "pai-hotels",
    name: "Pai Hotels",
    domain: "Hotel Industry",
    tagline: "Complete hotel commerce platform for Pai Group of Hotels — 11 FastAPI microservices, Razorpay payments, WhatsApp OTP, and Kafka event-driven checkout.",
    summary:
      "A complete hotel booking and operations platform for Pai Group of Hotels (Bangalore, Mysore, Hubli, Tirupati): guests book stays, dine, reserve banquet halls, and send e-invitations while operators run properties from a dashboard. Built backend-led — eleven FastAPI microservices, an event-driven core on Apache Kafka with a transactional outbox, Razorpay payment capture, and WhatsApp-OTP-first auth — fronted by a gateway + BFF edge tier and integrated with the paihotels.com domains.",
    role: "Backend-led · full platform engineering",
    timeline: "Product · paihotels.com",
    stack: [
      "FastAPI",
      "Apache Kafka",
      "Razorpay",
      "WhatsApp OTP",
      "MongoDB",
      "Redis",
      "BFF / API Gateway",
      "Next.js",
      "TypeScript",
      "React Native",
      "Firebase",
      "Docker",
    ],
    cover: ["#065f46", "#022c22"],
    monogram: "PH",
    problem:
      "A 50-year hotel group spanning four cities still operated on separate booking engines and paper-driven operations. Guests needed one flow — search, book, pay, dine, celebrate — and operators needed a single system of record across every property.",
    solution:
      "A greenfield event-driven platform: eleven domain services own their data, Kafka carries a normative event contract with a transactional outbox, a gateway + BFF shields services from clients, and Razorpay + WhatsApp OTP handle the money and the login.",
    built: [
      "11 FastAPI domain services, each with its own database: identity & tenancy, catalog & search, inventory & pricing, commerce, billing & loyalty, engagement, dashboard, party-booking engine, invite designer — plus Pai Mitra, a chat / voice AI assistant service",
      "Event-driven backbone on Apache Kafka — normative event contract (payment.captured.v1, reservation.confirmed.v1) with a transactional outbox and correlation / causation / trace IDs",
      "Edge tier: reverse-proxy gateway plus a BFF aggregation API — the browser never talks to service ports",
      "Razorpay payments end-to-end — per-hotel OAuth tokens, backend gateway order IDs, signature-verified capture",
      "WhatsApp-OTP-first login with email-OTP fallback and Google OAuth (Firebase)",
      "Commerce chains: stays with rate plans / add-ons / occupancies, party & banquet-hall booking, dining reservations, billing & loyalty",
      "Multi-client frontends: Next.js web wired through BFF routes, React Native mobile (bookings, dining, hall wizard, payments), operator dashboard, and an e-invitation designer with WhatsApp share",
    ],
    impact: [
      "One stack serving a hotel group across Bangalore, Mysore, Hubli, and Tirupati",
      "Checkout verified end-to-end: order → Razorpay capture → outbox event → domain state machines",
      "Every client speaks one contract through the BFF — web, mobile, dashboard, invitations",
    ],
    features: [
      { title: "Razorpay checkout", desc: "Per-hotel OAuth tokens, gateway order IDs, signature-verified capture." },
      { title: "WhatsApp-first auth", desc: "OTP delivered over WhatsApp, with email fallback and Google OAuth." },
      { title: "Event-driven commerce", desc: "Kafka event contract with transactional outbox across 11 services." },
      { title: "Every surface covered", desc: "Web, mobile, dashboard, invitations — plus a chat & voice assistant." },
    ],
  },
  {
    slug: "supra-teletrack",
    name: "Supra Teletrack",
    domain: "IoT / Telematics",
    tagline: "SaaS connected-vehicle telematics & fleet platform — MQTT → Kafka ingestion for 1,000+ vehicles, geofencing, FOTA, and live 60fps dashboards.",
    summary:
      "An end-to-end fleet operations platform tracking 1,000+ connected vehicles: MQTT ingestion on AWS IoT Core decoupled through Apache Kafka, live geospatial dashboards over WebSockets, FOTA firmware rollouts, and a React Native companion app.",
    role: "Backend-led · IoT architecture & real-time systems",
    timeline: "Product",
    stack: [
      "Node.js",
      "TypeScript",
      "MQTT · AWS IoT Core",
      "Apache Kafka",
      "Redis Pub/Sub",
      "VictoriaMetrics TSDB",
      "WebSocket",
      "Next.js",
      "Mantine UI",
      "Redux Toolkit",
      "Kubernetes",
      "JITP Provisioning",
      "Leaflet · Turf.js",
      "ECharts",
      "React Native",
      "MongoDB",
      "Firebase FCM",
      "Docker",
    ],
    cover: ["#b45309", "#451a03"],
    monogram: "ST",
    architecture: true,
    problem:
      "Operations teams needed a single, real-time view of 1,000+ vehicles — live location, geofences, diagnostics, and firmware state — with per-role access, low latency, and no polled updates.",
    solution:
      "A distributed pipeline: vehicles stream CAN telemetry over MQTT into AWS IoT Core, decoupled through Apache Kafka, with an mTLS bridge to OEM partner brokers. Dashboards consume WebSocket streams with write-throttled MongoDB persistence and Redis caching, backed by ECharts visualizers and a React Native companion app.",
    built: [
      "16-microservice Node.js backend (Turborepo workspace): live-data, data-processing, storage, auth, user, device, provisioning, email, cloud-messaging, image-upload, mobile, dashboard-analytics, gcp-storage, api-gateway, ict-fota, ict-dashboard — per the Claysol discovery architecture",
      "JITP provisioning on AWS IoT Core — CA-signed X.509 certificates, CRM device validation, certificate revocation + forced disconnect on deny",
      "Real-time path as designed: MQTT wildcard topics (devices/+/telemetry) → Live Data Service → Kafka → Mobile App Service → Redis Pub/Sub → horizontally-scaled WebSocket servers → app",
      "ETL (Approach 2): scheduled jobs analyze VictoriaMetrics into Redis for dashboards; raw data archived to S3 as Parquet daily",
      "IoT ingestion microservices in Node.js / TypeScript over MQTT (AWS IoT Core), decoupled via Apache Kafka streaming for 1,000+ connected vehicles",
      "mTLS Kafka bridge streaming live CAN telemetry to external OEM partner brokers and an internal VictoriaMetrics TSDB",
      "FOTA dual-firmware canary rollouts — SHA-256 / MD5 verification, deviceId hashing, graduated 5% → 100% percentile deployment",
      "Turf.js spatial engine — polygonal geofences + off-hours time-fences, Redis 30-minute deduplication, Firebase FCM dispatch",
      "Remote immobilization controls with immutable audit trails; zero-touch provisioning and 15-day silence detection cron jobs",
      "Role-based Next.js dashboards with Redux Toolkit, ECharts telemetry visualizers, curated 60fps rendering, and bulk Excel (XLSX) device onboarding",
      "Express API gateway with Firebase Admin token validation and a transparent client-side 401 token-refresh interceptor",
      "React Native companion app: live vehicle view and trip history screens",
    ],
    impact: [
      "1,000+ vehicles streaming high-frequency telemetry with 99.9% platform uptime",
      "Sub-200ms telemetry round-trip latency via write-throttled MongoDB persistence and Redis caching",
      "Geofence alert storms eliminated with Redis 30-minute deduplication before FCM dispatch",
      "Canary FOTA rollouts shipped safely from 5% to 100% of the fleet",
      "PaaS per-customer platform decision — dedicated infrastructure per tenant, custom subscriptions and billing",
    ],
    features: [
      { title: "MQTT → Kafka ingestion", desc: "AWS IoT Core ingestion decoupled through Kafka for 1,000+ connected vehicles." },
      { title: "Geofencing & time-fences", desc: "Turf.js spatial evaluation with off-hours rules and Redis-powered alert dedup." },
      { title: "FOTA canary rollouts", desc: "Dual-firmware deployment with checksums and graduated percentile rollouts." },
      { title: "Live fleet dashboards", desc: "ECharts telemetry visualizers with curated 60fps rendering and bulk onboarding." },
      { title: "16-service architecture", desc: "Microservices + JITP provisioning, ETL to Redis and Parquet, K8s manifests." },
    ],
  },
  {
    slug: "terra-grid",
    name: "TigerMaps (TerraGrid)",
    domain: "Geospatial",
    tagline: "Multi-tenant geospatial intelligence platform — FastAPI microservices, Celery pipelines, and 2D/3D visualisation across three production SPAs.",
    summary:
      "A multi-tenant SaaS geospatial platform behind tigermaps.in: three decoupled FastAPI microservices, Celery-powered processing pipelines for point cloud, raster, vector, and 3D mesh data, and three production React SPAs for spatial analysis, platform management, and administration.",
    role: "Platform engineering · geospatial & distributed systems",
    timeline: "Product · ongoing",
    stack: [
      "FastAPI",
      "Celery",
      "React.js",
      "TypeScript",
      "MongoDB",
      "Redis",
      "AWS S3",
      "PDAL",
      "GDAL",
      "Entwine",
      "TiTiler",
      "Leaflet",
      "Potree",
      "JWT · RBAC",
      "Docker",
    ],
    cover: ["#1e40af", "#172554"],
    monogram: "TG",
    problem:
      "Survey and spatial data followed a slow, fragmented path: uploads, heavy processing, opaque progress, and no shared multi-tenant way to view 2D / 3D results across teams and organisations.",
    solution:
      "A multi-tenant geospatial platform: three decoupled FastAPI microservices (Control Plane, Business Platform, Spatial Engine) secured with JWT + RBAC, automated pipelines translating raw formats into cloud-native deliverables, Celery workers with crash recovery, and real-time job feedback over WebSocket.",
    built: [
      "Three decoupled FastAPI microservices — Control Plane (org lifecycle), Business Platform (projects, survey forms, field assignments), Spatial Engine (ingestion & processing) — secured with JWT + RBAC",
      "End-to-end pipelines: LAS/LAZ → COPC + EPT (PDAL / Entwine), GeoTIFF → COG + hillshade / slope derivatives (GDAL), SHP/KML/DXF → GeoJSON + PMTiles, OBJ → GLB",
      "Multi-tenant isolation: dedicated MongoDB namespaces, scoped AWS S3 paths, independent IAM roles — zero cross-tenant data leakage",
      "Distributed Celery workers with per-type queues and automated crash recovery (Redis SCAN re-queues stuck jobs on startup)",
      "Chunked point-cloud controller for 2GB+ datasets — 1GB sub-jobs merged into unified COPC/EPT with Entwine memory capped at 1.5GB",
      "DatasetClassifier with file-extension confidence scoring and shadow-mode validation logging before enabling overrides",
      "Three production SPAs — Spatial Engine (upload wizard, Leaflet + TiTiler viewer, embedded Potree 3D), Platform Dashboard (timeline-compare mode), Admin Panel",
    ],
    impact: [
      "60% faster pipeline turnaround via distributed Celery queues and chunked ingestion",
      "Stable ingestion of 2GB+ point-cloud datasets on memory-capped processing",
      "Zero cross-tenant data leakage across multiple organisations",
      "Serves the live tigermaps.in platform with per-organisation isolation",
    ],
    features: [
      { title: "Multi-tenant SaaS", desc: "Isolated MongoDB namespaces, S3 scopes, and IAM roles per organisation." },
      { title: "Four pipeline families", desc: "Point cloud, raster, vector, and 3D mesh — COPC, COG, PMTiles, GLB." },
      { title: "Self-healing workers", desc: "Celery queues with crash recovery and automatic re-queueing." },
      { title: "2D / 3D visualisation", desc: "Leaflet + TiTiler map viewer beside an embedded Potree 3D renderer." },
    ],
  },
  {
    slug: "skillviz",
    name: "SkillViz",
    domain: "Skills & Talent Platform",
    tagline: "Skills & competency management with one-click PDF resumes — user and admin dashboards, skills analytics, and org hierarchy.",
    summary:
      "A skills and talent platform where employees maintain a living profile — skills, certifications, education, experience — and generate structured PDF resumes instantly. Admins manage users and access, search the workforce, and review skills distribution across the organisation.",
    role: "Full-stack · dashboard & document engineering",
    timeline: "Product",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "TailwindCSS",
      "Radar & Pie Charts",
      "PDF Generation (jsPDF)",
      "Node.js Microservices",
      "JWT Auth",
      "MongoDB",
    ],
    cover: ["#6d28d9", "#2e1065"],
    monogram: "SV",
    problem:
      "Employee skills, certifications, and experience were scattered across forms and files, resumes were hand-built per application, and admins had no fast way to search the workforce by skill.",
    solution:
      "One self-service profile per employee with structured CV generation — plus an admin console with user/access management, global search, and skills-distribution analytics, served by a small microservice backend.",
    built: [
      "User portal: skills, certifications, education, and experience CRUD with update flows and validation",
      "One-click CV builder — structured resume pages with client-side PDF export (jsPDF, html2pdf, auto-tables)",
      "Admin console: user management, access control, global search with detail modal, resume browsing",
      "Skills analytics: distribution dashboards with radar and pie visualizations, per user and organisation-wide",
      "Org hierarchy component for reporting lines",
      "Microservices backend: auth, user, and admin services over a shared MongoDB data layer",
      "Role-gated routing with login, reset-password, and per-role dashboards",
    ],
    impact: [
      "Employees maintain one living profile and generate resumes in one click",
      "Admins search and review candidate skills and resumes without file hunting",
      "Skills distribution visible per user and across the organisation",
    ],
    features: [
      { title: "Self-service profile", desc: "Skills, certifications, education, and experience in one place." },
      { title: "One-click PDF resume", desc: "Structured CV pages exported to PDF right in the browser." },
      { title: "Admin search & access", desc: "User management, access control, and workforce search." },
      { title: "Skills analytics", desc: "Radar and pie distribution charts per user and org-wide." },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function nextProject(slug: string): Project {
  const idx = projects.findIndex((p) => p.slug === slug);
  return projects[(idx + 1) % projects.length];
}