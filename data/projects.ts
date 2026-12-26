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
};

export const projects: Project[] = [
  {
    slug: "pai-hotels",
    name: "Pai Hotels",
    domain: "Hotel Industry",
    tagline: "Hotel booking & operations platform — map-powered search across web, mobile, and operator dashboards.",
    summary:
      "A full-stack platform for a hotel business: guests discover and book hotels through map-interactive search on web and mobile, while operators run content, media, and corporate workflows from a dedicated dashboard.",
    role: "Full-stack · platform engineering",
    timeline: "Product",
    stack: ["TypeScript", "Python", "React Native", "Interactive Maps", "Operator Dashboard", "REST APIs"],
    cover: ["#065f46", "#022c22"],
    monogram: "PH",
    problem:
      "Guests needed a fast, map-first way to find and book hotels across locations, while hotel operators juggled content, media, and corporate bookings across disconnected tools.",
    solution:
      "One platform, three clients: a map-interactive booking experience on web and mobile, and a modular operator dashboard sharing the same backend — so discovery, booking, and operations stay in sync.",
    built: [
      "Map-integrated hotel search UI on web and mobile with list + map views",
      "End-to-end booking and hotel-detail flows wired to the backend API",
      "Operator dashboard modules — content & media management, corporate bookings",
      "Multi-client architecture: one backend serving web, mobile, and dashboard surfaces",
    ],
    impact: [
      "Guests switch between map and list without losing context during discovery",
      "Operators manage content, media, and corporate channels from a single dashboard",
      "Shared API contracts keep web, mobile, and dashboard feature-parity",
    ],
    features: [
      { title: "Map-powered search", desc: "Interactive map + list search across both web and mobile clients." },
      { title: "Booking & guest flows", desc: "Discovery to confirmation in one continuous booking journey." },
      { title: "Operator dashboard", desc: "Content, media, and corporate modules for day-to-day hotel operations." },
      { title: "Multi-client architecture", desc: "One backend, three surfaces — web, mobile app, and dashboard." },
    ],
  },
  {
    slug: "supra-teletrack",
    name: "Supra Teletrack",
    domain: "IoT / Telematics",
    tagline: "SaaS vehicle telemetry suite — 1,000+ vehicles tracked near-real-time with geofencing and role-based dashboards.",
    summary:
      "A telematics platform for monitoring and managing live vehicle data at scale. A unified Next.js + TypeScript service with hybrid rendering serves role-based dashboards, MapmyIndia maps stream updates over WebSocket, and a React Native companion app keeps drivers connected on the road.",
    role: "Full-stack · real-time systems",
    timeline: "Product",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js Microservices",
      "WebSocket",
      "MapmyIndia APIs",
      "React Native",
      "MongoDB",
      "Redis",
      "Docker",
    ],
    cover: ["#b45309", "#451a03"],
    monogram: "ST",
    problem:
      "Operations teams needed a single, real-time view of 1,000+ vehicles — live location, trip history, and zones — with per-role access, low latency, and no polling.",
    solution:
      "A unified Next.js service with SSR/SSG/ISR per page type, Redis-backed state and MongoDB persistence, and WebSocket streams pushing MapmyIndia track updates — geofencing and active/idle analytics included. A React Native companion app mirrors live views for on-field users.",
    built: [
      "Unified Next.js + TypeScript service with hybrid rendering (SSR, SSG, ISR, CSR) tuned per page type",
      "Role-based React dashboards with Redux Toolkit + Redux-Persist for resilient multi-tenant sessions",
      "MapmyIndia integration with WebSocket updates — near-real-time tracking, geofencing, active/idle region analytics",
      "React Native companion app: live vehicle view, trip history screens",
      "Node.js microservices backend with Redis caching and Docker containerization",
    ],
    impact: [
      "1,000+ vehicles monitored near-real-time with low-latency WebSocket sync",
      "Dashboards update without polling, even under multi-tenant load",
      "Field and office teams share the same live data via web and mobile",
    ],
    features: [
      { title: "Live fleet view", desc: "1,000+ vehicles tracked near-real-time on MapmyIndia maps." },
      { title: "Geofencing", desc: "Zone rules with active/idle region analytics streamed over WebSocket." },
      { title: "Role-based dashboards", desc: "Multi-tenant sessions with Redux Toolkit + Redux-Persist." },
      { title: "Companion app", desc: "React Native mobile with trip history and live vehicle screens." },
    ],
  },
  {
    slug: "terra-grid",
    name: "TerraGrid",
    domain: "Geospatial",
    tagline: "Geospatial intelligence platform — LiDAR point-cloud and raster pipelines feeding 2D/3D visualisation across three production SPAs.",
    summary:
      "A geospatial platform that turns survey data into decision-ready insight: geospatial services process point clouds (LAS) and rasters (DSM), jobs stream live progress over WebSocket, and three production SPAs handle spatial analysis, platform management, and administration.",
    role: "Platform engineering · spatial pipelines",
    timeline: "Product · ongoing",
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Leaflet",
      "TiTiler",
      "Potree",
      "Python Services",
      "WebSocket",
      "Redux Toolkit",
      "Docker",
      "AWS S3",
    ],
    cover: ["#1e40af", "#172554"],
    monogram: "TG",
    problem:
      "Survey and spatial data followed a slow path: uploads, heavy processing, opaque progress, and no shared way to view 2D / 3D results across teams and organisations.",
    solution:
      "A processing pipeline (point-cloud and raster services) with real-time job feedback, plus three purpose-built SPAs — Spatial Engine for upload and visualisation, Platform Dashboard for projects and surveys, and an Admin Panel for IAM and organisations.",
    built: [
      "Geospatial services: LiDAR point-cloud (LAS) and raster (DSM) processors with a spatial analysis API",
      "Spatial Engine UI: upload wizard, live job progress, Leaflet + TiTiler map viewer, Potree 3D renderer",
      "Platform Dashboard: project management, survey form builder, timeline-compare mode",
      "Admin Panel: IAM, organisation management, OTP-gated authentication",
      "WebSocket streams for upload/processing/completion progress — no polling",
      "Vite production builds with code splitting and lazy loading; Dockerized deployment with AWS S3 assets",
    ],
    impact: [
      "Jobs report live progress end-to-end without polling",
      "2D and 3D views of the same dataset side by side for faster analysis",
      "3 production SPAs share one feature-module architecture with typed Redux slices",
    ],
    features: [
      { title: "Point-cloud & raster pipelines", desc: "LAS and DSM processing services with a spatial analysis API." },
      { title: "Live job progress", desc: "WebSocket streams replace polling for upload → process → complete." },
      { title: "2D / 3D visualisation", desc: "Leaflet + TiTiler map viewer alongside a Potree 3D renderer." },
      { title: "Multi-tenant platform", desc: "Projects, survey forms, and OTP-gated admin with IAM." },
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