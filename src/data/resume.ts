// Single source of truth for all portfolio content.
// Everything here is taken from the resume — edit this file to update the site.

export const profile = {
  name: "Aaron Chung",
  firstName: "Aaron",
  lastName: "Chung",
  title: "Staff Software Engineer",
  location: "Dacula, GA",
  email: "awchung369@outlook.com",
  roles: [
    "AI platforms",
    "real-time data systems",
    "event-driven architectures",
    "full-stack products",
    "systems used by millions",
  ],
  summary:
    "Staff Software Engineer with 10+ years of experience building and scaling mission-critical systems across fintech, healthcare, and global commerce. Product-minded engineer who thrives in ambiguous, high-stakes environments — owning complex systems end-to-end and turning hard problems into reliable, scalable solutions.",
  education: {
    school: "Santa Clara University",
    location: "Santa Clara, CA",
    degree: "B.S. Computer Science",
    period: "2011 – 2015",
  },
};

export type Stat = { label: string; value?: number; suffix?: string; text?: string };

export const stats: Stat[] = [
  { value: 10, suffix: "+", label: "Years engineering" },
  { value: 3, label: "Industries — fintech, health, commerce" },
  { value: 50, suffix: "+", label: "Technologies across the stack" },
  { text: "Millions", label: "Of users on platforms I've built" },
];

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  start: number; // fractional year, used by D3 charts
  end: number;
  domain: string;
  color: string;
  headline: string;
  highlights: { title: string; body: string }[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    id: "shopify",
    company: "Shopify",
    role: "Staff Software Engineer",
    period: "Jun 2023 — Present",
    start: 2023.42,
    end: 2027.0,
    domain: "AI · Commerce",
    color: "#7cf7d4",
    headline:
      "Led development of Shopify Magic — AI-powered, full-stack commerce features that boost merchant productivity, content creation, and operational efficiency.",
    highlights: [
      {
        title: "AI platform services",
        body: "Architected AI-powered platform services in Java, Go, Ruby and Node.js, orchestrating intelligent workflows across Shopify's multi-tenant ecosystem.",
      },
      {
        title: "Batch + real-time data pipelines",
        body: "Built ETL/ELT and near real-time pipelines with Python, SQL, BigQuery, S3, Kafka and Pub/Sub to power feature generation and AI model inputs.",
      },
      {
        title: "Feature engineering",
        body: "Transformed raw commerce data into structured signals for recommendation, classification, and content generation services.",
      },
      {
        title: "APIs for AI workflows",
        body: "Designed scalable GraphQL and REST APIs for product generation, catalog enrichment, merchant insights, and workflow automation.",
      },
      {
        title: "Merchant-facing apps",
        body: "Shipped React / Next.js / Tailwind applications integrating AI-generated output directly into core commerce workflows.",
      },
      {
        title: "Reliability & safe rollout",
        body: "Redis-backed async job frameworks, data-quality monitoring, Datadog/Grafana observability, feature flags, A/B pipelines and GitHub Actions CI/CD.",
      },
      {
        title: "Technical leadership",
        body: "Influenced Kubernetes microservice architecture, partnered with Data Science on inference performance, and mentored engineers on AI integration patterns.",
      },
    ],
    stack: ["Go", "Java", "Ruby", "Node.js", "Python", "BigQuery", "Kafka", "Pub/Sub", "GraphQL", "React", "Next.js", "Redis", "Kubernetes"],
  },
  {
    id: "teladoc",
    company: "Teladoc Health",
    role: "Senior Software Engineer",
    period: "Jan 2020 — May 2023",
    start: 2020.0,
    end: 2023.42,
    domain: "Healthcare",
    color: "#a78bfa",
    headline:
      "Led intelligent, data-driven healthcare platforms enabling virtual care, real-time analytics, and clinical decision support for millions of patients and providers.",
    highlights: [
      {
        title: "Telehealth at national scale",
        body: "Delivered full-stack apps in Angular (TypeScript), C# .NET Core and Spring Boot powering virtual visits, scheduling, care coordination, and patient engagement.",
      },
      {
        title: "Real-time clinical systems",
        body: "Secure REST APIs and WebSocket + Kafka streaming pipelines for live patient status, provider availability, and clinical events.",
      },
      {
        title: "D3.js analytics dashboards",
        body: "Built interactive D3 visualizations and reusable chart modules so providers and ops teams could read patient metrics, utilization, and care performance.",
      },
      {
        title: "Data & predictive workflows",
        body: "Healthcare data pipelines across PostgreSQL, DynamoDB and MongoDB; predictive workflows with Python, Pandas and ElasticSearch.",
      },
      {
        title: "Cloud scale through COVID-19",
        body: "Led Azure deployments on Docker and Kubernetes, improving scalability and disaster-recovery readiness during pandemic demand surges.",
      },
      {
        title: "HIPAA-grade security",
        body: "Encryption, audit logging and role-based access control for regulatory compliance; contributed to the Teladoc + Livongo post-merger platform integration.",
      },
    ],
    stack: ["Angular", "TypeScript", "C# .NET", "Spring Boot", "Python", "FastAPI", "D3.js", "Kafka", "WebSocket", "Azure", "Kubernetes", "MongoDB"],
  },
  {
    id: "robinhood",
    company: "Robinhood",
    role: "Software Engineer",
    period: "Jan 2017 — Dec 2019",
    start: 2017.0,
    end: 2020.0,
    domain: "Fintech",
    color: "#fbbf24",
    headline:
      "Built full-stack, customer-facing trading systems supporting order placement, execution, and real-time portfolio updates for millions of users.",
    highlights: [
      {
        title: "Trading under volatility",
        body: "Go microservices and REST APIs powering high-performance React/Redux experiences during extreme market volatility.",
      },
      {
        title: "Event-driven market data",
        body: "Kafka + WebSocket architectures processing real-time market data and account activity into responsive, data-rich UIs.",
      },
      {
        title: "Intelligent signals",
        body: "Data-driven features with ElasticSearch and Python, enriching trading workflows with automated signals, alerts, and analytics.",
      },
      {
        title: "Correctness by design",
        body: "Idempotency, retry logic and failure isolation across critical AWS microservices; data quality and auditability across PostgreSQL and Redis.",
      },
    ],
    stack: ["Python", "Django", "Go", "Java", "React", "Redux", "Kafka", "WebSocket", "ElasticSearch", "PostgreSQL", "Redis", "AWS"],
  },
];

export const expertise = [
  {
    title: "AI Platform Engineering",
    body: "Orchestration services, feature pipelines and inference-ready data that put AI into real product workflows.",
    icon: "sparkles",
  },
  {
    title: "Real-time & Event-Driven",
    body: "Kafka, Pub/Sub and WebSocket systems that keep trading, clinical and commerce UIs live.",
    icon: "zap",
  },
  {
    title: "Data Pipelines at Scale",
    body: "Batch and streaming ETL/ELT, data modeling, validation and lineage on BigQuery and PostgreSQL.",
    icon: "database",
  },
  {
    title: "Full-Stack Product",
    body: "React, Next.js and Angular frontends — including D3 dashboards — backed by GraphQL and REST APIs.",
    icon: "layers",
  },
  {
    title: "Reliability & Observability",
    body: "Idempotency, retries, failure isolation, tracing and dashboards with Datadog and Grafana.",
    icon: "activity",
  },
  {
    title: "Security & Compliance",
    body: "HIPAA-compliant systems with encryption, audit logging and role-based access control.",
    icon: "shield",
  },
] as const;

export const skillGroups: { group: string; color: string; items: string[] }[] = [
  { group: "Languages", color: "#7cf7d4", items: ["Go", "Java", "Python", "TypeScript", "Swift", "Kotlin", "Ruby", "C#", "PHP", "C/C++"] },
  { group: "Backend", color: "#60a5fa", items: ["Node.js", "Express", "Nest.js", "Spring Boot", "Django", "Flask", "FastAPI", "Gin", "Rails", "Laravel"] },
  { group: "Frontend", color: "#f472b6", items: ["React", "Next.js", "Angular", "Vue.js", "Material UI", "Tailwind CSS", "D3.js", "Redux", "React Query"] },
  { group: "Data", color: "#fbbf24", items: ["PostgreSQL", "MongoDB", "MySQL", "DynamoDB", "Firestore", "BigQuery", "Redis", "ElasticSearch", "Kafka"] },
  { group: "Cloud & DevOps", color: "#a78bfa", items: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Datadog", "Grafana"] },
  { group: "Protocols", color: "#fb7185", items: ["REST", "GraphQL", "gRPC", "WebSocket"] },
];

// Which technologies were used at which company — drives the D3 "stack evolution" chart.
export const stackTimeline: { tech: string; companies: string[] }[] = [
  { tech: "Python", companies: ["robinhood", "teladoc", "shopify"] },
  { tech: "Java", companies: ["robinhood", "teladoc", "shopify"] },
  { tech: "Kafka", companies: ["robinhood", "teladoc", "shopify"] },
  { tech: "PostgreSQL", companies: ["robinhood", "teladoc", "shopify"] },
  { tech: "React", companies: ["robinhood", "teladoc", "shopify"] },
  { tech: "Go", companies: ["robinhood", "shopify"] },
  { tech: "Redis", companies: ["robinhood", "shopify"] },
  { tech: "WebSocket", companies: ["robinhood", "teladoc"] },
  { tech: "ElasticSearch", companies: ["robinhood", "teladoc"] },
  { tech: "Docker", companies: ["robinhood", "teladoc"] },
  { tech: "Kubernetes", companies: ["teladoc", "shopify"] },
  { tech: "Datadog / Grafana", companies: ["teladoc", "shopify"] },
  { tech: "TypeScript / Angular", companies: ["teladoc"] },
  { tech: "D3.js", companies: ["teladoc"] },
  { tech: "C# / .NET", companies: ["teladoc"] },
  { tech: "GraphQL", companies: ["shopify"] },
  { tech: "BigQuery", companies: ["shopify"] },
  { tech: "Ruby", companies: ["shopify"] },
];
