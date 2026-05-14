
// Source data for Zeeshan's site.
const ROLES = [
  {
    year: "2025 —",
    co: "Leka AI",
    role: "Founder",
    where: "Los Angeles",
    notes: [
      "Software consulting on microservices, cloud-native infra, and team scaling.",
      "Architectural transformations for enterprise clients.",
    ],
    stack: ["AWS / GCP", "Go", "Python", "TS", "Pulumi"],
  },
  {
    year: "2025 — 2026",
    co: "AMD",
    role: "Senior Member of Technical Staff · AI Infrastructure",
    where: "Remote",
    notes: [
      "Built LLM serving infra on AMD GPUs (SHARK).",
      "Designed Extend Attention for efficient prefill with dynamic chunking.",
      "Wrote portable C++ TopK / Greedy sampling kernels; removed Python overhead from token generation.",
      "Added request rejection, queue mgmt, and OOM safeguards for production.",
    ],
    stack: ["C++", "Python", "MLIR", "GPU kernels"],
  },
  {
    year: "2024 — 2026",
    co: "Mynatek",
    role: "Chief Technology Officer",
    where: "Los Angeles",
    notes: [
      "Healthcare platform that verifies hospital room cleaning compliance from video.",
      "Six-phase real-time vision pipeline: pose tracking, action recognition, object detection.",
      "Edge architecture for hundreds of devices across multiple hospital sites.",
      "Multi-tenant SaaS with full data isolation and RBAC.",
    ],
    stack: ["Go", "Python", "TS", "Edge", "CV / DL"],
  },
  {
    year: "2024 — 2025",
    co: "Dirac",
    role: "Lead Software Architect · Sr. Staff",
    where: "New York",
    notes: [
      "Stood up a microservices architecture from scratch; mentored 10+ engineers.",
      "Fault-tolerant multipart upload/download for CAD files exceeding 1 GB.",
      "Real-time work-instruction platform serving 10,000+ DAUs.",
      "Cross-platform build + CI/CD that cut deploys by 90%.",
    ],
    stack: ["AWS", "Go", "Python", "TS", "gRPC", "Terraform"],
  },
  {
    year: "2023 — 2024",
    co: "Greater Industries",
    role: "Senior Staff Software Engineer",
    where: "Los Angeles",
    notes: [
      "Infrastructure for next-gen supply chain automation.",
      "Simulation framework capable of running billions of simulations per hour.",
      "Backend for inventory capture + order-volume prediction.",
    ],
    stack: ["Kafka", "Postgres", "BigQuery", "Vertex AI", "K8s", "GCP"],
  },
  {
    year: "2020 — 2023",
    co: "Google",
    role: "Software Engineer",
    where: "Mountain View",
    notes: [
      "End-to-end infra for automatic ad creation with CV + deep learning.",
      "Rebuilt the system around Seam Carving to retarget any creative to any size.",
      "Redesigned core Arish infra with load shedding, request aggregation, throttling.",
      "Distributed pipeline + query optimizations, sometimes >200%.",
    ],
    stack: ["C++", "Python", "Borg", "Spanner"],
  },
  {
    year: "2018 — 2020",
    co: "Nod Labs",
    role: "Computer Vision Engineer",
    where: "Bay Area",
    notes: [
      "Led a 6-engineer SLAM team on severely constrained hardware.",
      "Real-time SLAM on the Intel Myriad 2 VPU with ~5 mm accuracy.",
      "Online stereo calibration; learned which features tracked best on-device.",
    ],
    stack: ["C++", "Myriad 2", "SLAM"],
  },
  {
    year: "2017",
    co: "HERE Technologies",
    role: "Computer Vision Engineer",
    where: "Chicago",
    notes: [
      "HD map generation from imagery + LIDAR.",
      "Lane tracking across consecutive frames for road-lane reconstruction.",
    ],
    stack: ["C++", "Python"],
  },
  {
    year: "2013 — 2015",
    co: "Samsung Electronics",
    role: "Software Engineer · Digital Imaging",
    where: "Dhaka",
    notes: [
      "Core member of the Smart Camera digital imaging team.",
      "Cloud image-processing pipelines on Azure; HEVC encode/decode tooling.",
      "Mobile + desktop + cloud support software for the camera line.",
    ],
    stack: ["C++", "Azure", "Android"],
  },
];

const PROJECTS = [
  {
    id: "extend-attn",
    title: "Extend Attention for LLM prefill",
    where: "AMD · SHARK",
    year: "2025",
    blurb: "Designed and shipped an extend-attention mechanism so SHARK can prefill long prompts in chunks instead of one shot. Dynamic chunk sizing recomputes from the live batch, which kept GPUs hot and prevented the OOM cliffs we'd been hitting at the tail of mixed-length workloads.",
    tags: ["GPU kernels", "LLM serving", "C++"],
    mark: "attn",
  },
  {
    id: "pose-compliance",
    title: "Six-phase vision pipeline for room cleaning",
    where: "Mynatek",
    year: "2024–2026",
    blurb: "A hospital camera watches a room turnover and our pipeline decides — in real time, on edge devices — whether the protocol was followed. Pose tracking, action recognition, object detection, and a verification stage built so a single fleet can serve many tenants with full data isolation.",
    tags: ["Edge CV", "Action recognition", "Multi-tenant"],
    mark: "pose",
  },
  {
    id: "cad-upload",
    title: "Fault-tolerant multipart for 1GB+ CAD",
    where: "Dirac",
    year: "2024",
    blurb: "Engineers needed to push gigabyte-scale CAD assemblies through unreliable office networks. The system chunks, resumes, deduplicates, and verifies under partial failure — and the same primitives power the download path, so a dropped VPN doesn't cost an hour of upload.",
    tags: ["Distributed systems", "Go", "AWS"],
    mark: "stack",
  },
  {
    id: "seam-ads",
    title: "Seam-carving for retargeted ad creatives",
    where: "Google",
    year: "2021",
    blurb: "Advertisers ship one creative; the slot they bid on wants ten aspect ratios. I rewrote the infra so seam carving could generate every required size from a single source image without obviously mangling the focal subjects.",
    tags: ["Computer vision", "Pipelines", "C++"],
    mark: "seams",
  },
  {
    id: "slam-myriad",
    title: "SLAM on a 1-watt vision processor",
    where: "Nod Labs",
    year: "2019",
    blurb: "Led the SLAM team in fitting a tracker onto the Intel Myriad 2 VPU. Hit ~5 mm accuracy by parallelizing across the chip's vision modules and aggressively pruning features that didn't track on hardware that small.",
    tags: ["SLAM", "Embedded", "Stereo"],
    mark: "points",
  },
  {
    id: "uav-cad",
    title: "Localizing a UAV inside its own CAD model",
    where: "Research · UND",
    year: "2017",
    blurb: "My thesis: given the CAD model of the environment a drone is flying through, match macro-features the onboard camera sees against the model to recover pose. Two papers came out of it.",
    tags: ["UAV", "3D matching", "Research"],
    mark: "polygon",
  },
];

const READING = [
  {
    name: "Hacker News",
    host: "news.ycombinator.com",
    url: "https://news.ycombinator.com",
    why: "Front page of tech. Even just the headlines teach you what's moving — the comments are where the senior engineers actually argue.",
    visit: "Daily, first coffee",
    saved: [
      { t: "Ask HN: What's the most interesting CS paper you read in 2025?", k: "thread" },
      { t: "Show HN — pure-Rust inference for small models", k: "show" },
      { t: "How we serve 100k req/s on a single box", k: "blog" },
    ],
  },
  {
    name: "Indie Hackers",
    host: "indiehackers.com",
    url: "https://indiehackers.com",
    why: "Founders publishing their actual numbers. Useful for sanity-checking what 'small but viable' looks like and what failed for someone before me.",
    visit: "Weekend reading",
    saved: [
      { t: "From $0 to $4k MRR in 9 months — what I'd do differently", k: "journey" },
      { t: "The pricing change that doubled my conversion", k: "post" },
    ],
  },
  {
    name: "HackerNoon",
    host: "hackernoon.com",
    url: "https://hackernoon.com",
    why: "War stories from the trenches. Reverse-engineering, post-mortems, migrations that went sideways — the writing that's actually worth your time, not the listicles.",
    visit: "Linked from HN",
    saved: [
      { t: "What really went wrong in our cloud migration", k: "postmortem" },
      { t: "How I reverse-engineered a proprietary API", k: "deep-dive" },
    ],
  },
  {
    name: "Algomaster",
    host: "algomaster.io",
    url: "https://algomaster.io",
    why: "Structured DSA path instead of random LeetCode roulette. One concept builds on the next.",
    visit: "30 min, three times a week",
    saved: [
      { t: "Sliding window — the patterns I now reach for first", k: "pattern" },
    ],
  },
  {
    name: "InterviewBit",
    host: "interviewbit.com",
    url: "https://interviewbit.com",
    why: "Casual problem-solving to stay sharp. Not the 3 AM grind — just enough that if a recruiter pings, I'm not starting cold.",
    visit: "When my brain wants a puzzle",
    saved: [],
  },
  {
    name: "System Design One",
    host: "systemdesign.one",
    url: "https://systemdesign.one",
    why: "Short, dense breakdowns of well-known architectures. Good for revisiting fundamentals you think you already know.",
    visit: "Before interview prep",
    saved: [
      { t: "Designing Dropbox", k: "case" },
      { t: "Rate limiter — token bucket vs leaky bucket", k: "primitive" },
    ],
  },
  {
    name: "Hello Interview",
    host: "hellointerview.com",
    url: "https://hellointerview.com",
    why: "Mock interviews and structured rubrics. Useful both as a candidate and as someone running interview loops.",
    visit: "Cycle prep",
    saved: [],
  },
  {
    name: "GitHub feed",
    host: "github.com",
    url: "https://github.com",
    why: "Trending repos in C++, Go, ML infra. This is where I find tools to steal ideas from before they hit HN.",
    visit: "Every morning",
    saved: [],
  },
  {
    name: "Deep Research",
    host: "chatgpt.com & gemini.google.com",
    url: "https://chatgpt.com",
    why: "Replaced the old workflow of 10 Medium tabs and a 40-min YouTube video. Closest thing to having a senior engineer on call.",
    visit: "Whenever I need a primer",
    saved: [
      { t: "30+ research guides written this way so far", k: "habit" },
    ],
  },
];

const PUBLICATIONS = [
  {
    title: "Autonomous Localization of a UAV in a 3D CAD Model",
    venue: "M.S. thesis · University of North Dakota",
    year: 2017,
  },
  {
    title: "UAV Autonomous Localization using Macro-Features Matching with a CAD Model",
    venue: "Conference paper",
    year: 2017,
  },
  {
    title: "Design and Fabrication of a Voice Controlled Robotic Arm",
    venue: "Undergraduate paper · CUET",
    year: 2012,
  },
];

const NOTES = [
  { t: "Architectural transformations don't fail in the diagram — they fail in week six, in the on-call rotation.", k: "note" },
  { t: "If your pipeline can't survive a 2 GB blob, you don't have a pipeline. You have a happy-path script.", k: "note" },
  { t: "The cheapest reliability feature is rejecting load you can't serve, gracefully and early.", k: "note" },
  { t: "Most CV problems are 70% data, 25% calibration, 5% the model you were arguing about.", k: "note" },
];

const MUSINGS = [
  {
    title: "Extend Attention: prefilling LLMs in chunks without the OOM cliff",
    blurb: "How dynamic chunking lets a serving stack stay batched and busy through long-prompt traffic — and what we got wrong on the way there.",
    status: "drafting",
    readMin: 12,
    tags: ["llm-serving", "gpu", "amd"],
    url: "https://medium.com",
  },
  {
    title: "The cheapest reliability feature you'll ever ship is rejecting load",
    blurb: "Most teams discover queueing the hard way. A short argument for backpressure-first design, with concrete recipes for queues, rejection, and shedding.",
    status: "outlining",
    readMin: 9,
    tags: ["reliability", "distributed-systems"],
    url: "https://medium.com",
  },
  {
    title: "Running SLAM on a one-watt vision processor",
    blurb: "Field notes from two years of fitting a stereo SLAM tracker onto the Intel Myriad 2: what the hardware actually wanted, and what we had to stop doing.",
    status: "drafting",
    readMin: 14,
    tags: ["slam", "embedded", "computer-vision"],
    url: "https://medium.com",
  },
  {
    title: "Prototype → On-Call: an architectural transformation playbook",
    blurb: "A pattern I keep reaching for when an enterprise codebase has outgrown its first architecture. Drawn from four engagements at three companies.",
    status: "planned",
    readMin: 18,
    tags: ["architecture", "leadership"],
    url: "https://medium.com",
  },
  {
    title: "Six-phase vision on the edge, in hospitals",
    blurb: "Pose, action, object, verification — and the thing nobody tells you about deploying CV at sites where you can't redeploy in an afternoon.",
    status: "planned",
    readMin: 11,
    tags: ["edge", "healthcare", "cv"],
    url: "https://medium.com",
  },
  {
    title: "Seam carving in 2026: an underrated hammer",
    blurb: "Everyone has moved on to generative resizing. Seam carving is still the most predictable tool for retargeting creative — here's where it still beats the new stuff.",
    status: "planned",
    readMin: 7,
    tags: ["computer-vision", "ads"],
    url: "https://medium.com",
  },
];

Object.assign(window, { ROLES, PROJECTS, READING, PUBLICATIONS, NOTES, MUSINGS });


// Abstract SVG marks for projects. Each is a 1:1 square, paint-current-color.
const Marks = {
  attn: ({ size = 96, color = "currentColor", tint = "transparent" }) => (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint}/>
      {[...Array(7)].map((_, i) => {
        const y = 18 + i * 9;
        const amp = 5 + (i % 3) * 2;
        const ph = i * 0.6;
        const pts = [...Array(20)].map((_, j) => {
          const x = 10 + j * 4;
          const yy = y + Math.sin(j * 0.6 + ph) * amp * (1 - i / 14);
          return `${x},${yy}`;
        }).join(" ");
        return <polyline key={i} points={pts} stroke={color} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + i * 0.08}/>;
      })}
      <line x1="10" y1="80" x2="86" y2="80" stroke={color} strokeWidth="1"/>
      <line x1="10" y1="80" x2="10" y2="14" stroke={color} strokeWidth="1"/>
    </svg>
  ),
  pose: ({ size = 96, color = "currentColor", tint = "transparent" }) => (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint}/>
      {/* skeleton */}
      <g stroke={color} strokeWidth="1.25" strokeLinecap="round">
        <line x1="48" y1="22" x2="48" y2="40"/>
        <line x1="48" y1="40" x2="34" y2="56"/>
        <line x1="48" y1="40" x2="62" y2="56"/>
        <line x1="48" y1="40" x2="42" y2="62"/>
        <line x1="48" y1="40" x2="54" y2="62"/>
        <line x1="42" y1="62" x2="38" y2="80"/>
        <line x1="54" y1="62" x2="58" y2="80"/>
      </g>
      <circle cx="48" cy="18" r="5" stroke={color} strokeWidth="1.25" fill="none"/>
      {[[48,22],[48,40],[34,56],[62,56],[42,62],[54,62],[38,80],[58,80]].map(([x,y],i) =>
        <circle key={i} cx={x} cy={y} r="1.6" fill={color}/>)}
      {/* bounding box */}
      <rect x="20" y="10" width="56" height="78" stroke={color} strokeWidth="0.75" strokeDasharray="2 3" fill="none"/>
    </svg>
  ),
  stack: ({ size = 96, color = "currentColor", tint = "transparent" }) => (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint}/>
      {[0,1,2,3,4,5].map(i => (
        <g key={i} transform={`translate(${10 + i*2} ${18 + i*9})`}>
          <rect width="60" height="6" stroke={color} strokeWidth="1" fill="none"/>
          <rect x="0" y="0" width={[40,55,28,60,46,38][i]} height="6" fill={color} opacity={0.15 + i*0.06}/>
        </g>
      ))}
      <path d="M82 30 L82 78 L70 78" stroke={color} strokeWidth="1" fill="none"/>
      <circle cx="82" cy="30" r="2" fill={color}/>
    </svg>
  ),
  seams: ({ size = 96, color = "currentColor", tint = "transparent" }) => (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint}/>
      <rect x="14" y="14" width="68" height="68" stroke={color} strokeWidth="1" fill="none"/>
      {/* seam lines */}
      {[20,30,40,50,60,70].map((x0,i) => {
        const pts = [...Array(12)].map((_,j) => {
          const y = 16 + j * 5.5;
          const x = x0 + Math.sin(j * 0.9 + i) * 3;
          return `${x},${y}`;
        }).join(" ");
        return <polyline key={i} points={pts} stroke={color} strokeWidth="0.75" opacity="0.55" fill="none"/>;
      })}
      {/* highlighted seam */}
      <polyline points={[...Array(12)].map((_,j) => `${45 + Math.sin(j*0.8)*4},${16+j*5.5}`).join(" ")} stroke={color} strokeWidth="1.75" fill="none"/>
    </svg>
  ),
  points: ({ size = 96, color = "currentColor", tint = "transparent" }) => (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint}/>
      {(() => {
        // pseudo-random deterministic points
        const rng = (n) => ((n * 9301 + 49297) % 233280) / 233280;
        const pts = [...Array(36)].map((_, i) => [12 + rng(i) * 72, 12 + rng(i + 99) * 72]);
        return (
          <>
            {pts.map(([x, y], i) => (
              <g key={i}>
                <line x1={x-3} y1={y} x2={x+3} y2={y} stroke={color} strokeWidth="0.75"/>
                <line x1={x} y1={y-3} x2={x} y2={y+3} stroke={color} strokeWidth="0.75"/>
              </g>
            ))}
            <polyline points={pts.slice(0,6).map(([x,y]) => `${x},${y}`).join(" ")} stroke={color} strokeWidth="1" fill="none" opacity="0.5"/>
          </>
        );
      })()}
    </svg>
  ),
  polygon: ({ size = 96, color = "currentColor", tint = "transparent" }) => (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint}/>
      <g stroke={color} strokeWidth="0.9" fill="none">
        <polygon points="48,12 80,30 80,66 48,84 16,66 16,30"/>
        <polygon points="48,12 80,66 16,66"/>
        <polygon points="48,84 80,30 16,30"/>
        <line x1="48" y1="12" x2="48" y2="84"/>
        <line x1="16" y1="30" x2="80" y2="66"/>
        <line x1="80" y1="30" x2="16" y2="66"/>
      </g>
      <circle cx="48" cy="48" r="2.5" fill={color}/>
    </svg>
  ),
};

window.Marks = Marks;


// Section components for Zeeshan's site.
const { useState, useEffect, useRef } = React;

// ─── Layout primitives ─────────────────────────────────────────────────────

const Container = ({ children, style }) => (
  <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 32px", ...style }}>{children}</div>
);

const SectionLabel = ({ index, kicker, title }) => (
  <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, alignItems: "baseline", marginBottom: 36 }}>
    <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-3)", textTransform: "uppercase", paddingTop: 8 }}>
      §&nbsp;{String(index).padStart(2, "0")}&nbsp;·&nbsp;{kicker}
    </div>
    <h2 className="serif" style={{ margin: 0, fontSize: "clamp(34px, 4.6vw, 56px)", fontWeight: 400, lineHeight: 1.04, letterSpacing: "-0.02em", textWrap: "balance" }}>{title}</h2>
  </div>
);

const Section = ({ id, children, style }) => (
  <section id={id} style={{ padding: "96px 0 80px", borderTop: "1px solid var(--rule)", ...style }}>
    <Container>{children}</Container>
  </section>
);

// ─── Header ───────────────────────────────────────────────────────────────

function Header() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const ids = ["work", "projects", "reading", "writing", "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  const items = [
    ["work", "Work"],
    ["projects", "Projects"],
    ["reading", "Reading"],
    ["writing", "Writing"],
    ["contact", "Contact"],
  ];
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50, background: "color-mix(in oklab, var(--paper) 88%, transparent)",
      backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
      borderBottom: "1px solid var(--rule)",
    }}>
      <Container style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 52 }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 8, background: "var(--accent)", boxShadow: "0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent)" }} />
          <span className="mono" style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.01em" }}>zeeshan.haque</span>
        </a>
        <nav style={{ display: "flex", gap: 22 }}>
          {items.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="mono" style={{
              fontSize: 11.5, letterSpacing: "0.04em",
              color: active === id ? "var(--ink)" : "var(--ink-3)",
              borderBottom: active === id ? "1px solid var(--accent)" : "1px solid transparent",
              paddingBottom: 2, transition: "color .15s, border-color .15s",
            }}>{label.toLowerCase()}</a>
          ))}
        </nav>
      </Container>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <div id="top" style={{ paddingTop: 72, paddingBottom: 72 }}>
      <Container>
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 28, display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
          <span>Founder</span>
          <span style={{ color: "var(--rule)" }}>/</span>
          <span>Computer Vision</span>
          <span style={{ color: "var(--rule)" }}>/</span>
          <span>Cloud Infrastructure</span>
          <span style={{ color: "var(--rule)" }}>/</span>
          <span>Ex-AMD</span>
          <span style={{ color: "var(--rule)" }}>/</span>
          <span>Ex-Google</span>
        </div>
        <h1 className="serif" style={{
          margin: 0, fontSize: "clamp(60px, 9.6vw, 132px)", fontWeight: 350, lineHeight: 0.94,
          letterSpacing: "-0.035em", textWrap: "balance",
        }}>
          Zeeshan&nbsp;Haque<span style={{ color: "var(--accent)" }}>.</span>
        </h1>
        <div className="serif" style={{ fontSize: "clamp(22px, 2.4vw, 30px)", lineHeight: 1.3, marginTop: 18, color: "var(--ink-2)", fontStyle: "italic", maxWidth: 820 }}>
          A decade of computer vision and infrastructure work — most recently teaching GPUs to serve language models efficiently, and teaching cameras to tell when a hospital room has actually been cleaned.
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)", gap: 56, marginTop: 72, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, color: "var(--ink-2)", fontSize: 17, lineHeight: 1.65, maxWidth: 56 + "ch" }}>
            <p style={{ margin: 0 }}>I'm an engineer based in Los Angeles. I started in image processing at Samsung, spent two years putting SLAM onto a one-watt vision processor at Nod Labs, then six years between Google, Greater Industries, Dirac, AMD and Mynatek building the infra that lets vision models, LLMs, and supply-chain simulations actually run in production.</p>
            <p style={{ margin: 0 }}>In 2025 I started <strong style={{ fontWeight: 600 }}>Leka AI</strong>, a consultancy for teams that have outgrown their architecture and need someone to draw the next one — and stay long enough to see it survive the on-call rotation.</p>
          </div>
          <aside style={{ borderLeft: "1px solid var(--rule)", paddingLeft: 28, display: "flex", flexDirection: "column", gap: 22 }}>
            <div>
              <div style={{ position: "relative", width: "100%", maxWidth: 260, aspectRatio: "1 / 1", marginLeft: "auto", marginRight: "auto" }}>
                <image-slot
                  id="zh-portrait"
                  src="portrait.jpg"
                  shape="circle"
                  placeholder="Drop a new photo to replace"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    background: "color-mix(in oklab, var(--tint) 70%, var(--paper))",
                  }}
                ></image-slot>
              </div>
            </div>
            <hr/>
            <div>
              <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 8 }}>Currently</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8, fontSize: 14.5 }}>
                <li><span style={{ color: "var(--accent)", marginRight: 8 }}>→</span>Leading <em>Leka AI</em>, taking on architecture engagements</li>
                <li><span style={{ color: "var(--accent)", marginRight: 8 }}>→</span>Writing about LLM serving on heterogeneous GPUs</li>
                <li><span style={{ color: "var(--accent)", marginRight: 8 }}>→</span>Reading <em>Database Internals</em> (slowly)</li>
              </ul>
            </div>
            <hr/>
            <div>
              <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 8 }}>Past lives</div>
              <div className="mono" style={{ fontSize: 12, lineHeight: 1.8, color: "var(--ink-2)" }}>
                AMD · Google · Mynatek<br/>Dirac · Nod Labs · Samsung
              </div>
            </div>
            <hr/>
            <div>
              <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 8 }}>Languages</div>
              <div className="mono" style={{ fontSize: 12, lineHeight: 1.8, color: "var(--ink-2)" }}>
                English · Bengali · Hindi<br/>· Arabic (a little) · French (a little)
              </div>
            </div>
          </aside>
        </div>
        <figure style={{ margin: "84px 0 0", position: "relative" }}>
          <img src="banner.jpg" alt="Grand Canyon, viewing from the South Rim" style={{ display: "block", width: "100%", height: "clamp(180px, 24vw, 320px)", objectFit: "cover", filter: "saturate(0.92) contrast(1.02)" }} />
          <figcaption className="mono" style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 11, letterSpacing: "0.08em", color: "var(--ink-3)", textTransform: "uppercase" }}>
            <span>Fig. 01 &nbsp;·&nbsp; The Grand Canyon, South Rim</span>
            <span>Where I think best.</span>
          </figcaption>
        </figure>
      </Container>
    </div>
  );
}

// ─── Work ─────────────────────────────────────────────────────────────────

function Work() {
  const [open, setOpen] = useState(() => new Set([0, 1, 2]));
  const toggle = (i) => {
    setOpen(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };
  return (
    <Section id="work">
      <SectionLabel index={1} kicker="Selected work" title="Ten years of building things that need to keep running on Monday morning." />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {ROLES.map((r, i) => {
          const isOpen = open.has(i);
          return (
            <button key={i} onClick={() => toggle(i)} style={{
              textAlign: "left", display: "grid",
              gridTemplateColumns: "120px 1fr auto", gap: 32, alignItems: "baseline",
              padding: "22px 0", borderTop: "1px solid var(--rule)", width: "100%",
              cursor: "pointer",
            }}>
              <div className="mono" style={{ fontSize: 12, letterSpacing: "0.04em", color: "var(--ink-3)", paddingTop: 6 }}>{r.year}</div>
              <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
                  <span className="serif" style={{ fontSize: 26, fontWeight: 500, letterSpacing: "-0.015em" }}>{r.co}</span>
                  <span style={{ fontSize: 14, color: "var(--ink-3)" }}>{r.role}</span>
                  <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>·&nbsp;{r.where}</span>
                </div>
                <div style={{
                  display: "grid",
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  transition: "grid-template-rows .35s ease, opacity .25s",
                  opacity: isOpen ? 1 : 0,
                }}>
                  <div style={{ overflow: "hidden" }}>
                    <ul style={{ margin: "16px 0 12px", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8, color: "var(--ink-2)", fontSize: 15.5, lineHeight: 1.55, maxWidth: "62ch" }}>
                      {r.notes.map((n, j) => (
                        <li key={j} style={{ display: "grid", gridTemplateColumns: "16px 1fr", gap: 8 }}>
                          <span style={{ color: "var(--accent)" }}>—</span>
                          <span>{n}</span>
                        </li>
                      ))}
                    </ul>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 14 }}>
                      {r.stack.map((s, j) => (
                        <span key={j} className="mono" style={{
                          fontSize: 10.5, padding: "3px 8px", border: "1px solid var(--rule)",
                          borderRadius: 999, color: "var(--ink-2)",
                        }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mono" style={{ fontSize: 18, color: "var(--ink-3)", paddingTop: 4, transition: "transform .3s", transform: isOpen ? "rotate(45deg)" : "rotate(0)" }}>+</div>
            </button>
          );
        })}
        <div style={{ borderTop: "1px solid var(--rule)" }} />
      </div>
    </Section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────

function Projects() {
  return (
    <Section id="projects">
      <SectionLabel index={2} kicker="Projects & problems" title="Six problems that taught me something I hadn't expected to learn." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "1px", background: "var(--rule)", border: "1px solid var(--rule)" }}>
        {PROJECTS.map((p, i) => {
          const Mark = Marks[p.mark];
          return (
            <article key={p.id} style={{ background: "var(--paper)", padding: 32, display: "flex", flexDirection: "column", gap: 18, minHeight: 360 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
                <div className="mono" style={{ fontSize: 11, letterSpacing: "0.04em", color: "var(--ink-3)", textTransform: "uppercase" }}>
                  P/{String(i + 1).padStart(2, "0")} &nbsp;·&nbsp; {p.where} &nbsp;·&nbsp; {p.year}
                </div>
                <div style={{ color: "var(--accent)", lineHeight: 0 }}>
                  <Mark size={64} color="currentColor" tint="transparent" />
                </div>
              </div>
              <h3 className="serif" style={{ margin: 0, fontSize: 28, fontWeight: 500, letterSpacing: "-0.015em", lineHeight: 1.15 }}>{p.title}</h3>
              <p style={{ margin: 0, color: "var(--ink-2)", fontSize: 14.5, lineHeight: 1.6 }}>{p.blurb}</p>
              <div style={{ marginTop: "auto", display: "flex", gap: 6, flexWrap: "wrap", paddingTop: 12 }}>
                {p.tags.map((t, j) => (
                  <span key={j} className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)" }}>#{t.toLowerCase().replace(/\s+/g, "-")}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

// ─── Reading Room ─────────────────────────────────────────────────────────

function Reading() {
  const [filter, setFilter] = useState("all");
  const filters = ["all", "daily", "weekly", "deep-dives"];
  const buckets = {
    daily: ["Hacker News", "GitHub feed", "Deep Research"],
    weekly: ["Indie Hackers", "HackerNoon", "InterviewBit"],
    "deep-dives": ["Algomaster", "System Design One", "Hello Interview"],
  };
  const visible = filter === "all" ? READING : READING.filter(r => buckets[filter]?.includes(r.name));
  return (
    <Section id="reading">
      <SectionLabel index={3} kicker="Reading room" title="What I actually read, when, and why I bother." />
      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, marginBottom: 28, alignItems: "baseline" }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-3)", textTransform: "uppercase" }}>Filter</div>
        <div style={{ display: "flex", gap: 4, padding: 4, border: "1px solid var(--rule)", borderRadius: 999, width: "fit-content", background: "color-mix(in oklab, var(--tint) 60%, var(--paper))" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} className="mono" style={{
              fontSize: 11.5, padding: "6px 12px", borderRadius: 999,
              background: filter === f ? "var(--ink)" : "transparent",
              color: filter === f ? "var(--paper)" : "var(--ink-2)",
              transition: "background .15s, color .15s",
            }}>{f}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: 0, borderTop: "1px solid var(--rule)" }}>
        {visible.map((r, i) => (
          <a key={r.name} href={r.url} target="_blank" rel="noopener" style={{
            borderBottom: "1px solid var(--rule)",
            borderRight: i % 2 === 0 ? "1px solid var(--rule)" : "none",
            padding: "26px 28px", display: "flex", flexDirection: "column", gap: 12,
            transition: "background .15s", cursor: "pointer",
          }} onMouseEnter={(e) => e.currentTarget.style.background = "color-mix(in oklab, var(--tint) 40%, transparent)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
              <h3 className="serif" style={{ margin: 0, fontSize: 24, fontWeight: 500, letterSpacing: "-0.015em" }}>{r.name}</h3>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>↗</span>
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.02em" }}>{r.host}</div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--ink-2)" }}>{r.why}</p>
            <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "auto", paddingTop: 12 }}>
              cadence · {r.visit}
            </div>
            {r.saved.length > 0 && (
              <ul style={{ margin: "8px 0 0", padding: "12px 0 0", listStyle: "none", display: "flex", flexDirection: "column", gap: 6, borderTop: "1px dashed var(--rule)" }}>
                {r.saved.map((s, j) => (
                  <li key={j} style={{ fontSize: 13, color: "var(--ink-2)", display: "grid", gridTemplateColumns: "auto 1fr", gap: 10, alignItems: "baseline" }}>
                    <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: 70 }}>[{s.k}]</span>
                    <span>{s.t}</span>
                  </li>
                ))}
              </ul>
            )}
          </a>
        ))}
      </div>
      <div className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 24, textAlign: "right" }}>
        Curated from <em>"7 Websites I Visit Every Day as a 9–5 Software Engineer"</em> · Nov 2025, and my own bookmarks.
      </div>
    </Section>
  );
}

// ─── Writing / Portfolio ──────────────────────────────────────────────────

function Writing() {
  return (
    <Section id="writing">
      <SectionLabel index={4} kicker="Writing & portfolio" title="Papers, fragments, and the things I keep coming back to." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 18 }}>Publications</div>
          <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column" }}>
            {PUBLICATIONS.map((p, i) => (
              <li key={i} style={{ display: "grid", gridTemplateColumns: "48px 1fr 64px", gap: 12, padding: "16px 0", borderTop: "1px solid var(--rule)", alignItems: "baseline" }}>
                <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>0{i + 1}</span>
                <div>
                  <div className="serif" style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.3, textWrap: "balance" }}>{p.title}</div>
                  <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 4 }}>{p.venue}</div>
                </div>
                <span className="mono" style={{ fontSize: 12, color: "var(--ink-2)", textAlign: "right" }}>{p.year}</span>
              </li>
            ))}
            <li style={{ borderTop: "1px solid var(--rule)" }} />
          </ol>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 18 }}>Notes to self</div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 0 }}>
            {NOTES.map((n, i) => (
              <li key={i} className="serif" style={{
                padding: "20px 0", borderTop: "1px solid var(--rule)",
                fontSize: 19, lineHeight: 1.4, fontStyle: "italic", color: "var(--ink-2)", letterSpacing: "-0.005em",
                textWrap: "pretty",
              }}>
                <span style={{ color: "var(--accent)", fontStyle: "normal", fontFamily: "var(--mono)", fontSize: 11, marginRight: 12, verticalAlign: "0.18em" }}>{String(i + 1).padStart(2, "0")}</span>
                "{n.t}"
              </li>
            ))}
            <li style={{ borderTop: "1px solid var(--rule)" }} />
          </ul>
        </div>
      </div>
      <Musings/>
    </Section>
  );
}

// ─── Musings (drafts/planned posts) ───────────────────────────────────────

const STATUS_STYLES = {
  drafting:   { color: "var(--accent)",   dot: "var(--accent)",   label: "drafting" },
  outlining:  { color: "var(--ink-2)",    dot: "var(--ink-2)",    label: "outlining" },
  planned:    { color: "var(--ink-3)",    dot: "var(--ink-3)",    label: "planned" },
};

function Musings() {
  return (
    <div style={{ marginTop: 88 }}>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.2fr)", gap: 56, alignItems: "baseline", marginBottom: 28 }}>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 14 }}>
            Musings &nbsp;·&nbsp; coming to Medium
          </div>
          <h3 className="serif" style={{ margin: 0, fontSize: "clamp(28px, 3.4vw, 40px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.08, textWrap: "balance" }}>
            Pieces I've been sketching at the edges of notebooks.
          </h3>
        </div>
        <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.6, color: "var(--ink-2)", maxWidth: "54ch" }}>
          A working list of essays I intend to publish. Some are in drafts; some are still arguments I'm having with myself. Subscribe nowhere — just check back, or nudge me about the one you'd like read first.
        </p>
      </div>
      <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", borderTop: "1px solid var(--rule)" }}>
        {MUSINGS.map((m, i) => {
          const s = STATUS_STYLES[m.status] || STATUS_STYLES.planned;
          return (
            <li key={i} style={{ borderBottom: "1px solid var(--rule)" }}>
              <a href={m.url} target="_blank" rel="noopener" style={{
                display: "grid",
                gridTemplateColumns: "56px minmax(0,1.4fr) minmax(0,1fr) 90px 32px",
                gap: 24, alignItems: "baseline",
                padding: "22px 0", transition: "background .15s, padding .2s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "color-mix(in oklab, var(--tint) 35%, transparent)"; e.currentTarget.style.paddingLeft = "12px"; e.currentTarget.style.paddingRight = "12px"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.paddingLeft = "0"; e.currentTarget.style.paddingRight = "0"; }}
              >
                <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.04em" }}>M/{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div className="serif" style={{ fontSize: 21, fontWeight: 500, letterSpacing: "-0.015em", lineHeight: 1.25, textWrap: "balance" }}>{m.title}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
                    {m.tags.map((t, j) => (
                      <span key={j} className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)" }}>#{t}</span>
                    ))}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "var(--ink-2)" }}>{m.blurb}</p>
                <div className="mono" style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: s.color }}>
                    <span style={{ width: 6, height: 6, borderRadius: 6, background: s.dot, display: "inline-block" }} />
                    {s.label}
                  </span>
                  <span style={{ color: "var(--ink-3)" }}>{m.readMin} min read</span>
                </div>
                <span className="mono" style={{ fontSize: 14, color: "var(--ink-3)", textAlign: "right" }}>↗</span>
              </a>
            </li>
          );
        })}
      </ol>
      <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 18, textAlign: "right", letterSpacing: "0.02em" }}>
        Want me to prioritize one of these? &nbsp;<a href="mailto:zhaque.mail@gmail.com?subject=Write%20this%20one%20next" className="link">send a nudge ↗</a>
      </div>
    </div>
  );
}

// ─── Contact / Footer ─────────────────────────────────────────────────────

function Contact() {
  return (
    <Section id="contact" style={{ borderBottom: "1px solid var(--rule)" }}>
      <SectionLabel index={5} kicker="Contact" title="Open to architecture engagements, fractional CTO work, and good conversations." />
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 56 }}>
        <div>
          <p className="serif" style={{ fontSize: 22, lineHeight: 1.45, margin: 0, color: "var(--ink-2)", maxWidth: "44ch", textWrap: "pretty" }}>
            If you're scaling past the architecture that got you here, or wrestling with vision / LLM infrastructure that's outgrown its prototype — I'd like to hear about it.
          </p>
        </div>
        <div className="mono" style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 13 }}>
          <Row label="Email" value="zhaque.mail@gmail.com" href="mailto:zhaque.mail@gmail.com" />
          <Row label="LinkedIn" value="/in/zeeshanhaque21" href="https://linkedin.com/in/zeeshanhaque21" />
          <Row label="Location" value="Los Angeles, CA" />
          <Row label="Time" value="Pacific (UTC−8)" />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 84, paddingTop: 24, borderTop: "1px solid var(--rule)" }} className="mono">
        <span style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.06em" }}>© Zeeshan Haque · MMXXVI</span>
        <span style={{ fontSize: 11, color: "var(--ink-3)" }}>Hand-built · No template · No tracker</span>
      </div>
    </Section>
  );
}

function Row({ label, value, href }) {
  const Tag = href ? "a" : "span";
  return (
    <div style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 16, padding: "10px 0", borderBottom: "1px dashed var(--rule)" }}>
      <span style={{ color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10.5 }}>{label}</span>
      <Tag href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noopener" className={href ? "link" : ""} style={{ fontSize: 13, color: "var(--ink)" }}>
        {value}
      </Tag>
    </div>
  );
}

Object.assign(window, { Header, Hero, Work, Projects, Reading, Writing, Contact });


// Main app for Zeeshan's site.
const { useState: useS } = React;

const PALETTES = {
  paper: {
    label: "Paper",
    "--paper":"#f1ebdd","--ink":"#1a1612","--ink-2":"#3d352c","--ink-3":"#6e6356",
    "--rule":"#1a161226","--accent":"#c2533a","--tint":"#e8dfca","--tint-2":"#dccfb3",
  },
  carbon: {
    label: "Carbon",
    "--paper":"#0f0d0b","--ink":"#ece4d4","--ink-2":"#c4bba8","--ink-3":"#8a8170",
    "--rule":"#ece4d426","--accent":"#e07a5f","--tint":"#1c1814","--tint-2":"#2a241d",
  },
  linen: {
    label: "Linen",
    "--paper":"#f7f2e8","--ink":"#231d1d","--ink-2":"#4a3c3c","--ink-3":"#7a6968",
    "--rule":"#231d1d26","--accent":"#8a2727","--tint":"#ece2d0","--tint-2":"#d8c9b3",
  },
  slate: {
    label: "Slate",
    "--paper":"#eef0ee","--ink":"#152025","--ink-2":"#37454c","--ink-3":"#6a7780",
    "--rule":"#15202526","--accent":"#2e6f6a","--tint":"#dde2e0","--tint-2":"#c5cdca",
  },
};

const TYPESETS = {
  editorial: {
    label: "Editorial",
    "--serif":'"Newsreader",ui-serif,Georgia,serif',
    "--sans":'"Geist",ui-sans-serif,system-ui,sans-serif',
    "--mono":'"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace',
  },
  technical: {
    label: "Technical",
    "--serif":'"JetBrains Mono",ui-monospace,monospace',
    "--sans":'"JetBrains Mono",ui-monospace,monospace',
    "--mono":'"JetBrains Mono",ui-monospace,monospace',
  },
  manuscript: {
    label: "Manuscript",
    "--serif":'"Newsreader",ui-serif,Georgia,serif',
    "--sans":'"Newsreader",ui-serif,Georgia,serif',
    "--mono":'"JetBrains Mono",ui-monospace,monospace',
  },
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "paper",
  "typeset": "editorial",
  "accent": "#c2533a"
}/*EDITMODE-END*/;

function applyVars(palette, typeset, accent) {
  const root = document.documentElement;
  const P = PALETTES[palette] || PALETTES.paper;
  const T = TYPESETS[typeset] || TYPESETS.editorial;
  Object.entries(P).forEach(([k, v]) => { if (k.startsWith("--")) root.style.setProperty(k, v); });
  Object.entries(T).forEach(([k, v]) => { if (k.startsWith("--")) root.style.setProperty(k, v); });
  if (accent) root.style.setProperty("--accent", accent);
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  React.useEffect(() => {
    applyVars(t.palette, t.typeset, t.accent);
  }, [t.palette, t.typeset, t.accent]);

  return (
    <>
      <Header/>
      <Hero/>
      <Work/>
      <Projects/>
      <Reading/>
      <Writing/>
      <Contact/>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Palette" />
        <TweakRadio
          label="Theme"
          value={t.palette}
          options={Object.keys(PALETTES)}
          onChange={(v) => setTweak("palette", v)}
        />
        <TweakColor
          label="Accent"
          value={t.accent}
          options={["#c2533a", "#e07a5f", "#8a2727", "#2e6f6a", "#3a4d8a", "#8d6e30"]}
          onChange={(v) => setTweak("accent", v)}
        />
        <TweakSection label="Typography" />
        <TweakRadio
          label="Voice"
          value={t.typeset}
          options={Object.keys(TYPESETS)}
          onChange={(v) => setTweak("typeset", v)}
        />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);

