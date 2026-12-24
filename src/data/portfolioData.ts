export type ProjectCategory = 'all' | 'ai-systems' | 'graphics' | 'infrastructure';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  client: string;
  summary: string;
  description: string;
  impactMetric: string;
  impactLabel: string;
  techStack: string[];
  image: string;
  accentColor: 'cyan' | 'violet' | 'emerald';
  architectureHighlights: string[];
  specs: {
    label: string;
    value: string;
  }[];
  liveUrl: string;
  repoUrl: string;
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: string;
  stack: string[];
  span: 'wide' | 'compact';
  visualType: 'neural' | 'shader' | 'edge' | 'interface';
}

export interface MetricItem {
  id: string;
  target: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
  sublabel: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Kaelen Voss',
  role: 'Creative Developer & AI Systems Architect',
  email: 'hello@kaelenvoss.dev',
  location: 'Zurich · Remote Worldwide',
  availability: 'SYSTEM ONLINE // AVAILABLE FOR 2027 PROJECTS',
  bio: 'Architecting low-latency neural inference pipelines, GPU-accelerated spatial interfaces, and resilient aerospace-grade web systems for ambitious research labs and product teams.',
  socials: {
    github: 'https://github.com/kaelenvoss',
    linkedin: 'https://linkedin.com/in/kaelenvoss',
    x: 'https://x.com/kaelenvoss',
  },
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'neural-systems',
    index: '01',
    title: 'Neural Inference & Agentic Systems',
    subtitle: 'Distributed model orchestration and deterministic tool-use pipelines',
    description:
      'Designing production LLM runtimes with speculative decoding, semantic caching, structured routing, and sub-second streaming telemetry across heterogeneous GPU clusters.',
    metrics: '3.4x faster token throughput · 62% lower compute cost',
    stack: ['PyTorch', 'vLLM', 'Rust', 'CUDA', 'OpenTelemetry'],
    span: 'wide',
    visualType: 'neural',
  },
  {
    id: 'webgl-shaders',
    index: '02',
    title: 'Real-Time WebGL & Shader Graphics',
    subtitle: 'GPU-native visual engines running at locked 60–120 FPS',
    description:
      'Custom GLSL/WGSL raymarching, volumetric lighting, procedural particle meshes, and interactive physical simulations tuned for crisp desktop and mobile frame budgets.',
    metrics: '120 FPS target · < 4ms GPU frame time',
    stack: ['WebGPU', 'GLSL', 'Three.js', 'Canvas 2D', 'GSAP'],
    span: 'compact',
    visualType: 'shader',
  },
  {
    id: 'edge-runtime',
    index: '03',
    title: 'Distributed Cloud & Edge Runtime',
    subtitle: 'Zero-downtime global topologies built for fault tolerance',
    description:
      'Multi-region anycast routing, durable state machines, WebAssembly edge workers, and hardened zero-trust API gateways engineered for five-nines availability.',
    metrics: '99.98% uptime · 14ms global p99',
    stack: ['Go', 'TypeScript', 'Kubernetes', 'Wasm', 'PostgreSQL'],
    span: 'compact',
    visualType: 'edge',
  },
  {
    id: 'interface-architecture',
    index: '04',
    title: 'High-Frequency Interface Architecture',
    subtitle: 'Mission-critical software craft where precision meets emotion',
    description:
      'Transforming complex real-time data streams and autonomous workflows into fluid, tactile command interfaces with accessible keyboard choreography and optical typography.',
    metrics: 'WCAG AA compliant · Sub-16ms input response',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Motion', 'WebSockets'],
    span: 'wide',
    visualType: 'interface',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'aether-compute',
    title: 'Aether Compute Mesh',
    category: 'ai-systems',
    categoryLabel: 'AI Systems',
    year: '2026',
    client: 'Helvetia Orbital Labs',
    summary:
      'Autonomous multi-node GPU inference scheduler coordinating real-time telemetry analysis across 128 distributed compute blades.',
    description:
      'Aether replaces brittle static batch pipelines with an adaptive Rust-based inference router. It continuously profiles memory bandwidth, KV-cache locality, and thermal envelopes to dispatch LLM and vision workloads with predictable tail latency.',
    impactMetric: '3.4x',
    impactLabel: 'throughput boost',
    techStack: ['Rust', 'CUDA', 'PyTorch', 'gRPC', 'React'],
    image: '/src/assets/images/project_aether_compute_1798108416227.jpg',
    accentColor: 'cyan',
    architectureHighlights: [
      'Zero-copy tensor streaming across InfiniBand interconnects with automated failover.',
      'Predictive autoscaling engine cutting cold-start inference penalties by 78%.',
      'Live browser telemetry viewport rendering 24,000 hardware signals per second.',
    ],
    specs: [
      { label: 'Peak Throughput', value: '14,200 tok/s' },
      { label: 'Median Latency', value: '18 ms' },
      { label: 'Cluster Availability', value: '99.98%' },
      { label: 'Compute Savings', value: '-62% YoY' },
    ],
    liveUrl: 'https://aether-mesh.example.com',
    repoUrl: 'https://github.com/kaelenvoss/aether-mesh',
  },
  {
    id: 'helios-shader',
    title: 'Helios Field Engine',
    category: 'graphics',
    categoryLabel: 'Graphics',
    year: '2026',
    client: 'Monolith Design Lab',
    summary:
      'Browser-native WebGPU refractive caustic and wave-topology renderer crafted for interactive aerospace product keynotes.',
    description:
      'Helios pairs physically-inspired glass dispersion shaders with a deterministic GSAP timeline controller. Designers author complex orbital lighting sequences directly in the viewport and export zero-dependency production bundles.',
    impactMetric: '120 FPS',
    impactLabel: 'sustained render',
    techStack: ['WebGPU', 'WGSL', 'TypeScript', 'GSAP', 'Vite'],
    image: '/src/assets/images/project_helios_shader_1798108416600.jpg',
    accentColor: 'violet',
    architectureHighlights: [
      'Signed distance field raymarcher with temporal anti-aliasing and adaptive DPR scaling.',
      'Custom procedural mesh deformation kernel offloaded entirely to GPU compute shaders.',
      'Under 48KB gzipped core runtime with graceful WebGL2 fallback for legacy devices.',
    ],
    specs: [
      { label: 'Frame Budget', value: '3.8 ms GPU' },
      { label: 'Core Footprint', value: '44 KB gz' },
      { label: 'Color Pipeline', value: 'ACES Filmic' },
      { label: 'Refresh Target', value: '120 Hz' },
    ],
    liveUrl: 'https://helios-engine.example.com',
    repoUrl: 'https://github.com/kaelenvoss/helios-engine',
  },
  {
    id: 'chronos-edge',
    title: 'Chronos Edge Fabric',
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    year: '2025',
    client: 'Vanguard Relay Corp',
    summary:
      'Global low-latency packet routing topology and real-time fault-isolation control plane spanning 38 edge points of presence.',
    description:
      'Engineered to keep financial telemetry and autonomous drone uplinks synchronized across continents. Chronos computes optimal great-circle failover paths in milliseconds whenever submarine fiber links degrade.',
    impactMetric: '14 ms',
    impactLabel: 'global p99 latency',
    techStack: ['Go', 'Wasm', 'eBPF', 'ClickHouse', 'WebSockets'],
    image: '/src/assets/images/project_chronos_edge_1798108417294.jpg',
    accentColor: 'emerald',
    architectureHighlights: [
      'Kernel-level eBPF packet inspection providing anomaly detection with negligible overhead.',
      'Self-healing BGP route synthesizer reducing regional outage recovery from minutes to sub-second.',
      'Interactive global link visualizer built for 24/7 network operations teams.',
    ],
    specs: [
      { label: 'Global Edge PoPs', value: '38 Regions' },
      { label: 'p99 Routing', value: '14.2 ms' },
      { label: 'SLA Uptime', value: '99.99%' },
      { label: 'Failover Time', value: '340 ms' },
    ],
    liveUrl: 'https://chronos-fabric.example.com',
    repoUrl: 'https://github.com/kaelenvoss/chronos-fabric',
  },
  {
    id: 'kinetix-os',
    title: 'Kinetix Spatial Console',
    category: 'ai-systems',
    categoryLabel: 'AI Systems',
    year: '2025',
    client: 'Aurelia Robotics',
    summary:
      'Unified diagnostic cockpit and modular hardware interface unifying firmware updates, kinematics, and natural-language mission plans.',
    description:
      'Designed alongside industrial hardware engineers, Kinetix translates opaque actuator logs and vision feeds into an immediately legible spatial interface operable from both desktop workstations and rugged field tablets.',
    impactMetric: '99.98%',
    impactLabel: 'mission uptime',
    techStack: ['React 19', 'TypeScript', 'Tailwind', 'WebRTC', 'Node.js'],
    image: '/src/assets/images/project_kinetix_os_1798108418331.jpg',
    accentColor: 'cyan',
    architectureHighlights: [
      'Sub-100ms WebRTC video and depth-sensor multiplexing with zero-jank canvas overlays.',
      'Offline-first command queue synced via CRDT state resolution upon reconnect.',
      'Full keyboard command palette enabling hands-on-keys mission verification.',
    ],
    specs: [
      { label: 'Stream Sync', value: '< 85 ms' },
      { label: 'Fleet Units', value: '420+ Active' },
      { label: 'Operator Errors', value: '-74% Drop' },
      { label: 'Field Uptime', value: '99.98%' },
    ],
    liveUrl: 'https://kinetix-os.example.com',
    repoUrl: 'https://github.com/kaelenvoss/kinetix-os',
  },
];

export const TELEMETRY_METRICS: MetricItem[] = [
  {
    id: 'systems-deployed',
    target: 42,
    suffix: '+',
    label: 'Systems Deployed',
    sublabel: 'Production AI, WebGL & cloud architectures',
  },
  {
    id: 'latency-reduction',
    target: 68,
    suffix: '%',
    label: 'Latency Reduction',
    sublabel: 'Average p99 gain across client migrations',
  },
  {
    id: 'uptime-sla',
    target: 99.98,
    decimals: 2,
    suffix: '%',
    label: 'Operational Uptime',
    sublabel: 'Verified across global edge clusters (2024–2026)',
  },
  {
    id: 'years-active',
    target: 8,
    suffix: '+',
    label: 'Years Active',
    sublabel: 'Engineering aerospace & creative tech systems',
  },
];

export const SYSTEM_SPECS = [
  { group: 'Core Engineering', items: ['TypeScript / React 19', 'Rust / Go / Python', 'WebAssembly & Node.js'] },
  { group: 'AI & Compute', items: ['PyTorch & vLLM Serving', 'CUDA Kernel Profiling', 'Multi-Agent Tool Graphs'] },
  { group: 'Graphics & Motion', items: ['WebGPU / WebGL2 / GLSL', 'GSAP + ScrollTrigger', '60–120 Hz Canvas Pipelines'] },
  { group: 'Infrastructure', items: ['Multi-Region Kubernetes', 'eBPF & Zero-Trust Edge', 'OpenTelemetry Observability'] },
];
