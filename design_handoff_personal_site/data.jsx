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
