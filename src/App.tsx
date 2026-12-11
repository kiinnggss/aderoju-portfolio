import { useEffect, useState } from "react";
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  PhoneCall,
  PlayCircle,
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
  SYSTEM_PACKAGES,
  type CompanyProject,
  type ProjectCategory,
} from "./data/companyData";
import { HERO_SOLAR_IMG, INVERTER_BANK_IMG, PORTRAIT_IMG } from "./data/bundledAssets";
import {
  CompanyChrome,
  CompanyPhotoAccordion,
  EmeraldSpotlightCard,
  Reveal,
} from "./components/CompanyMotion";
import { CompanyLoadEstimator } from "./components/CompanyLoadEstimator";
import { ProjectCaseModal } from "./components/ProjectCaseModal";

const NAV_ITEMS = [
  { label: "Services", href: "#services", id: "services" },
  { label: "Packages", href: "#packages", id: "packages" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Calculator", href: "#calculator", id: "calculator" },
  { label: "About", href: "#about", id: "about" },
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
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<CompanyProject | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [legalModal, setLegalModal] = useState<"privacy" | "warranty" | null>(null);

  const [quoteName, setQuoteName] = useState("");
  const [quoteLocation, setQuoteLocation] = useState("");
  const [quoteService, setQuoteService] = useState(SERVICES[0].title);
  const [quoteNote, setQuoteNote] = useState("");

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

  const currentService = SERVICES[activeServiceIdx] ?? SERVICES[0];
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
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F16]">
      <CompanyChrome />

      {/* Top Emerald Utility Bar */}
      <div className="bg-[#062C1E] text-emerald-100 text-[11px] font-mono">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#FACC15] transition"
            >
              <PhoneCall className="h-3 w-3 text-[#FACC15]" />
              <span>24/7 Emergency: {COMPANY.phoneDisplay}</span>
            </a>
            <span className="hidden md:inline text-emerald-700">|</span>
            <span className="hidden md:inline text-emerald-200/90">{COMPANY.coverage}</span>
          </div>
          <span className="text-[#FACC15]">{COMPANY.rcNumber} · Est. {COMPANY.foundedYear}</span>
        </div>
      </div>

      {/* Shrinking White Frosted-Glass Sticky Navigation */}
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          isScrolled
            ? "border-[#CFE0D6] bg-white/88 backdrop-blur-xl shadow-[0_8px_28px_rgba(6,44,30,0.08)]"
            : "border-[#E3ECE7] bg-white"
        }`}
      >
        <div
          className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? "min-h-[58px]" : "min-h-[72px]"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <div className="h-9 w-9 rounded-xl bg-[#0A5C36] text-[#FACC15] flex items-center justify-center shadow-sm">
              <Sun className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-display text-base sm:text-lg font-bold text-[#062C1E] leading-none">
                {COMPANY.shortName}
              </span>
              <span className="block font-mono text-[9.5px] uppercase tracking-widest text-[#0A5C36] mt-0.5">
                Systems LTD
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
                  className={`relative py-1 text-sm font-medium transition ${
                    active ? "text-[#0A5C36] font-semibold" : "text-[#3D5549] hover:text-[#062C1E]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0A5C36] transition-transform duration-200 origin-left ${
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
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#0A5C36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#062C1E] transition shadow-sm"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#FACC15]" />
              Chat on WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden rounded-xl border border-[#CFE0D6] p-2 text-[#062C1E] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute left-0 bottom-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#0A5C36] via-[#10B981] to-[#EAB308] pointer-events-none"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E3ECE7] bg-white px-4 py-4 space-y-1.5 shadow-lg">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  activeSection === item.id
                    ? "bg-[#EFF6F2] text-[#0A5C36]"
                    : "text-[#1E352A] hover:bg-[#F6FAF7]"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#0A5C36] px-4 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#FACC15]" />
              Chat on WhatsApp
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Daylight Architectural Split Hero (Single H1) */}
        <section id="top" className="daylight-hero-bg border-b border-[#E3ECE7]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-18 lg:pb-22">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BFE0CD] bg-[#ECF7F0] px-3.5 py-1.5 text-xs font-semibold text-[#0A5C36] mb-6">
                  <span className="h-2 w-2 rounded-full bg-[#0A5C36]" />
                  Trusted Solar &amp; Electrical Engineers Since {COMPANY.foundedYear}
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold text-[#062C1E] leading-[1.04] mb-5">
                  Power Your Home &amp; Business Without Generator Noise.
                </h1>

                <p className="text-base sm:text-lg text-[#354B40] leading-relaxed max-w-[64ch] mb-8">
                  {COMPANY.name} engineers, installs, and maintains hybrid solar systems, lithium
                  and tubular inverter banks, switchboard upgrades, smart lighting, and 5–500 kVA
                  automatic changeover panels across {COMPANY.coverage}.
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mb-9">
                  <a
                    href={COMPANY.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A5C36] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#062C1E] transition"
                  >
                    <MessageCircle className="h-4 w-4 text-[#FACC15]" />
                    Book a Site Audit on WhatsApp
                  </a>
                  <a
                    href="#calculator"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#062C1E]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[#062C1E] hover:border-[#0A5C36] hover:bg-[#F6FAF7] transition"
                  >
                    Calculate Your System Size
                    <ArrowRight className="h-4 w-4 text-[#0A5C36]" />
                  </a>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#DCE8E1]">
                  {COMPANY_METRICS.map((m) => (
                    <div key={m.label}>
                      <p className="font-display text-xl sm:text-2xl font-bold text-[#062C1E]">
                        {m.value}
                      </p>
                      <p className="text-xs text-[#4C6257] mt-0.5 leading-snug">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Asymmetric Dual-Photo Collage */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-[440px] lg:max-w-none">
                  <div className="rounded-3xl overflow-hidden border border-[#CFE0D6] bg-[#062C1E] shadow-[0_24px_60px_rgba(6,44,30,0.16)]">
                    <img
                      src={HERO_SOLAR_IMG}
                      alt="Rooftop solar panel installation by Aderoju Energy Systems LTD"
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className="w-full aspect-[4/4] sm:aspect-[5/4] object-cover object-center"
                    />
                  </div>

                  {/* Inset real inverter wall photo (desktop & tablet) */}
                  <div className="hidden sm:block absolute -bottom-7 -left-6 w-44 rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-[#062C1E]">
                    <img
                      src={INVERTER_BANK_IMG}
                      alt="Inverter and lithium battery wall installation"
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className="w-full aspect-[4/4] object-cover"
                    />
                  </div>

                  {/* Floating 24/7 response badge */}
                  <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-5 rounded-2xl border border-[#CFE0D6] bg-white px-4 py-3 shadow-lg flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-[#FEF9C3] text-[#854D0E] flex items-center justify-center shrink-0">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#0A5C36] font-semibold">
                        24/7 Fault Desk
                      </p>
                      <p className="text-xs font-bold text-[#062C1E]">{COMPANY.officeAddress}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 7-Service Tabbed Directory */}
        <section id="services" className="py-16 sm:py-22 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl mb-10">
                <p className="font-mono text-xs uppercase tracking-widest text-[#0A5C36] font-semibold mb-2">
                  Our Services
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#062C1E] mb-3">
                  Complete solar &amp; electrical engineering for homes and commercial facilities.
                </h2>
                <p className="text-[#4C6257] text-sm sm:text-base">
                  Select any service below to inspect our scope of work, real field photography, and
                  direct booking link.
                </p>
              </div>
            </Reveal>

            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Left Service Selector */}
              <div className="lg:col-span-5 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
                {SERVICES.map((svc, idx) => {
                  const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                  const active = idx === activeServiceIdx;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      className={`shrink-0 lg:shrink text-left rounded-2xl border px-4 py-3.5 transition cursor-pointer flex items-center gap-3 ${
                        active
                          ? "border-[#0A5C36] bg-[#062C1E] text-white shadow-md"
                          : "border-[#DCE8E1] bg-[#F8FBF9] text-[#1E352A] hover:border-[#0A5C36]/50"
                      }`}
                    >
                      <div
                        className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                          active ? "bg-[#FACC15] text-[#062C1E]" : "bg-[#E6F4EC] text-[#0A5C36]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`font-mono text-[10px] uppercase tracking-wider ${
                            active ? "text-[#FACC15]" : "text-[#5C7267]"
                          }`}
                        >
                          {svc.code} · {svc.tag}
                        </p>
                        <p className="text-sm font-bold truncate">{svc.shortTitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Active Service Feature Panel */}
              <div className="lg:col-span-7 rounded-3xl border border-[#CFE0D6] bg-[#F6FAF7] overflow-hidden shadow-sm">
                <div className="aspect-[16/10] sm:aspect-[16/9] bg-[#062C1E] overflow-hidden relative">
                  <img
                    src={currentService.image}
                    alt={currentService.title}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-[#062C1E]/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FACC15]">
                    {currentService.tag}
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#062C1E] mb-3">
                    {currentService.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#354B40] leading-relaxed max-w-[64ch] mb-6">
                    {currentService.summary}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {currentService.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#1E352A]">
                        <CheckCircle2 className="h-4 w-4 text-[#0A5C36] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                      `Hello ${COMPANY.name}, I would like a quote for ${currentService.title}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A5C36] px-5 py-3 text-sm font-semibold text-white hover:bg-[#062C1E] transition"
                  >
                    <MessageCircle className="h-4 w-4 text-[#FACC15]" />
                    Request Quote for {currentService.shortTitle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Deep Forest Emerald Turnkey Packages Band */}
        <section id="packages" className="py-16 sm:py-22 bg-[#062C1E] text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#FACC15] mb-2">
                    Turnkey System Tiers
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white">
                    Popular solar &amp; inverter configurations we deploy every week.
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-emerald-200/85 max-w-sm">
                  Every installation is customized after a physical load audit so you never under-size
                  or overpay.
                </p>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-6">
              {SYSTEM_PACKAGES.map((pkg) => (
                <EmeraldSpotlightCard
                  key={pkg.id}
                  className={`rounded-3xl p-6 sm:p-7 border transition ${
                    pkg.featured
                      ? "border-[#FACC15]/70 bg-[#0A3D2A] shadow-2xl"
                      : "border-white/12 bg-white/[0.04]"
                  }`}
                >
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#FACC15]">
                          {pkg.tier}
                        </span>
                        {pkg.featured && (
                          <span className="rounded-full bg-[#FACC15] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#062C1E]">
                            Most Popular
                          </span>
                        )}
                      </div>
                      <p className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
                        {pkg.rating}
                      </p>
                      <p className="text-xs sm:text-sm text-emerald-100/80 mb-6">{pkg.idealFor}</p>

                      <div className="space-y-4 pt-5 border-t border-white/12 mb-7">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300 mb-2">
                            Typical Architecture
                          </p>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-white/95">
                            {pkg.specs.map((s) => (
                              <li key={s} className="flex items-start gap-2">
                                <Zap className="h-3.5 w-3.5 text-[#FACC15] shrink-0 mt-0.5" />
                                <span>{s}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300 mb-2">
                            Comfortably Powers
                          </p>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-100/85">
                            {pkg.powers.map((p) => (
                              <li key={p} className="flex items-start gap-2">
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#4ADE80] shrink-0 mt-0.5" />
                                <span>{p}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                        `Hello ${COMPANY.name}, I am interested in your ${pkg.tier} (${pkg.rating}) solar/inverter package. Please share pricing and audit availability.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                        pkg.featured
                          ? "bg-[#FACC15] text-[#062C1E] hover:bg-[#FDE047]"
                          : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Request {pkg.rating} Quote
                    </a>
                  </div>
                </EmeraldSpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* Real Site Gallery & Completed Projects */}
        <section id="projects" className="py-16 sm:py-22 bg-[#F6FAF7] border-y border-[#E3ECE7]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#0A5C36] font-semibold mb-2">
                    Verified Installations
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#062C1E]">
                    Real work delivered across Ibadan, Lagos &amp; Southwest Nigeria.
                  </h2>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C7267]">
                  Hover to expand · Tap any frame to zoom
                </p>
              </div>
            </Reveal>

            <div className="mb-14">
              <CompanyPhotoAccordion />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
              <h3 className="text-2xl font-bold text-[#062C1E]">Commissioned Case Studies</h3>
              <div className="flex flex-wrap gap-2">
                {PROJECT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-xl px-3.5 py-2 font-mono text-xs transition cursor-pointer ${
                      activeCategory === cat
                        ? "bg-[#062C1E] text-white font-semibold"
                        : "border border-[#CFE0D6] bg-white text-[#354B40] hover:border-[#0A5C36]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredProjects.map((proj) => (
                <article
                  key={proj.slug}
                  onClick={() => setSelectedProject(proj)}
                  className="group cursor-pointer rounded-2xl border border-[#D4E2DA] bg-white overflow-hidden hover:border-[#0A5C36] hover:shadow-lg transition flex flex-col"
                >
                  <div className="aspect-[4/4] sm:aspect-[4/3] bg-[#062C1E] overflow-hidden relative">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-center group-hover:scale-[1.025] transition duration-500"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#062C1E]/90 px-3 py-1 font-mono text-[10px] uppercase text-[#FACC15]">
                      {proj.category} · {proj.year}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#5C7267] mb-2">
                        <span className="inline-flex items-center gap-1 font-mono">
                          <MapPin className="h-3.5 w-3.5 text-[#0A5C36]" />
                          {proj.location}
                        </span>
                        <span className="font-mono font-semibold text-[#0A5C36]">
                          {proj.outcome}
                        </span>
                      </div>
                      <h4 className="text-xl font-bold text-[#062C1E] group-hover:text-[#0A5C36] transition mb-2">
                        {proj.title}
                      </h4>
                      <p className="text-sm text-[#4C6257] mb-5">{proj.summary}</p>
                    </div>

                    <div>
                      <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#E3ECE7] bg-[#F8FBF9] p-3 font-mono text-xs mb-4">
                        <div>
                          <span className="block text-[10px] uppercase text-[#4A5F54]">Inverter</span>
                          <span className="font-semibold text-[#0B1F16]">{proj.inverterSpec}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-[#4A5F54]">Storage</span>
                          <span className="font-semibold text-[#0B1F16]">{proj.storageSpec}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-[#4A5F54]">Scope</span>
                          <span className="font-semibold text-[#0B1F16]">{proj.scopeSpec}</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A5C36]">
                        View commissioning log
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Load Calculator */}
        <section id="calculator" className="py-16 sm:py-22 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl mb-10">
                <p className="font-mono text-xs uppercase tracking-widest text-[#0A5C36] font-semibold mb-2">
                  Free Solar &amp; Inverter Calculator
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#062C1E] mb-3">
                  Estimate your required kVA and battery bank in 30 seconds.
                </h2>
                <p className="text-sm sm:text-base text-[#4C6257]">
                  Select your appliances and backup hours to see a practical recommendation, then
                  send the summary directly to our team on WhatsApp for pricing.
                </p>
              </div>
            </Reveal>
            <CompanyLoadEstimator />
          </div>
        </section>

        {/* About Founder & 4-Step Workflow */}
        <section id="about" className="py-16 sm:py-22 bg-[#F3F7F4] border-y border-[#E3ECE7]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-[330px] sm:max-w-sm lg:max-w-none rounded-3xl overflow-hidden border border-[#CFE0D6] bg-white p-2 shadow-md">
                  <img
                    src={PORTRAIT_IMG}
                    alt={`${COMPANY.founderName}, ${COMPANY.founderTitle} of ${COMPANY.name}`}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="w-full aspect-[4/5] object-cover object-top rounded-2xl"
                  />
                  <div className="p-3.5 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#0A5C36] font-semibold">
                        {COMPANY.founderTitle}
                      </p>
                      <p className="text-sm font-bold text-[#062C1E]">{COMPANY.founderName}</p>
                    </div>
                    <span className="rounded-full bg-[#ECF7F0] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0A5C36]">
                      EST. {COMPANY.foundedYear}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-widest text-[#0A5C36] font-semibold mb-2">
                  About {COMPANY.name}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#062C1E] mb-4">
                  Built on real electrical engineering since 2018.
                </h2>
                <p className="text-sm sm:text-base text-[#354B40] leading-relaxed max-w-[64ch] mb-6">
                  {COMPANY.originStory}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-[#D4E2DA] bg-white p-5">
                    <ShieldCheck className="h-5 w-5 text-[#0A5C36] mb-2.5" />
                    <h3 className="text-base font-bold text-[#062C1E] mb-1">
                      Licensed &amp; Certified Team
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4C6257]">
                      Every installation follows safe earthing, surge protection, and thermal cable
                      sizing standards.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#D4E2DA] bg-white p-5">
                    <CheckCircle2 className="h-5 w-5 text-[#0A5C36] mb-2.5" />
                    <h3 className="text-base font-bold text-[#062C1E] mb-1">
                      Warranty &amp; Aftercare
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4C6257]">
                      Backed by genuine hardware warranties, handover testing, and 24/7 fault
                      response.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-12 border-t border-[#D4E2DA]">
              <p className="font-mono text-xs uppercase tracking-widest text-[#0A5C36] font-semibold mb-2">
                How We Work
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#062C1E] mb-8">
                Four clear steps from site audit to clean handover.
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-[#D4E2DA] bg-white p-5"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECF7F0] font-mono text-xs font-bold text-[#0A5C36] mb-3">
                      {step.number}
                    </span>
                    <h3 className="text-lg font-bold text-[#062C1E] mb-1.5">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-[#4C6257] leading-relaxed">
                      {step.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ & Direct Contact */}
        <section id="faq" className="py-16 sm:py-22 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-xs uppercase tracking-widest text-[#0A5C36] font-semibold mb-2">
                Frequently Asked Questions
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#062C1E]">
                Clear answers before we visit your site.
              </h2>
            </div>

            <div className="divide-y divide-[#E3ECE7] border-y border-[#E3ECE7] mb-16">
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
                      <span className="text-base sm:text-lg font-semibold text-[#062C1E]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#0A5C36] shrink-0 transition-transform duration-200 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="mt-3 text-sm text-[#354B40] leading-relaxed max-w-[64ch]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div id="contact" className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 rounded-3xl bg-[#062C1E] text-white p-6 sm:p-8 space-y-5">
                <p className="font-mono text-xs uppercase tracking-widest text-[#FACC15]">
                  Contact &amp; 24/7 Emergency Desk
                </p>
                <h2 className="text-3xl font-bold text-white leading-tight">
                  Talk directly with our engineering desk.
                </h2>
                <p className="text-sm text-emerald-100/85 leading-relaxed">
                  Reach us for site audits, commercial proposals, solar upgrades, or urgent
                  electrical fault diagnosis across {COMPANY.coverage}.
                </p>

                <div className="space-y-3 pt-2">
                  <a
                    href={COMPANY.phoneHref}
                    className="flex items-center gap-3 rounded-xl bg-white/10 border border-white/15 p-3.5 hover:bg-white/15 transition"
                  >
                    <PhoneCall className="h-5 w-5 text-[#FACC15] shrink-0" />
                    <div>
                      <p className="font-mono text-[10px] uppercase text-emerald-200">
                        24/7 Direct Phone
                      </p>
                      <p className="text-sm font-bold text-white">{COMPANY.phoneDisplay}</p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 p-3.5 hover:bg-white/10 transition"
                  >
                    <Mail className="h-5 w-5 text-[#FACC15] shrink-0" />
                    <div>
                      <p className="font-mono text-[10px] uppercase text-emerald-200">Email</p>
                      <p className="text-sm font-semibold text-white">{COMPANY.email}</p>
                    </div>
                  </a>

                  <a
                    href={COMPANY.tiktokUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 p-3.5 hover:bg-white/10 transition"
                  >
                    <PlayCircle className="h-5 w-5 text-[#FACC15] shrink-0" />
                    <div>
                      <p className="font-mono text-[10px] uppercase text-emerald-200">TikTok</p>
                      <p className="text-sm font-semibold text-white">{COMPANY.tiktokHandle}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 p-3.5">
                    <MapPin className="h-5 w-5 text-[#FACC15] shrink-0" />
                    <div>
                      <p className="font-mono text-[10px] uppercase text-emerald-200">Head Office</p>
                      <p className="text-sm font-semibold text-white">{COMPANY.officeAddress}</p>
                    </div>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleQuoteSubmit}
                className="lg:col-span-7 rounded-3xl border border-[#D4E2DA] bg-[#F6FAF7] p-6 sm:p-8 space-y-4"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#0A5C36] font-semibold">
                    Quick Quote Request
                  </p>
                  <h3 className="text-2xl font-bold text-[#062C1E] mt-0.5">
                    Send your project details straight to WhatsApp
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block font-mono text-[11px] uppercase text-[#4C6257] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={quoteName}
                      onChange={(e) => setQuoteName(e.target.value)}
                      placeholder="e.g. Mr. Adewale"
                      className="w-full rounded-xl border border-[#CFE0D6] bg-white px-3.5 py-2.5 text-sm text-[#0B1F16] placeholder:text-[#7D9488] focus:border-[#0A5C36] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-loc"
                      className="block font-mono text-[11px] uppercase text-[#4C6257] mb-1.5"
                    >
                      Property Location
                    </label>
                    <input
                      id="quote-loc"
                      type="text"
                      required
                      value={quoteLocation}
                      onChange={(e) => setQuoteLocation(e.target.value)}
                      placeholder="e.g. Bodija, Ibadan / Lekki, Lagos"
                      className="w-full rounded-xl border border-[#CFE0D6] bg-white px-3.5 py-2.5 text-sm text-[#0B1F16] placeholder:text-[#7D9488] focus:border-[#0A5C36] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-svc"
                    className="block font-mono text-[11px] uppercase text-[#4C6257] mb-1.5"
                  >
                    Service Needed
                  </label>
                  <select
                    id="quote-svc"
                    value={quoteService}
                    onChange={(e) => setQuoteService(e.target.value)}
                    className="w-full rounded-xl border border-[#CFE0D6] bg-white px-3.5 py-2.5 text-sm text-[#0B1F16] focus:border-[#0A5C36] focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-note"
                    className="block font-mono text-[11px] uppercase text-[#4C6257] mb-1.5"
                  >
                    Appliances or Project Notes
                  </label>
                  <textarea
                    id="quote-note"
                    rows={3}
                    value={quoteNote}
                    onChange={(e) => setQuoteNote(e.target.value)}
                    placeholder="Share what you want powered or the electrical work required."
                    className="w-full rounded-xl border border-[#CFE0D6] bg-white px-3.5 py-2.5 text-sm text-[#0B1F16] placeholder:text-[#7D9488] focus:border-[#0A5C36] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A5C36] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#062C1E] transition cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 text-[#FACC15]" />
                  Send Quote Request via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Forest-Emerald Footer */}
      <footer className="bg-[#062C1E] text-emerald-100/80 pt-12 pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/12 text-xs">
            <div className="lg:col-span-2">
              <p className="font-display text-lg font-bold text-white mb-2">{COMPANY.name}</p>
              <p className="leading-relaxed max-w-md text-emerald-100/80">
                Registered electrical and solar engineering company ({COMPANY.rcNumber}) delivering
                hybrid solar installations, lithium and tubular inverter systems, switchboard
                upgrades, and 24/7 fault support across {COMPANY.coverage}.
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#FACC15] mb-3">
                Navigation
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
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#FACC15] mb-3">
                24/7 Support &amp; Policies
              </p>
              <ul className="space-y-2">
                <li>
                  <a href={COMPANY.phoneHref} className="text-white font-mono hover:text-[#FACC15]">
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

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-emerald-100/90">
            <span>
              © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
            </span>
            <span>{COMPANY.officeAddress}</span>
          </div>
        </div>
      </footer>

      <ProjectCaseModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041F15]/80 backdrop-blur-sm p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative max-w-lg w-full rounded-2xl border border-[#D4E2DA] bg-white p-6 sm:p-7 text-[#0B1F16] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full bg-[#EFF6F2] p-1.5 text-[#062C1E] hover:bg-[#DCE8E1] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#0A5C36] font-semibold mb-1">
              {COMPANY.name}
            </p>
            <h3 className="text-2xl font-bold text-[#062C1E] mb-3">
              {legalModal === "warranty" ? "Warranty & Workmanship Terms" : "Client Privacy Notice"}
            </h3>
            <p className="text-sm text-[#354B40] leading-relaxed">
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
