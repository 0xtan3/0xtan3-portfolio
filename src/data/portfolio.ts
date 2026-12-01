export interface ProjectItem {
  id: string;
  name: string;
  badge: string;
  year: string;
  category: 'ai' | 'security' | 'company';
  tagline: string;
  description: string;
  architectureNote: string;
  codeTitle: string;
  codeLang: string;
  codeSnippet: string;
  cardPreview: string[];
  highlights: string[];
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  articleUrl?: string;
  linkLabel: string;
  primaryHref: string;
}

export interface ArticleItem {
  title: string;
  date: string;
  readTime: string;
  topic: string;
  excerpt: string;
  url: string;
}

export interface ExperienceStep {
  num: string;
  period: string;
  role: string;
  scope: string;
  description: string;
  current?: boolean;
}

export interface DomainCapability {
  id: string;
  num: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  bullets: string[];
  tag: string;
}

export interface SignalSpec {
  code: string;
  title: string;
  detail: string;
}

export interface StackLayer {
  layer: string;
  items: string;
}

export interface MobileServiceItem {
  id: string;
  num: string;
  badge: string;
  title: string;
  outcome: string;
  deliverables: string[];
  whatsappMessage: string;
  projectId?: string;
  externalUrl?: string;
  externalLabel?: string;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hi Akilesh, I came across your portfolio and would like to connect about building a solution together.';

export function buildWhatsAppUrl(text?: string) {
  const params = new URLSearchParams({
    phone: '918248320785',
    type: 'phone_number',
    app_absent: '0',
    text: text?.trim() || DEFAULT_WHATSAPP_MESSAGE,
  });
  return `https://api.whatsapp.com/send/?${params.toString()}`;
}

export const PROFILE = {
  name: 'Akilesh Jayaraman',
  firstName: 'AKILESH',
  lastName: 'JAYARAMAN',
  handle: '0xtan3',
  headline: 'Security AI systems, graph engines, and high-throughput detection tooling.',
  subheadline:
    'Engineering cybersecurity graphs and traversal algorithms, DevSecOps & detection infrastructure, and cloud systems at Tenazity.',
  location: 'Coimbatore, India',
  currentRole: 'DevSecOps Engineer',
  previousRole: 'SOC Analyst',
  companyRole: 'Founder @ Tenazity',
  email: 'akilesh@tenazity.com',
  whatsappDisplay: '+91 82483 20785',
  socials: {
    github: 'https://github.com/0xtan3',
    linkedin: 'https://linkedin.com/in/akilesh-jayaraman',
    medium: 'https://medium.com/@0xtan3',
    tenazity: 'https://tenazity.com',
    whatsapp: buildWhatsAppUrl(),
    email: 'mailto:akilesh@tenazity.com',
  },
};

export const SIGNAL_SPECS: SignalSpec[] = [
  {
    code: '01 · SECURITY AI',
    title: 'Agentic RAG & AI',
    detail: 'Graph-grounded retrieval & triage over cybersec telemetry',
  },
  {
    code: '02 · GRAPH SYSTEMS',
    title: 'Graph Architecture',
    detail: 'Attack graphs, entity resolution & blast-radius traversal',
  },
  {
    code: '03 · OPEN SOURCE',
    title: 'GoSigmaCH & Lockdown',
    detail: 'ClickHouse Sigma AST compiler (Go) & LUKS CLI (OCaml)',
  },
  {
    code: '04 · MY COMPANY',
    title: 'Tenazity',
    detail: 'Founder shipping SaaS MVPs, React/Next.js & AWS infra (IN ↔ NZ)',
  },
];

export const CAPABILITIES: DomainCapability[] = [
  {
    id: 'graphs',
    num: '01',
    shortLabel: 'Security Graphs',
    title: 'Graphs & Graph Algorithms',
    subtitle: 'Cybersecurity Graph R&D',
    summary:
      'Designing graph models and traversal algorithms tailored for cybersecurity domains — mapping lateral movement paths, resolving cross-layer identities, and quantifying blast radius.',
    bullets: [
      'Shortest attack-path discovery & weighted privilege escalation scoring',
      'Cross-domain entity resolution across identities, endpoints, and cloud edges',
      'Subgraph extraction feeding deterministic SOC detections and AI pipelines',
    ],
    tag: 'graph :: traversal',
  },
  {
    id: 'rag',
    num: '02',
    shortLabel: 'Security AI & RAG',
    title: 'Cybersecurity AI & Agentic RAG',
    subtitle: 'Telemetry Reasoning Systems',
    summary:
      'Architecting domain-specific retrieval and graph-enriched context pipelines that reason accurately over security logs, CVEs, and alerts without wasteful frontier-model token bloat.',
    bullets: [
      'Structured comprehension of security logs, CVEs, alerts, and incident timelines',
      'Dynamic retrieval routing over graph-linked security entities',
      'Built for enterprise accuracy and practical inference latency',
    ],
    tag: 'rag :: telemetry',
  },
  {
    id: 'siem',
    num: '03',
    shortLabel: 'SIEM & DARE',
    title: 'Compilers & Data Security',
    subtitle: 'GoSigmaCH & Lockdown v2',
    summary:
      'Zero-sidecar Go compilation pipelines turning Sigma detection rules into SIMD-accelerated ClickHouse SQL, alongside memory-safe OCaml tooling around Linux LUKS encryption.',
    bullets: [
      'GoSigmaCH: native internal/ast lexer, modifier expansion & ClickHouse SQL',
      'Handles temporal/event-count correlations, base64offset & windash rules',
      'Lockdown v2: LUKS data-at-rest CLI refactored cleanly in OCaml with dune/esy',
    ],
    tag: 'sigma -> clickhouse',
  },
  {
    id: 'tenazity',
    num: '04',
    shortLabel: 'Tenazity',
    title: 'Tenazity Engineering Company',
    subtitle: 'My Company · IN ↔ NZ',
    summary:
      'Founder and lead builder at Tenazity — partnering with teams across India and New Zealand to ship fast React/Next.js applications, SaaS platforms, and resilient AWS backends.',
    bullets: [
      'Full-stack Next.js, TypeScript, PostgreSQL & AWS cloud systems',
      'Fast iterative engineering sprints with live cloud staging',
      'Full company portfolio & case studies hosted at tenazity.com',
    ],
    tag: 'tenazity.com',
  },
];

export const MOBILE_SERVICES: MobileServiceItem[] = [
  {
    id: 'ai',
    num: '01',
    badge: 'Security AI & RAG',
    title: 'Custom Security AI & Triage Agents',
    outcome:
      'Private graph-grounded AI pipelines that turn logs, CVE feeds & security alerts into accurate triage verdicts.',
    deliverables: ['Agentic RAG Pipelines', 'SOC Triage Copilots', 'Low-Latency Routing'],
    whatsappMessage:
      'Hi Akilesh, I came across your portfolio and would like to connect about building a Security AI & Agentic RAG solution.',
  },
  {
    id: 'graphs',
    num: '02',
    badge: 'Graph Systems',
    title: 'Attack-Path & Security Graph Architecture',
    outcome:
      'Map IAM identities, cloud assets & workload edges to expose shortest breach paths and real blast radius.',
    deliverables: ['Attack-Path Traversal', 'Entity Resolution', 'Blast-Radius Scoring'],
    whatsappMessage:
      'Hi Akilesh, I came across your portfolio and would like to connect about building a Security Graph / Attack-Path solution.',
  },
  {
    id: 'devsecops',
    num: '03',
    badge: 'DevSecOps & SIEM',
    title: 'Detection Engineering & Infra Hardening',
    outcome:
      'High-speed Go/ClickHouse Sigma compilation, automated CI/CD hardening & encrypted Linux data protection.',
    deliverables: ['ClickHouse SIEM Compilers', 'CI/CD Security Gates', 'LUKS Volume Security'],
    whatsappMessage:
      'Hi Akilesh, I came across your portfolio and would like to connect about DevSecOps & SIEM engineering solutions.',
    projectId: 'gosigmach',
  },
  {
    id: 'tenazity',
    num: '04',
    badge: 'Tenazity Studio',
    title: 'SaaS, Web Apps & AWS Cloud Builds',
    outcome:
      'End-to-end product delivery in Next.js, TypeScript, PostgreSQL & AWS across India and New Zealand.',
    deliverables: ['Full-Stack SaaS MVPs', 'Next.js & TypeScript UI', 'AWS Cloud Backends'],
    whatsappMessage:
      'Hi Akilesh, I came across your portfolio and would like to connect about building a product or cloud solution with Tenazity.',
    projectId: 'tenazity',
    externalUrl: 'https://tenazity.com',
    externalLabel: 'tenazity.com',
  },
];

export const STACK_MATRIX: StackLayer[] = [
  {
    layer: 'Security AI & Graphs',
    items: 'Graph Algorithms · Agentic RAG · Entity Resolution · Python',
  },
  {
    layer: 'Detection & Data',
    items: 'Go · ClickHouse · Sigma AST · Correlation Rules · Log Pipelines',
  },
  {
    layer: 'Systems & Security',
    items: 'OCaml · Linux LUKS · DevSecOps · SOC Triage · CI/CD Hardening',
  },
  {
    layer: 'Web & Cloud (Tenazity)',
    items: 'TypeScript · React · Next.js · PostgreSQL · Docker · AWS',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gosigmach',
    name: 'GoSigmaCH',
    badge: 'SIEM Compiler',
    year: '2026',
    category: 'security',
    tagline: 'Native Sigma-to-ClickHouse SQL Compiler in Go',
    description:
      'Embeddable Go library and AST engine that compiles Sigma detection and correlation rules directly into ClickHouse-native SQL with SIMD multi-search and partition pruning — zero Python sidecar.',
    architectureNote:
      'Cleanly separates rule parsing (internal/ast), modifier expansion (fieldcond.go), logsource table routing (backend.go), and stateful correlations (correlation.go).',
    codeTitle: 'clickhouse/backend.go · compiled SQL',
    codeLang: 'sql',
    codeSnippet: `SELECT timestamp, CommandLine, User, Host
FROM events_windows_process
WHERE Channel = 'Security' AND EventID = 4688
  AND timestamp >= now() - INTERVAL 15 MINUTE
  AND multiSearchAnyCaseInsensitive(
        CommandLine,
        ['powershell.exe', 'cmd.exe', 'wscript.exe']
      ) > 0
LIMIT 1000`,
    cardPreview: [
      'rule.yml -> ast -> clickhouse.sql',
      'WHERE EventID = 4688',
      '  AND multiSearch(CommandLine) > 0',
    ],
    highlights: [
      'Zero-sidecar Go AST parser with logsource table routing',
      'Compiles temporal/event-count correlations, base64offset & windash',
      'SIMD ClickHouse functions tuned for high-volume log scans',
    ],
    tags: ['Go', 'ClickHouse', 'Sigma AST', 'SIEM'],
    repoUrl: 'https://github.com/0xtan3/GoSigmaCH',
    articleUrl:
      'https://medium.com/@0xtan3/gosigmach-teaching-sigma-to-speak-clickhouse-a4160cc3e163',
    linkLabel: '0xtan3/GoSigmaCH',
    primaryHref: 'https://github.com/0xtan3/GoSigmaCH',
  },
  {
    id: 'lockdown',
    name: 'Lockdown v2',
    badge: 'Data Security',
    year: '2024',
    category: 'security',
    tagline: 'LUKS Data-at-Rest & Database Volume Encryption',
    description:
      'Command-line data-at-rest encryption utility backed by Linux LUKS standards to protect sensitive files and database volumes — refactored cleanly from shell tooling into type-safe OCaml.',
    architectureNote:
      'Built with OCaml, dune, and esy to replace fragile v1 shell scripts with strict compile-time state checks around encrypted block device lifecycle operations.',
    codeTitle: 'run.sh · OCaml dune & esy toolchain',
    codeLang: 'bash',
    codeSnippet: `$ esy install
$ esy dune build
$ esy dune exec src/main.exe
# Encrypted storage-at-rest via Linux LUKS standards`,
    cardPreview: [
      '$ esy dune build && esy dune exec',
      'layer:  Linux LUKS disk encryption',
      'build:  Type-safe OCaml CLI workflow',
    ],
    highlights: [
      'Hardened disk & database volume encryption via Linux LUKS',
      'Migrated from shell v1.0 to OCaml (dune + esy) in v2.0',
      'Clean CLI ergonomics for safeguarding sensitive data at rest',
    ],
    tags: ['OCaml', 'LUKS', 'Linux', 'DARE'],
    repoUrl: 'https://github.com/0xtan3/Lockdown',
    articleUrl:
      'https://medium.com/@0xtan3/is-your-data-safe-introducing-a-solution-its-called-lockdown-a2052d47354a',
    linkLabel: '0xtan3/Lockdown',
    primaryHref: 'https://github.com/0xtan3/Lockdown',
  },
  {
    id: 'tenazity',
    name: 'Tenazity',
    badge: 'My Company',
    year: 'Live',
    category: 'company',
    tagline: 'Product & Cloud Engineering Company (India ↔ New Zealand)',
    description:
      'My software engineering company building fast web platforms, SaaS products, and AWS cloud backends for clients across New Zealand and India.',
    architectureNote:
      'Runs 4-week sprint delivery from interactive Figma prototypes through React/Next.js + PostgreSQL + AWS production deployments with 2-day live staging milestones.',
    codeTitle: 'tenazity.com · company profile',
    codeLang: 'yaml',
    codeSnippet: `company: Tenazity
website: https://tenazity.com
role: Founder & Lead Engineer
regions: India <-> New Zealand
focus: Product engineering, SaaS MVPs & AWS infrastructure`,
    cardPreview: [
      'company:  Tenazity (tenazity.com)',
      'focus:    SaaS · Web Apps · Cloud Infra',
      'regions:  India <-> New Zealand',
    ],
    highlights: [
      'Client production launches across New Zealand and India',
      'Full-stack architecture: Next.js, TypeScript, PostgreSQL & AWS',
      'End-to-end delivery from Figma systems to automated deployments',
    ],
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    liveUrl: 'https://tenazity.com',
    repoUrl: 'https://github.com/0xtan3/Tenazity_website',
    linkLabel: 'tenazity.com',
    primaryHref: 'https://tenazity.com',
  },
];

export const EXPERIENCE_STEPS: ExperienceStep[] = [
  {
    num: '01',
    period: 'Current',
    role: 'DevSecOps Engineer',
    scope: 'Cloud & AppSec',
    description:
      'Hardening CI/CD delivery pipelines, SIEM detection infrastructure, and cloud security posture across workloads.',
    current: true,
  },
  {
    num: '02',
    period: 'Previously',
    role: 'SOC Analyst',
    scope: 'Threat Operations',
    description:
      'Ran real-time threat monitoring, incident triage, log correlation, and detection tuning on live security telemetry.',
  },
  {
    num: '03',
    period: 'Core Focus',
    role: 'Security Graphs & AI',
    scope: 'Graph Algorithms · RAG',
    description:
      'Designing cybersecurity graph topologies, traversal algorithms, and domain-grounded RAG retrieval pipelines.',
  },
  {
    num: '04',
    period: 'My Company',
    role: 'Founder & Builder',
    scope: 'Tenazity',
    description:
      'Leading software and cloud engineering builds at Tenazity for SaaS and hospitality teams across India & New Zealand.',
  },
];

export const TOOLCHAIN = [
  'Go',
  'Python',
  'ClickHouse',
  'Graph Algorithms',
  'OCaml',
  'TypeScript',
  'Docker',
  'AWS',
];

export const ARTICLES: ArticleItem[] = [
  {
    title: 'GoSigmaCH: Teaching Sigma to Speak ClickHouse',
    date: 'Oct 18, 2026',
    readTime: '6 min read',
    topic: 'Detection Engineering',
    excerpt:
      'Compiling vendor-agnostic Sigma rules and multi-event correlations directly into ClickHouse-native SQL inside Go applications — without a Python sidecar.',
    url: 'https://medium.com/@0xtan3/gosigmach-teaching-sigma-to-speak-clickhouse-a4160cc3e163',
  },
  {
    title: 'From Static to Dynamic: How RAG Transforms AI Agents',
    date: 'Jun 6, 2025',
    readTime: '4 min read',
    topic: 'Agentic AI',
    excerpt:
      'Architecting dynamic retrieval modules, router agents, and real-time tool calling so LLM workflows move beyond static responses to context-aware decisions.',
    url: 'https://medium.com/@0xtan3/from-static-to-dynamic-how-rag-transforms-ai-agents-27b5ca0f512a',
  },
  {
    title: 'Is Your Data Safe? Introducing Lockdown',
    date: 'May 19, 2024',
    readTime: '4 min read',
    topic: 'Data Security',
    excerpt:
      'Protecting sensitive databases and personal files at rest using Linux Unified Key Setup (LUKS) behind an approachable command-line utility.',
    url: 'https://medium.com/@0xtan3/is-your-data-safe-introducing-a-solution-its-called-lockdown-a2052d47354a',
  },
];
