import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  PhoneCall,
  PlayCircle,
  RotateCcw,
  ShieldCheck,
  Sun,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import {
  COMPANY,
  COMPANY_METRICS,
  FAQS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  type CompanyProject,
  type ProjectCategory,
} from "./data/companyData";
import { HERO_SOLAR_IMG, PORTRAIT_IMG } from "./data/bundledAssets";
import { SolarBusLayer, type SolarStage } from "./components/SolarBusLayer";
import { CircuitBlock } from "./components/CircuitBlock";
import { FieldPhotoAccordion, SpotlightCard, StudioChrome } from "./components/StudioMotion";
import { CompanyLoadEstimator } from "./components/CompanyLoadEstimator";
import { ProjectCaseModal } from "./components/ProjectCaseModal";

const CIRCUIT_IDS = [
  "aes-hero",
  "aes-services",
  "aes-gallery",
  "aes-projects",
  "aes-estimator",
  "aes-about",
  "aes-contact",
];

const NAV_ITEMS = [
  { label: "Services", href: "#services", id: "services" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Estimator", href: "#estimator", id: "estimator" },
  { label: "Process", href: "#about", id: "about" },
  { label: "FAQ", href: "#faq", id: "faq" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const SERVICE_ICONS = [Sun, BatteryCharging, Zap, Cpu, Lightbulb, Wrench, ShieldCheck];
const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Solar",
  "Inverters",
  "Electrical",
  "Commercial",
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<CompanyProject | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [legalModal, setLegalModal] = useState<"privacy" | "warranty" | null>(null);

  // Quote form state (routes cleanly to WhatsApp)
  const [quoteName, setQuoteName] = useState("");
  const [quoteLocation, setQuoteLocation] = useState("");
  const [quoteService, setQuoteService] = useState(SERVICES[0].title);
  const [quoteNote, setQuoteNote] = useState("");

  // Solar bus state
  const [solarStage, setSolarStage] = useState<SolarStage>(0);
  const [energizedIds, setEnergizedIds] = useState<Set<string>>(new Set());
  const [activeCircuitId, setActiveCircuitId] = useState<string | null>(null);
  const [statusText, setStatusText] = useState("PV ARRAY · ONLINE");
  const [isBusy, setIsBusy] = useState(true);
  const [replayNonce, setReplayNonce] = useState(0);

  const timersRef = useRef<number[]>([]);
  const busReadyRef = useRef(false);
  const queueRef = useRef<string[]>([]);
  const queuedSetRef = useRef<Set<string>>(new Set());
  const energizedRef = useRef<Set<string>>(new Set());
  const processingRef = useRef(false);

  const circuitIds = useMemo(() => CIRCUIT_IDS, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 32);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);

      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 165) current = item.id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  const processQueue = useCallback(() => {
    if (!busReadyRef.current || processingRef.current) return;
    const nextId = queueRef.current.shift();
    if (!nextId) {
      setActiveCircuitId(null);
      setIsBusy(false);
      setStatusText(
        energizedRef.current.size >= circuitIds.length
          ? "GRID ONLINE · 230V AC"
          : "SCROLL TO ENERGIZE"
      );
      return;
    }
    if (energizedRef.current.has(nextId)) {
      processQueue();
      return;
    }

    processingRef.current = true;
    setIsBusy(true);
    setActiveCircuitId(nextId);
    const idx = Math.max(0, circuitIds.indexOf(nextId)) + 1;
    setStatusText(`ENERGIZING CKT-${String(idx).padStart(2, "0")}`);

    const t1 = window.setTimeout(() => {
      energizedRef.current.add(nextId);
      setEnergizedIds(new Set(energizedRef.current));
    }, 180);

    const t2 = window.setTimeout(() => {
      processingRef.current = false;
      processQueue();
    }, 340);

    timersRef.current.push(t1, t2);
  }, [circuitIds]);

  const enqueueCircuit = useCallback(
    (cid: string) => {
      if (energizedRef.current.has(cid) || queuedSetRef.current.has(cid)) return;
      queuedSetRef.current.add(cid);
      queueRef.current.push(cid);
      processQueue();
    },
    [processQueue]
  );

  useEffect(() => {
    clearTimers();
    busReadyRef.current = false;
    queueRef.current = [];
    queuedSetRef.current = new Set();
    energizedRef.current = new Set();
    processingRef.current = false;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion && replayNonce === 0) {
      busReadyRef.current = true;
      energizedRef.current = new Set(circuitIds);
      setSolarStage(4);
      setEnergizedIds(new Set(circuitIds));
      setActiveCircuitId(null);
      setStatusText("GRID ONLINE · 230V AC");
      setIsBusy(false);
      return;
    }

    setSolarStage(0);
    setEnergizedIds(new Set());
    setActiveCircuitId(null);
    setIsBusy(true);
    setStatusText("PV ARRAY · INIT");

    const schedule = (ms: number, fn: () => void) => {
      timersRef.current.push(window.setTimeout(fn, ms));
    };

    schedule(40, () => {
      setSolarStage(1);
      setStatusText("PV ARRAY · ONLINE");
    });
    schedule(150, () => {
      setSolarStage(2);
      setStatusText("MPPT · DC LOCK");
    });
    schedule(260, () => {
      setSolarStage(3);
      setStatusText("LiFePO4 · BUS READY");
    });
    schedule(370, () => {
      setSolarStage(4);
      setStatusText("INVERTER · 230V AC");
      busReadyRef.current = true;
      if (circuitIds[0]) enqueueCircuit(circuitIds[0]);
      processQueue();
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cid = entry.target.getAttribute("data-circuit-target");
            if (cid) enqueueCircuit(cid);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    const raf = window.requestAnimationFrame(() => {
      document.querySelectorAll("[data-circuit-target]").forEach((node) => observer.observe(node));
    });

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      clearTimers();
    };
  }, [circuitIds, replayNonce, enqueueCircuit, processQueue]);

  const handlePowerAll = () => {
    clearTimers();
    busReadyRef.current = true;
    queueRef.current = [];
    processingRef.current = false;
    energizedRef.current = new Set(circuitIds);
    setSolarStage(4);
    setEnergizedIds(new Set(circuitIds));
    setActiveCircuitId(null);
    setIsBusy(false);
    setStatusText("GRID ONLINE · 230V AC");
  };

  const handleReplay = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    setReplayNonce((n) => n + 1);
  };

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${COMPANY.name},`,
      quoteName ? `Name: ${quoteName}` : null,
      quoteLocation ? `Location: ${quoteLocation}` : null,
      `Service Needed: ${quoteService}`,
      quoteNote ? `Details: ${quoteNote}` : null,
    ].filter(Boolean);
    const url = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#06090D] text-slate-100">
      <StudioChrome />

      {/* Shrinking Frosted-Glass Sticky Header */}
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          isScrolled
            ? "border-amber-500/30 bg-[#06090D]/82 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
            : "border-white/10 bg-[#06090D]/95 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? "min-h-[56px]" : "min-h-[70px]"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <div className="h-8 w-8 rounded-md bg-amber-500 text-slate-950 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              <Zap className="h-4 w-4 fill-current" />
            </div>
            <div>
              <span className="block font-display text-base font-extrabold uppercase tracking-wide text-white leading-none">
                {COMPANY.shortName}
              </span>
              <span className="block font-mono text-[9.5px] uppercase tracking-widest text-amber-400/90 mt-0.5">
                Systems LTD · {COMPANY.rcNumber}
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-xs font-medium tracking-wide transition ${
                    active ? "text-amber-300" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-amber-400 transition-transform duration-200 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Chat on WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden rounded-lg border border-white/15 p-2 text-slate-300 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute left-0 bottom-0 h-[2px] w-full origin-left bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-200 pointer-events-none"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#06090D]/98 px-4 py-4 space-y-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-lg px-3 py-2 text-sm ${
                  activeSection === item.id
                    ? "bg-amber-500/15 text-amber-300"
                    : "text-slate-200 hover:bg-white/5"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        )}
      </header>

      <SolarBusLayer
        activeCircuitId={activeCircuitId}
        solarStage={solarStage}
        energizedCount={energizedIds.size}
        totalCount={circuitIds.length}
        statusText={statusText}
        isBusy={isBusy}
        onPowerAll={handlePowerAll}
        onReplay={handleReplay}
      />

      <main className="flex-1">
        {/* CKT-01: Single, Rock-Solid Hero (Zero Carousel Overlap, Single H1) */}
        <CircuitBlock
          circuitId="aes-hero"
          circuitCode="CKT-01 · MAIN FEEDER"
          voltageLabel="230V / 400V AC"
          energized={energizedIds.has("aes-hero")}
          active={activeCircuitId === "aes-hero"}
        >
          <section id="top" className="relative overflow-hidden bg-[#06090D] spec-grid-bg">
            <div aria-hidden="true" className="hero-shafts pointer-events-none absolute inset-0" />
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-10 top-6 font-display text-[115px] sm:text-[185px] font-extrabold uppercase leading-none tracking-tight text-white/[0.025]"
            >
              AES · 230V
            </div>

            <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-18 lg:pb-24">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-amber-300 mb-6">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    {COMPANY.coverage} · Est. {COMPANY.foundedYear}
                  </div>

                  <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold uppercase text-white leading-[0.98] mb-5">
                    Reliable Solar, Inverter &amp; Electrical Systems Built to Last.
                  </h1>

                  <p className="text-sm sm:text-base lg:text-[17px] text-slate-300 leading-relaxed max-w-2xl mb-8">
                    {COMPANY.name} designs, installs, and maintains hybrid solar plants, lithium
                    and tubular inverter banks, switchboard upgrades, smart lighting, and 5–500 kVA
                    ATS changeover systems for homes and businesses across Southwest Nigeria.
                  </p>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={COMPANY.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_10px_28px_rgba(245,158,11,0.24)] hover:bg-amber-400 transition"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Book Site Audit on WhatsApp
                    </a>
                    <a
                      href="#estimator"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-100 hover:border-amber-400/60 hover:text-white transition"
                    >
                      Size Your Solar System
                      <ArrowRight className="h-4 w-4 text-amber-400" />
                    </a>
                    <a
                      href={COMPANY.phoneHref}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 font-mono text-xs text-slate-300 hover:text-amber-300 transition"
                    >
                      <PhoneCall className="h-3.5 w-3.5 text-amber-400" />
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative mx-auto max-w-[360px] sm:max-w-md lg:max-w-none rounded-2xl overflow-hidden border border-white/15 bg-[#0C1219] shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
                    <img
                      src={HERO_SOLAR_IMG}
                      alt="Solar array installation by Aderoju Energy Systems LTD"
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className="w-full aspect-[4/5] object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06090D]/92 via-[#06090D]/35 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/15 bg-[#06090D]/90 backdrop-blur-md p-3.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400 truncate">
                          {COMPANY.rcNumber} · Licensed Engineers
                        </p>
                        <p className="text-xs font-semibold text-white truncate">
                          {COMPANY.officeAddress}
                        </p>
                      </div>
                      <span className="rounded bg-emerald-500/15 border border-emerald-400/35 px-2 py-0.5 font-mono text-[10px] text-emerald-300 shrink-0">
                        24/7 SUPPORT
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {COMPANY_METRICS.map((m, idx) => (
                  <SpotlightCard
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-white/[0.025] p-4 sm:p-5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400/80 mb-1">
                      0{idx + 1}
                    </p>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white leading-none">
                      {m.value}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1.5">{m.label}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>
        </CircuitBlock>

        {/* CKT-02: All 7 Company Services */}
        <CircuitBlock
          circuitId="aes-services"
          circuitCode="CKT-02 · SERVICES"
          energized={energizedIds.has("aes-services")}
          active={activeCircuitId === "aes-services"}
        >
          <section id="services" className="py-16 sm:py-22 bg-[#0A0F16] border-t border-white/10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                  01 · Core Capabilities
                </p>
                <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[1.02] mb-3">
                  Seven electrical &amp; solar disciplines under one roof.
                </h2>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  From residential lithium backup and rooftop solar arrays to commercial switchboard
                  retrofits and 500 kVA automatic transfer switches.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {SERVICES.map((svc, idx) => {
                  const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                  return (
                    <SpotlightCard
                      key={svc.id}
                      className={`rounded-2xl border border-white/10 bg-[#06090D] p-6 hover:border-amber-400/35 transition ${
                        idx === SERVICES.length - 1 ? "md:col-span-2 lg:col-span-3" : ""
                      }`}
                    >
                      <div className="flex flex-col justify-between h-full">
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-4">
                            <div className="h-10 w-10 rounded-lg bg-amber-500/10 border border-amber-400/30 text-amber-400 flex items-center justify-center">
                              <Icon className="h-5 w-5" />
                            </div>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                              {svc.code} · {svc.tag}
                            </span>
                          </div>
                          <h3 className="text-2xl font-bold uppercase text-white mb-2 leading-tight">
                            {svc.title}
                          </h3>
                          <p className="text-sm text-slate-400 leading-relaxed mb-4">
                            {svc.summary}
                          </p>
                        </div>

                        <ul className="space-y-1.5 pt-4 border-t border-white/10 text-xs text-slate-300">
                          {svc.deliverables.map((d) => (
                            <li key={d} className="flex items-start gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>
          </section>
        </CircuitBlock>

        {/* CKT-03: Interactive Expanding Real-Site Photo Gallery */}
        <CircuitBlock
          circuitId="aes-gallery"
          circuitCode="CKT-03 · FIELD ARCHIVE"
          voltageLabel="SITE PHOTOS"
          energized={energizedIds.has("aes-gallery")}
          active={activeCircuitId === "aes-gallery"}
        >
          <section id="gallery" className="py-16 sm:py-22 bg-[#06090D] border-t border-white/10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                    02 · Verified Site Work
                  </p>
                  <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[1.02]">
                    Real installations by our field engineers.
                  </h2>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Hover to expand · Tap any photo for full view
                </p>
              </div>
              <FieldPhotoAccordion />
            </div>
          </section>
        </CircuitBlock>

        {/* CKT-04: Completed Projects (Warm Light Editorial Contrast Band) */}
        <CircuitBlock
          circuitId="aes-projects"
          circuitCode="CKT-04 · CASE STUDIES"
          energized={energizedIds.has("aes-projects")}
          active={activeCircuitId === "aes-projects"}
        >
          <section id="projects" className="py-16 sm:py-22 bg-[#F5F3EE] text-slate-950 border-y border-stone-300/80">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div className="max-w-xl">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 mb-2">
                    03 · Completed Projects
                  </p>
                  <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-slate-950 leading-[1.02]">
                    Commissioned builds with measurable outcomes.
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {PROJECT_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`rounded-lg px-3.5 py-2 font-mono text-xs transition cursor-pointer ${
                        activeCategory === cat
                          ? "bg-slate-950 text-white font-semibold"
                          : "border border-stone-300 bg-white text-slate-700 hover:border-slate-600"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-7">
                {filteredProjects.map((proj) => (
                  <article
                    key={proj.slug}
                    onClick={() => setSelectedProject(proj)}
                    className="group cursor-pointer rounded-2xl border border-stone-300 bg-white overflow-hidden hover:border-slate-500 hover:shadow-lg transition flex flex-col"
                  >
                    <div className="aspect-[4/4] sm:aspect-[4/3] bg-slate-900 overflow-hidden relative">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        loading="eager"
                        decoding="sync"
                        fetchPriority="high"
                        className="h-full w-full object-cover object-center group-hover:scale-[1.025] transition duration-500"
                      />
                      <span className="absolute top-3 left-3 rounded bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] uppercase text-amber-400">
                        {proj.category} · {proj.year}
                      </span>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                          <span className="inline-flex items-center gap-1 font-mono">
                            <MapPin className="h-3.5 w-3.5 text-amber-700" />
                            {proj.location}
                          </span>
                          <span className="font-mono font-semibold text-emerald-700">
                            {proj.outcome}
                          </span>
                        </div>

                        <h3 className="text-2xl font-bold uppercase text-slate-950 group-hover:text-amber-700 transition mb-2 leading-tight">
                          {proj.title}
                        </h3>
                        <p className="text-sm text-slate-600 mb-5">{proj.summary}</p>
                      </div>

                      <div>
                        <div className="grid grid-cols-3 gap-2 rounded-xl border border-stone-200 bg-stone-50 p-3 font-mono text-xs mb-4">
                          <div>
                            <span className="block text-[10px] uppercase text-slate-400">
                              Inverter / Main
                            </span>
                            <span className="font-semibold text-slate-900">{proj.inverterSpec}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] uppercase text-slate-400">
                              Storage / Gear
                            </span>
                            <span className="font-semibold text-slate-900">{proj.storageSpec}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] uppercase text-slate-400">
                              Scope
                            </span>
                            <span className="font-semibold text-slate-900">{proj.scopeSpec}</span>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-semibold text-slate-950 group-hover:text-amber-700">
                          Inspect project log
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </CircuitBlock>

        {/* CKT-05: Interactive Load Estimator */}
        <CircuitBlock
          circuitId="aes-estimator"
          circuitCode="CKT-05 · LOAD SIZER"
          voltageLabel="MPPT CALC"
          energized={energizedIds.has("aes-estimator")}
          active={activeCircuitId === "aes-estimator"}
        >
          <section id="estimator" className="py-16 sm:py-22 bg-[#0A0F16] border-t border-white/10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-10">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                  04 · Solar &amp; Inverter Estimator
                </p>
                <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[1.02] mb-3">
                  Calculate your system size before requesting a quote.
                </h2>
                <p className="text-slate-400 text-sm sm:text-base">
                  Pick your appliances and desired backup hours to see a preliminary kVA, LiFePO4
                  storage, and solar array recommendation, then send it directly to our engineers on WhatsApp.
                </p>
              </div>
              <CompanyLoadEstimator />
            </div>
          </section>
        </CircuitBlock>

        {/* CKT-06: About Founder & 4-Step Process */}
        <CircuitBlock
          circuitId="aes-about"
          circuitCode="CKT-06 · LEADERSHIP & PROCESS"
          energized={energizedIds.has("aes-about")}
          active={activeCircuitId === "aes-about"}
        >
          <section id="about" className="py-16 sm:py-22 bg-[#06090D] border-t border-white/10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
                <div className="lg:col-span-5">
                  <div className="relative mx-auto max-w-[320px] sm:max-w-sm lg:max-w-none rounded-2xl overflow-hidden border border-white/15 bg-[#0C1219]">
                    <img
                      src={PORTRAIT_IMG}
                      alt={`${COMPANY.founderName}, ${COMPANY.founderTitle} of ${COMPANY.name}`}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className="w-full aspect-[4/5] object-cover object-top"
                    />
                    <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/15 bg-[#06090D]/90 backdrop-blur-md p-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                        {COMPANY.founderTitle}
                      </p>
                      <p className="text-sm font-semibold text-white">{COMPANY.founderName}</p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                    05 · About {COMPANY.name}
                  </p>
                  <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[1.02] mb-5">
                    Powering homes &amp; businesses since 2018.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                    {COMPANY.originStory}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <SpotlightCard className="rounded-xl border border-white/10 bg-[#0A0F16] p-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-amber-400 mb-1">
                        Licensed &amp; Certified
                      </p>
                      <p className="text-xs sm:text-sm text-slate-300">
                        Trained electrical engineers and certified solar installers delivering
                        code-compliant circuits and proper earthing.
                      </p>
                    </SpotlightCard>
                    <SpotlightCard className="rounded-xl border border-white/10 bg-[#0A0F16] p-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-amber-400 mb-1">
                        Warranty &amp; Aftercare
                      </p>
                      <p className="text-xs sm:text-sm text-slate-300">
                        Every installation includes load testing, transparent warranty support, and
                        24/7 emergency fault response.
                      </p>
                    </SpotlightCard>
                  </div>
                </div>
              </div>

              <div className="pt-12 border-t border-white/10">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                  How We Work
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-white mb-8">
                  Four clear steps from audit to handover.
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {PROCESS_STEPS.map((step) => (
                    <SpotlightCard
                      key={step.number}
                      className="rounded-xl border border-white/10 bg-[#0A0F16] p-5"
                    >
                      <p className="font-mono text-xs font-semibold text-amber-400 mb-2">
                        STEP {step.number}
                      </p>
                      <h3 className="text-xl font-bold uppercase text-white mb-2">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {step.summary}
                      </p>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </CircuitBlock>

        {/* CKT-07: FAQ + Direct Quote & 24/7 Contact */}
        <CircuitBlock
          circuitId="aes-contact"
          circuitCode="CKT-07 · FAQ & CONTACT"
          energized={energizedIds.has("aes-contact")}
          active={activeCircuitId === "aes-contact"}
        >
          <section id="faq" className="py-16 sm:py-22 bg-[#0A0F16] border-t border-white/10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-10">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                  06 · Frequently Asked Questions
                </p>
                <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[1.02]">
                  Straight answers before we inspect your site.
                </h2>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10 mb-16">
                {FAQS.map((faq, idx) => {
                  const open = openFaqIdx === idx;
                  return (
                    <div key={faq.question} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(open ? null : idx)}
                        aria-expanded={open}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="text-base sm:text-lg font-semibold text-white">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 text-amber-400 shrink-0 transition-transform duration-200 ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {open && (
                        <p className="mt-3 text-sm text-slate-300 leading-relaxed max-w-3xl">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div id="contact" className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
                    07 · Contact &amp; 24/7 Emergency Desk
                  </p>
                  <h2 className="text-4xl font-extrabold uppercase text-white leading-[1.02]">
                    Ready for dependable power?
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Reach our engineering team for residential solar, commercial inverters,
                    switchboard upgrades, or urgent electrical fault diagnosis across{" "}
                    {COMPANY.coverage}.
                  </p>

                  <div className="space-y-3 pt-2">
                    <a
                      href={COMPANY.phoneHref}
                      className="flex items-center gap-3 rounded-xl border border-amber-400/35 bg-amber-500/10 p-4 hover:bg-amber-500/15 transition"
                    >
                      <PhoneCall className="h-5 w-5 text-amber-400 shrink-0" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                          24/7 Emergency &amp; Direct Line
                        </p>
                        <p className="text-sm font-semibold text-white">{COMPANY.phoneDisplay}</p>
                      </div>
                    </a>

                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#06090D] p-4 hover:border-amber-400/50 transition"
                    >
                      <Mail className="h-5 w-5 text-amber-400 shrink-0" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Email Inquiries
                        </p>
                        <p className="text-sm font-semibold text-white">{COMPANY.email}</p>
                      </div>
                    </a>

                    <a
                      href={COMPANY.tiktokUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#06090D] p-4 hover:border-amber-400/50 transition"
                    >
                      <PlayCircle className="h-5 w-5 text-amber-400 shrink-0" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Field Videos on TikTok
                        </p>
                        <p className="text-sm font-semibold text-white">{COMPANY.tiktokHandle}</p>
                      </div>
                    </a>

                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#06090D] p-4">
                      <MapPin className="h-5 w-5 text-amber-400 shrink-0" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Head Office
                        </p>
                        <p className="text-sm font-semibold text-white">{COMPANY.officeAddress}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <form
                  onSubmit={handleQuoteSubmit}
                  className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#06090D] p-6 sm:p-8 space-y-4"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
                      Request a Site Audit or Quote
                    </p>
                    <h3 className="text-2xl font-bold uppercase text-white mt-0.5">
                      Send project details straight to WhatsApp
                    </h3>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quote-name" className="block font-mono text-[11px] uppercase text-slate-400 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={quoteName}
                        onChange={(e) => setQuoteName(e.target.value)}
                        placeholder="e.g. Mr. Adewale"
                        className="w-full rounded-lg border border-white/15 bg-[#0A0F16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-loc" className="block font-mono text-[11px] uppercase text-slate-400 mb-1.5">
                        Property Location
                      </label>
                      <input
                        id="quote-loc"
                        type="text"
                        required
                        value={quoteLocation}
                        onChange={(e) => setQuoteLocation(e.target.value)}
                        placeholder="e.g. Bodija, Ibadan / Lekki, Lagos"
                        className="w-full rounded-lg border border-white/15 bg-[#0A0F16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-svc" className="block font-mono text-[11px] uppercase text-slate-400 mb-1.5">
                      Service Required
                    </label>
                    <select
                      id="quote-svc"
                      value={quoteService}
                      onChange={(e) => setQuoteService(e.target.value)}
                      className="w-full rounded-lg border border-white/15 bg-[#0A0F16] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quote-note" className="block font-mono text-[11px] uppercase text-slate-400 mb-1.5">
                      Appliances or Project Notes
                    </label>
                    <textarea
                      id="quote-note"
                      rows={3}
                      value={quoteNote}
                      onChange={(e) => setQuoteNote(e.target.value)}
                      placeholder="Tell us what you want powered or the electrical issue you need fixed."
                      className="w-full rounded-lg border border-white/15 bg-[#0A0F16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Quote Request via WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </section>
        </CircuitBlock>
      </main>

      {/* Clean Solar & Electrical Footer (No leftover template text, no dead # links) */}
      <footer className="bg-[#05070B] border-t border-white/10 text-slate-400 pt-10 pb-22 sm:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/10 text-xs">
            <div className="lg:col-span-2">
              <p className="font-display text-lg font-extrabold uppercase text-white mb-2">
                {COMPANY.name}
              </p>
              <p className="text-slate-400 leading-relaxed max-w-md">
                Registered electrical and renewable energy engineering company ({COMPANY.rcNumber})
                delivering hybrid solar systems, lithium and tubular inverters, switchboard
                upgrades, and 24/7 fault support across {COMPANY.coverage}.
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400 mb-3">
                Quick Links
              </p>
              <ul className="space-y-2">
                {NAV_ITEMS.slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <a href={item.href} className="hover:text-white transition">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400 mb-3">
                24/7 Emergency &amp; Policies
              </p>
              <ul className="space-y-2">
                <li>
                  <a href={COMPANY.phoneHref} className="text-white font-mono hover:text-amber-300">
                    {COMPANY.phoneDisplay}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal("warranty")}
                    className="hover:text-white transition cursor-pointer"
                  >
                    Warranty &amp; Workmanship Terms
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal("privacy")}
                    className="hover:text-white transition cursor-pointer"
                  >
                    Client Privacy Notice
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs">
            <span>
              © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
            </span>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400 hover:text-amber-300 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Build
            </button>
          </div>
        </div>
      </footer>

      <ProjectCaseModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative max-w-lg w-full rounded-2xl border border-white/15 bg-[#0A0F16] p-6 sm:p-7 text-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full bg-white/5 p-1.5 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400 mb-1">
              {COMPANY.name}
            </p>
            <h3 className="text-2xl font-bold uppercase text-white mb-3">
              {legalModal === "warranty" ? "Warranty & Workmanship Terms" : "Client Privacy Notice"}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {legalModal === "warranty"
                ? "All solar panels, inverters, batteries, and switchgear supplied by Aderoju Energy Systems LTD carry full manufacturer warranty plus documented installation workmanship sign-off after load testing. Preventative maintenance and 24/7 fault support are available on request."
                : "Contact details shared via our quote form, WhatsApp line, or email are used strictly to prepare your site audit, load calculation, and installation proposal. We never sell or share client contact information with third parties."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
