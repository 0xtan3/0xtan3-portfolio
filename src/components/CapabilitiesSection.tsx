import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ExternalLink, Terminal } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CAPABILITIES,
  MOBILE_SERVICES,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolio';
import { WhatsAppIcon } from './TechIcons';
import { StickyScrollReveal } from './ui/StickyScrollReveal';
import { DirectionalSlide } from './ui/DirectionalSlide';

interface CapabilitiesSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const TELEMETRY_MODES = [
  {
    id: 'log',
    label: 'Log Triage',
    input: 'EventID=4688 proc="powershell.exe" parent="w3wp.exe" flags="-EncodedCommand"',
    entities: ['host:web-prod-02', 'proc:powershell.exe', 'mitre:T1059.001'],
    verdict: 'Webshell spawn chain correlated via parent-child process edge; isolate host edge & revoke token.',
  },
  {
    id: 'cve',
    label: 'CVE Context',
    input: 'CVE-2024-XXXX on ingress-nginx pod -> reachable from external ALB on :443',
    entities: ['pkg:ingress-nginx', 'exposure:internet', 'edge:CAN_REACH->db'],
    verdict: 'Critical exploitability confirmed via reachability subgraph; suppress 14 non-reachable dep alerts.',
  },
  {
    id: 'iam',
    label: 'IAM Path',
    input: 'sts:AssumeRole chain ci-runner -> prod-deploy-role -> kms:Decrypt',
    entities: ['principal:ci-runner', 'role:prod-deploy', 'asset:kms-prod'],
    verdict: '2-hop cross-account privilege path flagged with wildcard Resource policy boundary.',
  },
] as const;

type GraphNodeId = 'waf' | 'api' | 'auth' | 'iam' | 'db' | 'kms';

interface GraphNode {
  id: GraphNodeId;
  label: string;
  tier: string;
  x: number;
  y: number;
  downstream: GraphNodeId[];
  edgeNote: string;
}

const GRAPH_NODES: GraphNode[] = [
  { id: 'waf', label: 'edge-ingress', tier: 'Public', x: 64, y: 126, downstream: ['api'], edgeNote: 'HTTPS :443 ingress traffic' },
  { id: 'api', label: 'api-gateway', tier: 'Compute', x: 184, y: 66, downstream: ['auth', 'db'], edgeNote: 'Forwards unvalidated JWT header' },
  { id: 'auth', label: 'svc-worker', tier: 'Workload', x: 184, y: 186, downstream: ['iam'], edgeNote: 'Exposes instance metadata proxy' },
  { id: 'iam', label: 'role-admin', tier: 'Identity', x: 316, y: 186, downstream: ['kms', 'db'], edgeNote: 'ASSUMES_ROLE -> overly broad KMS/DB policy' },
  { id: 'db', label: 'clickhouse-sec', tier: 'Data', x: 316, y: 66, downstream: ['kms'], edgeNote: 'Telemetry store with encrypted snapshots' },
  { id: 'kms', label: 'crown-kms', tier: 'Crown Jewel', x: 434, y: 126, downstream: [], edgeNote: 'Target master encryption keyring' },
];

const GRAPH_EDGES: Array<[GraphNodeId, GraphNodeId, string, number, number]> = [
  ['waf', 'api', 'HTTP', 0, -8],
  ['api', 'db', 'SQL', 0, -8],
  ['api', 'auth', 'RPC', -18, 6],
  ['auth', 'iam', 'STS', 0, -8],
  ['iam', 'kms', 'POLICY', 0, 12],
  ['iam', 'db', 'READ', 20, 6],
  ['db', 'kms', 'KEY', 0, -8],
];

function SecurityRagStage() {
  const [modeIdx, setModeIdx] = useState(0);
  const active = TELEMETRY_MODES[modeIdx];

  return (
    <div className="flex h-full flex-col justify-between p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[#9da399]">
          Sample Telemetry Scenario
        </span>
        <div className="flex gap-1.5">
          {TELEMETRY_MODES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModeIdx(idx)}
              className={`relative rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                modeIdx === idx
                  ? 'text-[#0b0c0b]'
                  : 'border border-white/10 bg-[#141614] text-[#b4b7ae] hover:border-white/25'
              }`}
            >
              {modeIdx === idx && (
                <motion.span
                  layoutId="rag-mode-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-[#e09b4b]"
                />
              )}
              <span className={`relative z-10 ${modeIdx === idx ? 'font-semibold' : ''}`}>
                {m.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-5 space-y-3"
        >
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.04 }}
            className="rounded-lg border border-white/10 bg-[#0b0c0b] p-3.5"
          >
            <p className="font-mono text-[10px] tracking-wider text-[#8b9187] uppercase">
              01 · Raw Telemetry Ingest
            </p>
            <p className="mt-1.5 font-mono text-xs text-[#f5f2eb] break-all">
              {active.input}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.11 }}
            className="rounded-lg border border-white/10 bg-[#0b0c0b] p-3.5"
          >
            <p className="font-mono text-[10px] tracking-wider text-[#52a384] uppercase">
              02 · Graph Context Resolution
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {active.entities.map((entity, idx) => (
                <motion.span
                  key={entity}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.14 + idx * 0.05 }}
                  className="rounded border border-[#52a384]/35 bg-[#52a384]/10 px-2 py-0.5 font-mono text-[11px] text-[#8ad1b6]"
                >
                  {entity}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.19 }}
            className="rounded-lg border border-[#e09b4b]/35 bg-[#e09b4b]/[0.07] p-3.5"
          >
            <p className="font-mono text-[10px] tracking-wider text-[#e09b4b] uppercase">
              03 · Synthesized Security Verdict
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#f5f2eb]">
              {active.verdict}
            </p>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function InteractiveAttackGraph() {
  const [selectedId, setSelectedId] = useState<GraphNodeId>('iam');

  const nodeMap = Object.fromEntries(GRAPH_NODES.map((n) => [n.id, n])) as Record<
    GraphNodeId,
    GraphNode
  >;

  const reachableSet = new Set<GraphNodeId>([selectedId]);
  const queue: GraphNodeId[] = [selectedId];
  while (queue.length > 0) {
    const curr = queue.shift()!;
    for (const nxt of nodeMap[curr].downstream) {
      if (!reachableSet.has(nxt)) {
        reachableSet.add(nxt);
        queue.push(nxt);
      }
    }
  }

  const activeNode = nodeMap[selectedId];

  return (
    <div className="flex h-full flex-col justify-between p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[#9da399]">
          Select a node to trace downstream reachability
        </span>
        <span className="font-mono text-[11px] text-[#e09b4b]">
          Reachable nodes: {reachableSet.size}/{GRAPH_NODES.length}
        </span>
      </div>

      <div className="my-auto overflow-hidden rounded-lg border border-white/[0.08] bg-[#0b0c0b]">
        <svg
          viewBox="0 0 500 246"
          className="h-auto max-h-[165px] w-full select-none lg:max-h-[260px]"
          role="img"
          aria-label="Interactive security attack graph"
        >
          {GRAPH_EDGES.map(([from, to, tag, dx, dy]) => {
            const a = nodeMap[from];
            const b = nodeMap[to];
            const isActiveEdge = reachableSet.has(from) && reachableSet.has(to);
            const mx = (a.x + b.x) / 2 + dx;
            const my = (a.y + b.y) / 2 + dy;
            return (
              <g key={`${from}-${to}`}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={isActiveEdge ? 'rgba(224,155,75,0.28)' : 'rgba(255,255,255,0.14)'}
                  strokeWidth={isActiveEdge ? 2.4 : 1.2}
                />
                {isActiveEdge && (
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="#e09b4b"
                    strokeWidth={2.2}
                    className="animate-graph-flow"
                  />
                )}
                <text
                  x={mx}
                  y={my}
                  textAnchor="middle"
                  fill={isActiveEdge ? '#ebb774' : '#6c7269'}
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {tag}
                </text>
              </g>
            );
          })}

          {GRAPH_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            const isReachable = reachableSet.has(node.id);
            return (
              <g
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={22}
                    fill="none"
                    stroke="#e09b4b"
                    strokeWidth={1.5}
                    animate={{ r: [22, 32], opacity: [0.75, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 22 : 17}
                  className="transition-all duration-300"
                  fill={
                    isSelected
                      ? '#e09b4b'
                      : isReachable
                        ? '#1c2b24'
                        : '#131513'
                  }
                  stroke={
                    isSelected
                      ? '#f5f2eb'
                      : isReachable
                        ? '#52a384'
                        : 'rgba(255,255,255,0.22)'
                  }
                  strokeWidth={isSelected ? 2 : 1.4}
                />
                <text
                  x={node.x}
                  y={node.y + 3}
                  textAnchor="middle"
                  fill={isSelected ? '#0b0c0b' : '#f5f2eb'}
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.id.toUpperCase()}
                </text>
                <text
                  x={node.x}
                  y={node.y + 32}
                  textAnchor="middle"
                  fill={isReachable ? '#d6d4cc' : '#7b8278'}
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <motion.div
        key={activeNode.id}
        initial={{ opacity: 0.4, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#0b0c0b] px-3.5 py-2.5 font-mono text-xs"
      >
        <span className="text-[#e09b4b]">
          [{activeNode.tier}] {activeNode.label}
        </span>
        <span className="text-[#a8aea4]">{activeNode.edgeNote}</span>
      </motion.div>
    </div>
  );
}

function SiemCompilerStage() {
  const [tab, setTab] = useState<'sigma' | 'lockdown'>('sigma');

  return (
    <div className="flex h-full flex-col justify-between p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9da399]">
          <Terminal className="h-3.5 w-3.5 text-[#e09b4b]" />
          Compiler &amp; Security Tooling
        </span>
        <div className="flex gap-1.5">
          {(['sigma', 'lockdown'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`relative rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                tab === key
                  ? 'text-[#0b0c0b]'
                  : 'border border-white/10 bg-[#141614] text-[#b4b7ae]'
              }`}
            >
              {tab === key && (
                <motion.span
                  layoutId="siem-subtab-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-[#e09b4b]"
                />
              )}
              <span className={`relative z-10 ${tab === key ? 'font-semibold' : ''}`}>
                {key === 'sigma' ? 'GoSigmaCH' : 'Lockdown v2'}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'sigma' ? (
          <motion.div
            key="sigma"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-4 space-y-3 font-mono text-xs"
          >
            <div className="rounded-lg border border-white/10 bg-[#0b0c0b] p-3.5">
              <p className="text-[10px] tracking-wider text-[#8b9187] uppercase">
                Input :: Sigma Rule (YAML)
              </p>
              <pre className="mt-2 overflow-x-auto leading-relaxed text-[#d6d4cc]">
                <code>{`logsource: { category: process_creation, product: windows }
detection:
  sel: { Image|endswith: '\\powershell.exe', CommandLine|base64offset: 'IEX' }`}</code>
              </pre>
            </div>
            <div className="rounded-lg border border-[#e09b4b]/35 bg-[#0b0c0b] p-3.5">
              <p className="text-[10px] tracking-wider text-[#e09b4b] uppercase">
                Compiled Output :: ClickHouse SQL (Go internal/ast)
              </p>
              <pre className="mt-2 overflow-x-auto leading-relaxed text-[#8ad1b6]">
                <code>{`SELECT timestamp, CommandLine, User, Host
FROM events_windows_process
WHERE endsWith(Image, '\\\\powershell.exe')
  AND multiSearchAnyCaseInsensitive(CommandLine, ['SUVY', 'lFW', 'JRVg']) > 0`}</code>
              </pre>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="lockdown"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-4 space-y-3 font-mono text-xs"
          >
            <div className="rounded-lg border border-white/10 bg-[#0b0c0b] p-3.5">
              <p className="text-[10px] tracking-wider text-[#8b9187] uppercase">
                Build :: OCaml Dune &amp; Esy Toolchain
              </p>
              <pre className="mt-2 overflow-x-auto leading-relaxed text-[#d6d4cc]">
                <code>{`$ esy install && esy dune build
$ esy dune exec src/main.exe -- encrypt --target /var/lib/db`}</code>
              </pre>
            </div>
            <div className="rounded-lg border border-[#52a384]/35 bg-[#0b0c0b] p-3.5">
              <p className="text-[10px] tracking-wider text-[#52a384] uppercase">
                Architecture Guarantee
              </p>
              <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#d6d4cc]">
                Refactored from fragile shell scripts into statically typed OCaml modules governing Linux Unified Key Setup (LUKS) volume encryption workflows.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TenazityStage() {
  const pillars = [
    { key: 'Organization', value: 'Tenazity · Founder & Lead Engineer' },
    { key: 'Regions', value: 'Coimbatore, India ↔ Auckland, New Zealand' },
    { key: 'Core Stack', value: 'Next.js · TypeScript · PostgreSQL · AWS' },
    { key: 'Portfolio', value: 'Dedicated work published on tenazity.com' },
  ];

  return (
    <div className="flex h-full flex-col justify-between p-4 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[#e09b4b]">
          Tenazity · My Company
        </span>
        <a
          href="https://tenazity.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#52a384] hover:underline"
        >
          tenazity.com
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className="mt-4 divide-y divide-white/[0.08] overflow-hidden rounded-lg border border-white/[0.08] bg-[#0b0c0b]">
        {pillars.map((item, idx) => (
          <motion.div
            key={item.key}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="flex items-center justify-between gap-4 px-4 py-3"
          >
            <span className="font-mono text-[11px] text-[#8b9187]">
              {item.key}
            </span>
            <span className="text-right text-xs font-medium text-[#f5f2eb]">
              {item.value}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function getDomainActionLabel(domainId: string) {
  if (domainId === 'rag') return 'Read Agentic RAG blog';
  if (domainId === 'graphs') return 'Explore public systems';
  return 'Inspect architecture';
}

function renderDomainStage(domainId: string) {
  return (
    <>
      {domainId === 'graphs' && <InteractiveAttackGraph />}
      {domainId === 'rag' && <SecurityRagStage />}
      {domainId === 'siem' && <SiemCompilerStage />}
      {domainId === 'tenazity' && <TenazityStage />}
    </>
  );
}

export function CapabilitiesSection({
  onSelectProject,
}: CapabilitiesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedService, setExpandedService] = useState<string>('ai');
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const current = CAPABILITIES[activeIndex] ?? CAPABILITIES[0];

  const handleInspectDomain = (domainId: string) => {
    if (domainId === 'siem') {
      const found = PROJECTS.find((p) => p.id === 'gosigmach');
      if (found) onSelectProject(found);
      return;
    }
    if (domainId === 'tenazity') {
      const found = PROJECTS.find((p) => p.id === 'tenazity');
      if (found) onSelectProject(found);
      return;
    }
    if (domainId === 'rag') {
      window.open(
        'https://medium.com/@0xtan3/from-static-to-dynamic-how-rag-transforms-ai-agents-27b5ca0f512a',
        '_blank',
        'noopener,noreferrer',
      );
      return;
    }
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!isDesktop) {
    return (
      <section
        id="services"
        className="order-2 overflow-x-clip border-t border-white/[0.08] py-10 md:order-3"
      >
        {/* Mobile (< 768px): Desirable, Interactive Services & Deliverables Showcase */}
        <div className="mx-auto max-w-6xl px-4 md:hidden">
          <DirectionalSlide direction="up" distance={24} className="mb-5">
            <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#e09b4b] uppercase">
              Services &amp; Capabilities
            </p>
            <h2
              className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] text-[#f5f2eb]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Systems I architect &amp; build for teams.
            </h2>
            <p className="mt-1 text-xs text-[#9da399]">
              Tap any service to inspect deliverables or start a conversation on WhatsApp.
            </p>
          </DirectionalSlide>

          <div className="space-y-3">
            {MOBILE_SERVICES.map((service, idx) => {
              const expanded = expandedService === service.id;
              const linkedProject = service.projectId
                ? PROJECTS.find((p) => p.id === service.projectId)
                : undefined;

              return (
                <DirectionalSlide
                  key={service.id}
                  direction={idx % 2 === 0 ? 'left' : 'right'}
                  distance={24}
                  delay={idx * 0.05}
                >
                  <article
                    className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                      expanded
                        ? 'border-[#52a384]/45 bg-[#121613] shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
                        : 'border-white/10 bg-[#101210]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedService((prev) =>
                          prev === service.id ? '' : service.id,
                        )
                      }
                      aria-expanded={expanded}
                      className="flex w-full items-start justify-between gap-3 p-4 text-left"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#e09b4b] uppercase">
                            {service.num} · {service.badge}
                          </span>
                          {expanded && (
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#52a384]" />
                          )}
                        </div>
                        <h3
                          className="mt-1 text-[1.05rem] font-semibold leading-snug tracking-tight text-[#f5f2eb]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {service.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#a8aea4]">
                          {service.outcome}
                        </p>
                      </div>

                      <motion.span
                        animate={{ rotate: expanded ? 180 : 0 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                        className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                          expanded
                            ? 'border-[#52a384]/50 bg-[#52a384]/15 text-[#52a384]'
                            : 'border-white/12 bg-[#161916] text-[#9da399]'
                        }`}
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-white/[0.08] px-4 pb-4 pt-3">
                            <p className="font-mono text-[9px] tracking-[0.14em] text-[#8b9187] uppercase">
                              Key Deliverables
                            </p>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {service.deliverables.map((item) => (
                                <span
                                  key={item}
                                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#0b0c0b] px-2.5 py-1 font-mono text-[10px] text-[#d6d4cc]"
                                >
                                  <span className="h-1 w-1 rounded-full bg-[#e09b4b]" />
                                  {item}
                                </span>
                              ))}
                            </div>

                            <div className="mt-3.5 flex flex-wrap items-center gap-2">
                              <motion.a
                                whileTap={{ scale: 0.96 }}
                                href={buildWhatsAppUrl(service.whatsappMessage)}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#52a384] px-3.5 py-2.5 font-mono text-[11px] font-semibold text-[#0b0c0b] transition-colors active:bg-[#66b898]"
                              >
                                <WhatsAppIcon className="h-3.5 w-3.5" />
                                <span>Discuss on WhatsApp</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </motion.a>

                              {linkedProject && (
                                <button
                                  type="button"
                                  onClick={() => onSelectProject(linkedProject)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#161916] px-3 py-2.5 font-mono text-[11px] text-[#d6d4cc]"
                                >
                                  <span>Specs</span>
                                  <ArrowUpRight className="h-3 w-3 text-[#e09b4b]" />
                                </button>
                              )}

                              {service.externalUrl && !linkedProject && (
                                <a
                                  href={service.externalUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#161916] px-3 py-2.5 font-mono text-[11px] text-[#d6d4cc]"
                                >
                                  <span>{service.externalLabel ?? 'Visit'}</span>
                                  <ExternalLink className="h-3 w-3 text-[#52a384]" />
                                </a>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </DirectionalSlide>
              );
            })}
          </div>
        </div>

        {/* Tablet (768px - 1023px): Interactive Domain Stages */}
        <div className="mx-auto hidden max-w-6xl px-8 md:block">
          <DirectionalSlide className="mb-5 max-w-xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#e09b4b] uppercase">
              Core Engineering Domains
            </p>
            <h2
              className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-[#f5f2eb]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Systems built for threat telemetry, graphs &amp; scale.
            </h2>
          </DirectionalSlide>

          <div className="space-y-4">
            {CAPABILITIES.map((cap) => (
              <DirectionalSlide key={cap.id}>
                <article className="overflow-hidden rounded-xl border border-white/10 bg-[#101210]">
                  <div className="border-b border-white/[0.08] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[10px] tracking-[0.14em] text-[#e09b4b] uppercase">
                        {cap.num} · {cap.shortLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleInspectDomain(cap.id)}
                        className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] whitespace-nowrap text-[#52a384] hover:text-[#e09b4b]"
                      >
                        <span>
                          {cap.id === 'rag'
                            ? 'Read blog'
                            : cap.id === 'graphs'
                              ? 'Systems'
                              : 'Inspect'}
                        </span>
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                    <h3
                      className="mt-1 text-lg font-semibold tracking-tight text-[#f5f2eb]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {cap.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#a8aea4]">
                      {cap.summary}
                    </p>
                  </div>

                  <div>{renderDomainStage(cap.id)}</div>
                </article>
              </DirectionalSlide>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="services"
      className="order-2 border-t border-white/[0.08] py-8 md:order-3 lg:py-0"
    >
      <StickyScrollReveal
        items={CAPABILITIES}
        activeIndex={activeIndex}
        onActiveIndexChange={setActiveIndex}
        actionButton={
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => handleInspectDomain(current.id)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#141614] px-4 py-2.5 font-mono text-xs font-medium text-[#f5f2eb] transition-colors hover:border-[#e09b4b] hover:text-[#e09b4b]"
          >
            <span>{getDomainActionLabel(current.id)}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.button>
        }
        renderStage={(activeId) => renderDomainStage(activeId)}
      />
    </section>
  );
}
