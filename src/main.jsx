import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import "./styles.css";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const profile = {
  name: "Brijesh M",
  title: "AI Engineer",
  location: "Bangalore, India",
  email: "briju898@gmail.com",
  github: "https://github.com/Brijesh-m-14",
  linkedin: "https://www.linkedin.com/in/brijesh-m-4b428b226/",
  resume: "/assets/Brijesh_M_Resume.pdf",
};

const navItems = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const heroStats = [
  { value: "1,000+", label: "documents a day served by my OCR pipeline" },
  { value: "~40%", label: "extraction accuracy gain from multi-model consensus" },
  { value: "10+", label: "OCR & VLM models benchmarked in production" },
];

const scanFields = [
  { key: "name", label: "Name", value: "Brijesh M", conf: 0.99 },
  { key: "role", label: "Role", value: "AI Engineer", conf: 0.98 },
  { key: "focus", label: "Focus", value: "Document AI · LLM agents", conf: 0.96 },
  { key: "stack", label: "Stack", value: "Python · FastAPI · vLLM", conf: 0.94 },
  { key: "based_in", label: "Based in", value: "Bangalore, IN", conf: 0.97 },
  { key: "status", label: "Status", value: "Open to opportunities", conf: 0.95 },
];

const pipelineStages = [
  { title: "Intake", copy: "PDFs, scans, handwriting" },
  { title: "OCR ensemble", copy: "PaddleOCR · Surya" },
  { title: "VLM reasoning", copy: "Consensus + confidence" },
  { title: "API delivery", copy: "Validated JSON" },
];

const experience = [
  {
    company: "Sirpi Products and Services",
    role: "Python Developer",
    period: "Nov 2025 — Present",
    location: "Bangalore",
    summary:
      "Building production document AI, LLM agents and data pipelines for healthcare and public-transit products.",
    workstreams: [
      { title: "Medical Document AI & PII Redaction", project: "medical-doc-ai" },
      { title: "Conversational Transit Assistant", project: "transit-assistant" },
      { title: "Transit Operator KPI & Payout Platform", project: "kpi-platform" },
    ],
    points: [
      "Shipped an OCR + VLM pipeline that serves 1,000+ medical documents a day and cut manual data entry by over 70%.",
      "Self-hosted VLMs on GPU servers with vLLM and Ollama, fixed out-of-memory failures, and benchmarked 10+ OCR models, cutting latency by 25%.",
      "Built LangGraph + Gemini agents, async FastAPI services, and Airflow / Celery data pipelines shipped through Docker and Jenkins CI/CD.",
    ],
  },
  {
    company: "Verzeo",
    role: "Web Developer Intern",
    period: "Sep 2022 — Nov 2022",
    points: [
      "Built and maintained 10+ RESTful APIs with Node.js and MongoDB behind a production React web application.",
      "Shipped features across agile sprints as one of a 3-person full-stack team.",
    ],
  },
];

/* Every project carries the full case-file data, so any of them can be opened in the featured slot. */
const allProjects = [
  {
    id: "medical-doc-ai",
    badge: "Production · Sirpi",
    title: "Medical Document AI & PII Redaction",
    tagline: "Turning messy medical records into structured, privacy-safe data.",
    description:
      "A production OCR + VLM pipeline that extracts structured data from medical records (PDFs, scans and handwritten forms) and masks patient information at word level before anything leaves the system.",
    problem:
      "Medical records arrive as PDFs, low-quality scans and handwritten forms. Teams were keying the data in by hand, and every page carried sensitive patient information.",
    approach:
      "An OCR ensemble (PaddleOCR-VL, Surya) feeds a consensus layer that aligns OCR and VLM output, flags conflicting text and escalates hard pages to a larger Qwen3-VL model. A Presidio + spaCy/medspaCy stage, with a fine-tuned NER model for regional names, masks only the sensitive words using tightened word-level bounding boxes.",
    result:
      "Serves 1,000+ documents a day through FastAPI, with about 40% better extraction accuracy and over 70% less manual data entry.",
    metrics: [
      { value: "70%+", label: "less manual entry" },
      { value: "1,000+", label: "docs per day" },
      { value: "~40%", label: "accuracy gain" },
      { value: "25%", label: "lower latency" },
    ],
    highlights: ["Multi-model OCR + VLM consensus", "Word-level PII redaction", "Self-hosted VLMs on vLLM / Ollama", "10+ OCR models benchmarked"],
    flow: ["Scans & PDFs", "OCR ensemble", "VLM consensus", "PII redaction", "FastAPI JSON"],
    tech: ["PaddleOCR-VL", "Surya", "Qwen3-VL", "vLLM", "Presidio", "spaCy", "FastAPI", "React"],
  },
  {
    id: "intentmap",
    badge: "Personal project",
    title: "IntentMap",
    tagline: "Understand why your codebase exists, not just what it does.",
    description:
      "Ingests GitHub repositories and links every commit, file and function to its business purpose in a Neo4j knowledge graph. Six specialised Claude agents extract intent, map relationships, draft ADRs and detect technical debt, while Qdrant powers natural-language questions about the code.",
    problem:
      "In a growing codebase, the reason a file or function exists lives in old commits, closed issues and people's heads. Engineers can read what code does, but not why it was written or whether it's safe to change.",
    approach:
      "An ingestion pipeline pulls a repository's commits, files and issues. Six specialised Claude agents (orchestrator, intent analyser, relationship mapper, query agent, ADR generator and debt detector) write the results into a Neo4j knowledge graph and Qdrant vectors, served by an async FastAPI backend with live WebSocket progress.",
    result:
      "Ask \"why does PaymentService exist?\" and get an answer cited from commits, issues and ADRs. A Next.js dashboard explores the graph, drafts ADRs and flags debt, and a VS Code extension shows intent on hover.",
    metrics: [
      { value: "6", label: "specialised Claude agents" },
      { value: "6", label: "knowledge-graph node types" },
      { value: "4", label: "tech-debt signals detected" },
      { value: "20", label: "API endpoints" },
    ],
    highlights: ["Multi-agent Claude system", "Knowledge graph + semantic search", "Debt radar & ADR drafts", "VS Code extension"],
    flow: ["GitHub repo", "Claude agents", "Neo4j + Qdrant", "Next.js · VS Code"],
    tech: ["FastAPI", "Claude API", "Neo4j", "Qdrant", "Next.js 14", "React Flow", "Docker"],
  },
  {
    id: "transit-assistant",
    badge: "Production · Sirpi",
    title: "Conversational Transit Assistant",
    tagline: "Plan a journey by texting or talking to WhatsApp.",
    description:
      "An LLM-powered WhatsApp assistant that uses LangGraph and Gemini to route each message by intent to trip search, place lookup and status handlers. Voice notes go through a durable queue that transcribes, routes and resolves places in a single model call.",
    problem:
      "Riders wanted to plan trips over WhatsApp, often by sending a voice note. Free-form messages had to be mapped to the right action and to real places on the transit network.",
    approach:
      "A LangGraph graph with Gemini classifies each message's intent and routes it to trip-search, place-lookup or status handlers. Voice notes go through a durable queue that transcribes, routes and resolves places in a single model call, backed by async journey-planning APIs on PostgreSQL and OpenTripPlanner.",
    result:
      "A conversational assistant that handles both text and voice requests, with an LLM evaluation suite guarding answer quality and Docker + Jenkins CI/CD for releases.",
    metrics: [
      { value: "3", label: "intent-routed handlers" },
      { value: "1", label: "model call per voice note" },
      { value: "2", label: "input modes: text & voice" },
      { value: "CI/CD", label: "Docker + Jenkins" },
    ],
    highlights: ["Intent routing with LangGraph", "Voice-message support", "LLM evaluation suite", "Docker + Jenkins CI/CD"],
    flow: ["WhatsApp text / voice", "LangGraph router", "Gemini", "OpenTripPlanner"],
    tech: ["LangGraph", "Gemini", "FastAPI", "PostgreSQL", "Docker", "Jenkins"],
  },
  {
    id: "kpi-platform",
    badge: "Production · Sirpi",
    title: "Transit Operator KPI & Payout Platform",
    tagline: "Auditable operator payouts computed from raw operational data.",
    description:
      "Async FastAPI services compute operator KPIs, apply configurable penalty rules and produce auditable payouts per billing period behind Keycloak role-based access. Airflow and Celery pipelines ingest operational and OpenStreetMap data, validated with Great Expectations and processed with DuckDB.",
    problem:
      "Transit operators are paid on performance, so KPIs and penalties had to be computed from large volumes of operational and route data in a way that could be audited for every billing period.",
    approach:
      "Async FastAPI services (SQLAlchemy 2, asyncpg, Alembic) compute KPIs and apply configurable penalty rules behind Keycloak role-based access. Airflow and Celery + Redis pipelines ingest operational and OpenStreetMap data, validate it with Great Expectations and process it with DuckDB and PyArrow.",
    result:
      "Auditable payouts per billing period, surfaced in a React + TypeScript dashboard. Three rule engines were evaluated and Ray was benchmarked for parallel KPI runs.",
    metrics: [
      { value: "3", label: "rule engines evaluated" },
      { value: "Per period", label: "auditable payouts" },
      { value: "RBAC", label: "Keycloak access control" },
      { value: "Ray", label: "parallel KPI runs benchmarked" },
    ],
    highlights: ["Configurable penalty rules", "Validated data pipelines", "Ray benchmarked for parallel runs", "React + TypeScript dashboard"],
    flow: ["Ops + OSM data", "Airflow / Celery", "DuckDB KPIs", "Payouts"],
    tech: ["FastAPI", "Keycloak", "Airflow", "Celery", "DuckDB", "React", "TypeScript"],
  },
];

const defaultFeaturedId = allProjects[0].id;
const projectIds = new Set(allProjects.map((p) => p.id));
const projectTitle = (id) => allProjects.find((p) => p.id === id)?.title ?? id;
const caseNumber = (id) => String(allProjects.findIndex((p) => p.id === id) + 1).padStart(2, "0");

const earlierProjects = [
  {
    title: "Smart Policing System",
    copy: "Real-time suspect profiling and predictive crime monitoring with computer vision.",
    tech: ["Python", "TensorFlow", "OpenCV"],
  },
  {
    title: "Pharma Inventory & Supply Chain",
    copy: "Flask platform for live stock tracking and distribution analytics to reduce shortages.",
    tech: ["Flask", "SQL", "Analytics"],
  },
];

const skillGroups = [
  {
    key: "ai_llms",
    label: "AI & LLMs",
    core: ["LangGraph", "Claude API", "Gemini", "vLLM", "Qwen-VL / Gemma 3"],
    more: ["LangChain", "Ollama", "LiteLLM", "Prompt engineering", "LLM evals", "Hugging Face", "PyTorch", "TensorFlow", "Scikit-learn"],
    usedIn: ["medical-doc-ai", "transit-assistant", "intentmap"],
  },
  {
    key: "document_ai",
    label: "Document AI & NLP",
    core: ["PaddleOCR", "Surya", "Presidio", "OpenCV"],
    more: ["Tesseract", "PyMuPDF", "spaCy", "NER", "RapidFuzz", "MLflow"],
    usedIn: ["medical-doc-ai"],
  },
  {
    key: "backend_data",
    label: "Backend & Data",
    core: ["FastAPI", "PostgreSQL", "Celery", "Airflow"],
    more: ["SQLAlchemy", "Alembic", "Redis", "Great Expectations", "DuckDB", "Ray", "Neo4j", "Qdrant", "MongoDB"],
    usedIn: ["kpi-platform", "intentmap", "transit-assistant"],
  },
  {
    key: "frontend_devops",
    label: "Frontend & DevOps",
    core: ["React", "Next.js", "Docker"],
    more: ["TypeScript", "Tailwind CSS", "TanStack Query", "Jenkins CI/CD", "Keycloak", "AWS", "Git", "pytest"],
    usedIn: ["intentmap", "kpi-platform"],
  },
  {
    key: "languages",
    label: "Languages",
    core: ["Python", "SQL", "TypeScript"],
    more: ["JavaScript", "HTML", "CSS"],
  },
];

const marqueeItems = [
  "Python", "FastAPI", "LangGraph", "Claude API", "Gemini", "vLLM", "PaddleOCR", "Surya", "Qwen-VL",
  "Presidio", "PostgreSQL", "Airflow", "Celery", "Neo4j", "Qdrant", "React", "Next.js", "Docker",
];

const education = [
  {
    title: "B.Tech, Artificial Intelligence & Data Science",
    institution: "KGISL Institute of Technology",
    period: "2021 — 2025",
    score: "CGPA 8.31",
  },
  {
    title: "HSC / SSLC",
    institution: "BVM Global School",
    period: "2019 — 2021",
    score: "90%",
  },
];

const certifications = [
  { kind: "Certification", title: "Architecting Solutions on AWS", issuer: "Amazon Web Services", date: "Feb 2024" },
  { kind: "Certification", title: "Deep Learning and Reinforcement Learning", issuer: "IBM", date: "Oct 2023" },
  { kind: "Hackathon", title: "Intel OneAPI Hackathon — Round 2", issuer: "Intel", date: "Jan 2024" },
  { kind: "Challenge", title: "National Tomato Grand Challenge — Round 3", issuer: "Shortlisted", date: "Nov 2023" },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function getInitialTheme() {
  const preset = document.documentElement.dataset.theme;
  if (preset === "light" || preset === "dark") return preset;
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

const canViewTransition = () => typeof document.startViewTransition === "function" && !prefersReducedMotion();

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState(getInitialTheme);
  const [featuredId, setFeaturedId] = useState(defaultFeaturedId);
  const [toast, setToast] = useState("");
  const glowRef = useRef(null);
  const toastTimer = useRef(0);
  const themeRef = useRef(theme);
  const featuredRef = useRef(featuredId);
  themeRef.current = theme;
  featuredRef.current = featuredId;

  const showToast = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2200);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast("Email copied to clipboard");
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }, [showToast]);

  /* Theme switch: a circular reveal that grows out of the toggle button */
  const toggleTheme = useCallback((event) => {
    const next = themeRef.current === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      root.dataset.theme = next;
      flushSync(() => setTheme(next));
    };
    if (!canViewTransition()) {
      apply();
      return;
    }
    const rect = event?.currentTarget?.getBoundingClientRect?.();
    root.style.setProperty("--tx", `${rect ? rect.left + rect.width / 2 : window.innerWidth - 60}px`);
    root.style.setProperty("--ty", `${rect ? rect.top + rect.height / 2 : 40}px`);
    root.classList.add("theme-vt");
    const transition = document.startViewTransition(apply);
    transition.finished.finally(() => root.classList.remove("theme-vt"));
  }, []);

  const goTo = useCallback((id) => {
    setMenuOpen(false);
    const behavior = prefersReducedMotion() ? "auto" : "smooth";
    if (id === "home") {
      window.scrollTo({ top: 0, behavior });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
    }
    setActiveSection(id);
  }, []);

  /* Open any project in the featured slot.
     Perf: this used to run inside document.startViewTransition, which snapshots the whole page
     and the large featured card as bitmaps and scales/cross-fades them, and that caused the lag
     when switching cards. Now the new case simply mounts with a compositor-only
     (opacity + transform) entrance animation defined in CSS. */
  const openProject = useCallback((id) => {
    setMenuOpen(false);
    if (id !== featuredRef.current) setFeaturedId(id);
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" })
    );
  }, []);

  /* Persist theme */
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage unavailable */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#05080a" : "#f4f2eb");
  }, [theme]);

  /* Start at the top on reload */
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  /* Reveal-on-scroll */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  /* Scroll-linked state: progress bar, header, back-to-top, timeline fill.
     Perf: --scroll is written only on the two elements that read it. Writing it on <html>
     made every element on the page recalculate style on every scroll frame. Root data
     attributes are only touched when their value actually flips. */
  useEffect(() => {
    let frame = 0;
    const root = document.documentElement;
    const progressBar = document.querySelector(".scroll-progress");
    const toTop = document.querySelector(".to-top");
    const lane = document.querySelector(".timeline");
    const setFlag = (key, value) => {
      if (root.dataset[key] !== value) root.dataset[key] = value;
    };

    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const progress = max > 0 ? (y / max).toFixed(4) : "0";
      progressBar?.style.setProperty("--scroll", progress);
      toTop?.style.setProperty("--scroll", progress);
      setFlag("atTop", y < 24 ? "true" : "false");
      setFlag("showTop", y > 700 ? "true" : "false");

      if (lane) {
        const rect = lane.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const fill = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - rect.top) / rect.height));
          lane.style.setProperty("--fill", fill.toFixed(4));
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* Pointer effects: cursor glow, card spotlight, magnetic buttons.
     Perf: pointer events can fire several times per frame; batch them to one rAF. */
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    const glow = glowRef.current;
    let magnet = null;
    let spot = null;
    let frame = 0;
    let lastEvent = null;

    const release = () => {
      if (magnet) magnet.style.transform = "";
      magnet = null;
    };

    const onMove = (event) => {
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const apply = () => {
      frame = 0;
      const event = lastEvent;
      if (!event) return;
      if (glow) {
        glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
        glow.style.opacity = "1";
      }

      const surface = event.target.closest?.(".case-file, .card, .contact-card");
      if (spot && spot !== surface) {
        spot.style.removeProperty("--mx");
        spot.style.removeProperty("--my");
      }
      spot = surface;
      if (surface) {
        const rect = surface.getBoundingClientRect();
        surface.style.setProperty("--mx", `${Math.round(event.clientX - rect.left)}px`);
        surface.style.setProperty("--my", `${Math.round(event.clientY - rect.top)}px`);
      }

      if (prefersReducedMotion()) return;
      const button = event.target.closest?.(".btn");
      if (button !== magnet) release();
      if (button) {
        magnet = button;
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
        const y = (event.clientY - (rect.top + rect.height / 2)) * 0.28;
        button.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }
    };
    const onLeave = () => {
      if (glow) glow.style.opacity = "0";
      release();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  /* Any in-page link to a project (#intentmap etc.) opens it as the featured case */
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = event.target.closest?.('a[href^="#"]');
      const id = link?.getAttribute("href").slice(1);
      if (id && projectIds.has(id)) {
        event.preventDefault();
        openProject(id);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [openProject]);

  /* Keyboard: Ctrl/Cmd+K palette, Esc closes overlays */
  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenuOpen(false);
        setPaletteOpen((open) => !open);
      } else if (event.key === "Escape") {
        setMenuOpen(false);
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("scroll-lock", menuOpen || paletteOpen);
    return () => document.body.classList.remove("scroll-lock");
  }, [menuOpen, paletteOpen]);

  /* Active nav section */
  useEffect(() => {
    const ids = ["home", ...navItems.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );
    ids.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  const actions = useMemo(
    () => [
      ...[{ id: "home", label: "Home" }, ...navItems].map((item) => ({
        id: `go-${item.id}`,
        label: `Go to ${item.label}`,
        group: "Navigate",
        run: () => goTo(item.id),
      })),
      ...allProjects.map((project) => ({
        id: `project-${project.id}`,
        label: `Open case: ${project.title}`,
        group: "Projects",
        run: () => openProject(project.id),
      })),
      { id: "copy-email", label: "Copy email address", group: "Contact", run: copyEmail },
      {
        id: "send-email",
        label: "Send an email",
        group: "Contact",
        run: () => {
          window.location.href = `mailto:${profile.email}`;
        },
      },
      { id: "resume", label: "Open resume (PDF)", group: "Links", run: () => window.open(profile.resume, "_blank", "noopener") },
      { id: "github", label: "Open GitHub", group: "Links", run: () => window.open(profile.github, "_blank", "noopener") },
      { id: "linkedin", label: "Open LinkedIn", group: "Links", run: () => window.open(profile.linkedin, "_blank", "noopener") },
      {
        id: "theme",
        label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        group: "Preferences",
        run: () => toggleTheme(),
      },
    ],
    [goTo, openProject, copyEmail, toggleTheme, theme]
  );

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />

      <header className={`site-header ${menuOpen ? "is-open" : ""}`}>
        <a className="brand" href="#home" aria-label="Brijesh M, back to top" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">BM</span>
          <strong>Brijesh M</strong>
        </a>

        <nav className="site-nav" id="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "is-active" : ""}
              aria-current={activeSection === item.id ? "true" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn palette-trigger"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open command palette"
          >
            <SearchIcon />
            <kbd>{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <button
            type="button"
            className="icon-btn theme-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            className="icon-btn menu-button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      <SideNav active={activeSection} />

      {/* Memoized sections: scrolling changes activeSection (and toast/palette state) in App;
          without memo that re-rendered the entire page every time the active nav item changed. */}
      <main>
        <MemoHero />
        <MemoExperience />
        <MemoProjects featuredId={featuredId} onOpen={openProject} />
        <MemoSkills />
        <MemoEducation />
        <MemoContact onCopyEmail={copyEmail} />
      </main>

      <button type="button" className="to-top" onClick={() => goTo("home")} aria-label="Back to top">
        <span>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M8 12.5v-9M4 7l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} actions={actions} />

      <div className={`toast ${toast ? "is-visible" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}

function SideNav({ active }) {
  return (
    <nav className="side-nav" aria-label="Section progress">
      {[{ id: "home", label: "Intro" }, ...navItems].map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={active === item.id ? "is-active" : ""}
          aria-current={active === item.id ? "true" : undefined}
        >
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-top">
        <div className="hero-copy reveal">
          <p className="status-pill">
            <span className="pulse" aria-hidden="true" />
            Open to AI engineering roles · {profile.location}
          </p>
          <h1 className="hero-name">
            <span className="sr-only">{profile.name}, </span>
            <span className="name-line" aria-hidden="true">
              {[...profile.name].map((char, i) => (
                <span className="char" style={{ "--i": i }} key={i}>
                  {char === " " ? " " : char}
                </span>
              ))}
            </span>
            <span className="role-line">AI Engineer — LLMs &amp; Document AI</span>
          </h1>
          <p className="hero-lead">
            I build production systems that read messy documents, reason with LLMs and ship clean data through Python
            backends: OCR + VLM pipelines, PII redaction, LangGraph agents and the APIs around them.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              See my work
            </a>
            <a className="btn btn-secondary" href={profile.resume} target="_blank" rel="noreferrer">
              Resume <ArrowIcon />
            </a>
          </div>
        </div>

        <dl className="hero-stats reveal" aria-label="Highlights">
          {heroStats.map((stat) => (
            <div key={stat.value}>
              <dt>
                <CountUp value={stat.value} />
              </dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* reveal lives on a static wrapper: ScanConsole re-renders its own className every tick,
          which would wipe the "is-visible" class the reveal observer adds */}
      <div className="reveal">
        <ScanConsole />
      </div>

      <a className="scroll-cue" href="#experience" aria-label="Scroll to experience">
        <span />
      </a>
    </section>
  );
}

function ScanConsole() {
  const total = scanFields.length;
  const cycle = total + 3;
  const reduced = useReducedMotion();
  const consoleRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const node = consoleRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !inView) return undefined;
    const timer = window.setInterval(() => setTick((t) => (t + 1) % cycle), 1100);
    return () => window.clearInterval(timer);
  }, [reduced, inView, cycle]);

  const step = reduced ? cycle - 1 : tick;
  const extracted = Math.min(total, step);
  const stage = step === 0 ? 0 : step <= 2 ? 1 : step <= total ? 2 : 3;
  const done = stage === 3;
  const beamPos = step === 0 ? 8 : 14 + ((extracted - 0.5) / total) * 76;

  return (
    <div
      className={`scan-console ${done ? "is-done" : ""}`}
      ref={consoleRef}
      role="img"
      aria-label="Animated demo: a document is scanned, each field is extracted with a confidence score, and the result is returned as JSON."
    >
      <div className="console-bar" aria-hidden="true">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span>document-ai / live-extraction</span>
        <span className="console-step">stage {stage + 1}/4</span>
      </div>

      <div className="console-body" aria-hidden="true">
        <div className="scan-doc">
          <div className="scan-doc-head">
            <span>CANDIDATE PROFILE</span>
            <span>FORM 07-B</span>
          </div>
          {scanFields.map((field, index) => (
            <div
              key={field.key}
              className={`scan-field ${index < extracted ? "is-extracted" : ""} ${
                index === extracted - 1 && !done ? "is-current" : ""
              }`}
            >
              <span className="scan-label">{field.label}</span>
              <span className="scan-value">{field.value}</span>
              <span className="scan-conf">{field.conf.toFixed(2)}</span>
            </div>
          ))}
          <span className="scan-beam" style={{ top: `${beamPos}%` }} />
          <span className="doc-stamp">Verified</span>
        </div>

        <ol className="pipeline">
          {pipelineStages.map((item, index) => (
            <li key={item.title} className={index === stage ? "is-active" : index < stage ? "is-done" : ""}>
              <span className="pipeline-num">{index < stage ? "✓" : String(index + 1).padStart(2, "0")}</span>
              <span>
                <strong>{item.title}</strong>
                <small>{item.copy}</small>
              </span>
            </li>
          ))}
        </ol>

        <div className="code-panel scan-json">
          <div className="code-head">
            <span>output.json</span>
            <span className={`code-status ${done ? "is-ok" : ""}`}>{done ? "200 OK" : "processing…"}</span>
          </div>
          <div className="code-body">
            <div>{"{"}</div>
            {scanFields.slice(0, extracted).map((field, index) => (
              <div className="code-line" key={field.key}>
                <span className="c-key">"{field.key}"</span>
                <span className="c-punct">: </span>
                <span className="c-str">"{field.value}"</span>
                {index < extracted - 1 ? <span className="c-punct">,</span> : null}
              </div>
            ))}
            {!done ? (
              <div className="code-line">
                <span className="c-cursor" />
              </div>
            ) : null}
            <div>{"}"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

function Experience() {
  return (
    <section className="section-wrap" id="experience">
      <SectionTitle index="01" kicker="Experience" title="Where I've shipped" sub="Production AI and backend systems used by real teams." />
      <ol className="timeline">
        {experience.map((item) => (
          <li className="timeline-item reveal" key={item.company}>
            <div className="timeline-meta">
              <span className="timeline-period">{item.period}</span>
              {item.location ? <span className="timeline-location">{item.location}</span> : null}
            </div>
            <article className="card timeline-card">
              <header>
                <h3>{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
              </header>
              {item.summary ? <p className="timeline-summary">{item.summary}</p> : null}
              {item.workstreams ? (
                <div className="workstreams">
                  <span className="label">Workstreams · open the case file</span>
                  <div className="chips">
                    {item.workstreams.map((ws) => (
                      <a className="chip chip-link" href={`#${ws.project}`} key={ws.project}>
                        {ws.title}
                        <ArrowIcon />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
              <ul className="bullet-list">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

function Projects({ featuredId, onOpen }) {
  const featured = allProjects.find((p) => p.id === featuredId) ?? allProjects[0];
  const others = allProjects.filter((p) => p.id !== featured.id);

  return (
    <section className="section-wrap" id="projects">
      <SectionTitle
        index="02"
        kicker="Projects"
        title="Selected work"
        sub="Case files from production work at Sirpi, plus what I build on my own. Pick any card to open it."
      />

      {/* Static reveal wrapper: the featured case re-mounts when another project is opened */}
      <div className="reveal">
        <FeaturedCase key={featured.id} project={featured} isDefault={featured.id === defaultFeaturedId} onReset={() => onOpen(defaultFeaturedId)} />
      </div>

      <div className="project-grid reveal">
        {others.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} onOpen={onOpen} />
        ))}
      </div>

      <div className="earlier reveal">
        <h3 className="label">Earlier projects</h3>
        <div className="earlier-list">
          {earlierProjects.map((item) => (
            <article key={item.title}>
              <strong>{item.title}</strong>
              <p>{item.copy}</p>
              <span className="earlier-tech">{item.tech.join(" · ")}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function badgeClass(badge) {
  return badge.startsWith("Production") ? "badge-live" : "badge-own";
}

function FeaturedCase({ project: p, isDefault, onReset }) {
  return (
    <article className="case-file case-featured" id={p.id} aria-live="polite">
      <div className="case-head">
        <span className={`badge ${badgeClass(p.badge)}`}>{p.badge}</span>
        <span className="case-head-right">
          {!isDefault ? (
            <button type="button" className="case-reset" onClick={onReset}>
              ← Back to featured
            </button>
          ) : null}
          <span className="case-id">CASE {caseNumber(p.id)} · {isDefault ? "FEATURED" : "OPEN"}</span>
        </span>
      </div>
      <div className="case-grid">
        <div className="case-main">
          <h3>{p.title}</h3>
          <p className="case-tagline">{p.tagline}</p>
          <div className="annotations">
            <Annotation label="Problem" text={p.problem} index={0} />
            <Annotation label="Approach" text={p.approach} index={1} />
            <Annotation label="Result" text={p.result} tone="result" index={2} />
          </div>
        </div>
        <aside className="case-side">
          <div className="metric-grid">
            {p.metrics.map((m) => (
              <div className="metric" key={m.label}>
                <strong>
                  <CountUp value={m.value} />
                </strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
          <Flow steps={p.flow} />
          <TechList items={p.tech} />
        </aside>
      </div>
    </article>
  );
}

function ProjectCard({ project, index, onOpen }) {
  return (
    <article
      className="case-file case-card"
      id={project.id}
      style={{ "--i": index }}
      onClick={(event) => {
        if (event.target.closest("a, button")) return;
        onOpen(project.id);
      }}
    >
      <div className="case-head">
        <span className={`badge ${badgeClass(project.badge)}`}>{project.badge}</span>
        <span className="case-id">CASE {caseNumber(project.id)}</span>
      </div>
      <h3>{project.title}</h3>
      <p className="case-tagline">{project.tagline}</p>
      <p className="case-desc">{project.description}</p>
      <Flow steps={project.flow} />
      <ul className="highlight-list">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <TechList items={project.tech} />
      <button type="button" className="case-open" onClick={() => onOpen(project.id)}>
        <span>Open case file</span>
        <ArrowIcon />
      </button>
    </article>
  );
}

function Annotation({ label, text, tone, index }) {
  return (
    <div className={`annotation ${tone ? `annotation-${tone}` : ""}`} style={{ "--i": index }}>
      <span className="annotation-tag">{label}</span>
      <p>{text}</p>
    </div>
  );
}

function Flow({ steps }) {
  return (
    <ol className="flow" aria-label="Pipeline">
      {steps.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  );
}

function TechList({ items }) {
  return (
    <ul className="tech-list" aria-label="Tech stack">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/* Animated number: counts up from 0 when scrolled into view. Non-numeric values render as-is. */
function CountUp({ value }) {
  const ref = useRef(null);
  const parsed = useMemo(() => {
    const match = /^([^\d]*)([\d,]+)(.*)$/.exec(value);
    if (!match) return null;
    return {
      prefix: match[1],
      target: Number(match[2].replace(/,/g, "")),
      comma: match[2].includes(","),
      suffix: match[3],
    };
  }, [value]);

  const format = useCallback(
    (n) => `${parsed.prefix}${parsed.comma ? n.toLocaleString("en-US") : n}${parsed.suffix}`,
    [parsed]
  );

  const [text, setText] = useState(() => (parsed && !prefersReducedMotion() ? format(0) : value));

  useEffect(() => {
    if (!parsed || prefersReducedMotion()) {
      setText(value);
      return undefined;
    }
    const node = ref.current;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1400;
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setText(format(Math.round(parsed.target * eased)));
          if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [parsed, format, value]);

  return (
    <span className="count-up" ref={ref}>
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

function Skills() {
  const [view, setView] = useState("visual");

  return (
    <section className="section-wrap" id="skills">
      <div className="section-head-row">
        <SectionTitle index="03" kicker="Skills" title="Toolkit" sub="Grouped by what I use them for, linked to where I used them." />
        <div className="view-toggle reveal" role="group" aria-label="Skills view">
          <button type="button" aria-pressed={view === "visual"} onClick={() => setView("visual")}>
            Visual
          </button>
          <button type="button" aria-pressed={view === "json"} onClick={() => setView("json")}>
            JSON
          </button>
        </div>
      </div>

      <Marquee items={marqueeItems} />

      <div className="reveal skills-stage">
        {view === "visual" ? (
          <div className="skill-groups">
            {skillGroups.map((group, index) => (
              <article className="card skill-group" key={group.key} style={{ "--i": index }}>
                <header>
                  <h3>{group.label}</h3>
                  <span className="count">{group.core.length + group.more.length}</span>
                </header>
                <ul className="chips">
                  {group.core.map((skill) => (
                    <li className="chip chip-core" key={skill}>
                      {skill}
                    </li>
                  ))}
                  {group.more.map((skill) => (
                    <li className="chip" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
                {group.usedIn ? (
                  <p className="used-in">
                    <span>Used in</span>
                    {group.usedIn.map((id, i) => (
                      <React.Fragment key={id}>
                        <a href={`#${id}`}>{projectTitle(id)}</a>
                        {i < group.usedIn.length - 1 ? ", " : ""}
                      </React.Fragment>
                    ))}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <div className="code-panel skills-json">
            <div className="code-head">
              <span>skills.json</span>
              <span className="code-status is-ok">extracted from resume</span>
            </div>
            <div className="code-body">
              <div>{"{"}</div>
              {skillGroups.map((group, gi) => {
                const items = [...group.core, ...group.more];
                return (
                  <div className="code-line code-indent" key={group.key} style={{ animationDelay: `${gi * 70}ms` }}>
                    <span className="c-key">"{group.key}"</span>
                    <span className="c-punct">: [</span>
                    {items.map((item, i) => (
                      <React.Fragment key={item}>
                        <span className="c-str">"{item}"</span>
                        {i < items.length - 1 ? <span className="c-punct">, </span> : null}
                      </React.Fragment>
                    ))}
                    <span className="c-punct">]{gi < skillGroups.length - 1 ? "," : ""}</span>
                  </div>
                );
              })}
              <div>{"}"}</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Marquee({ items }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Education                                                           */
/* ------------------------------------------------------------------ */

function Education() {
  return (
    <section className="section-wrap" id="education">
      <SectionTitle index="04" kicker="Education" title="Education & certifications" />
      <div className="edu-layout">
        <div className="edu-list reveal">
          {education.map((item) => (
            <article className="card edu-card" key={item.title}>
              <span className="label">{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.institution}</p>
              <strong className="edu-score">{item.score}</strong>
            </article>
          ))}
        </div>
        <ul className="cert-list card reveal">
          {certifications.map((cert, index) => (
            <li key={cert.title} style={{ "--i": index }}>
              <span className="cert-kind">{cert.kind}</span>
              <strong>{cert.title}</strong>
              <span className="cert-meta">
                {cert.issuer} · {cert.date}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

function Contact({ onCopyEmail }) {
  return (
    <section className="section-wrap contact-section" id="contact">
      <div className="contact-card reveal">
        <p className="kicker">
          <span>05</span> Contact
        </p>
        <h2>Got messy data that needs to become useful? Let's talk.</h2>
        <p className="contact-lead">
          Open to AI engineering, LLM and agent systems, document AI and Python backend roles.
        </p>
        <div className="contact-row">
          <button type="button" className="email-copy" onClick={onCopyEmail}>
            <span>{profile.email}</span>
            <span className="email-copy-hint">
              <CopyIcon /> Copy
            </span>
          </button>
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>
            Email me
          </a>
        </div>
        <div className="social-row">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowIcon />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <ArrowIcon />
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer">
            Resume (PDF) <ArrowIcon />
          </a>
        </div>
      </div>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>
          Press <kbd>{isMac ? "⌘" : "Ctrl"}</kbd> <kbd>K</kbd> to jump anywhere
        </span>
      </footer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

function SectionTitle({ index, kicker, title, sub }) {
  return (
    <div className="section-title reveal">
      <p className="kicker">
        <span>{index}</span> {kicker}
      </p>
      <h2>{title}</h2>
      {sub ? <p className="section-sub">{sub}</p> : null}
    </div>
  );
}

function CommandPalette({ open, onClose, actions }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.group}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setIndex(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector(".is-active")?.scrollIntoView({ block: "nearest" });
  }, [index]);

  if (!open) return null;

  const run = (action) => {
    onClose();
    action.run();
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter" && filtered[index]) {
      event.preventDefault();
      run(filtered[index]);
    }
  };

  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="palette-search">
          <SearchIcon />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Jump to a section, project or link…"
            aria-label="Search commands"
          />
          <kbd>Esc</kbd>
        </div>
        <ul className="palette-list" ref={listRef}>
          {filtered.length ? (
            filtered.map((action, i) => (
              <li key={action.id}>
                <button
                  type="button"
                  className={i === index ? "is-active" : ""}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => run(action)}
                >
                  <span>{action.label}</span>
                  <small>{action.group}</small>
                </button>
              </li>
            ))
          ) : (
            <li className="palette-empty">No matches</li>
          )}
        </ul>
      </div>
    </div>
  );
}

/* Icons */
function ArrowIcon() {
  return (
    <svg className="icon-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="m13.2 13.2 3.6 3.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <circle cx="10" cy="10" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path
        d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <rect x="5" y="5" width="8.5" height="8.5" rx="1.8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 10.5V3.8C3 3.3 3.3 3 3.8 3h6.7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const MemoHero = React.memo(Hero);
const MemoExperience = React.memo(Experience);
const MemoProjects = React.memo(Projects);
const MemoSkills = React.memo(Skills);
const MemoEducation = React.memo(Education);
const MemoContact = React.memo(Contact);

createRoot(document.getElementById("root")).render(<App />);
