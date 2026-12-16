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
import { CompanyChrome, CompanyPhotoAccordion, Reveal } from "./components/CompanyMotion";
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

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLegalModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [legalModal]);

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
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#10231B]">
      <CompanyChrome />

      {/* Deep Forest Slate Utility Bar */}
      <div className="dark-band bg-[#08241A] text-white/85 text-xs">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 text-white hover:underline transition-colors duration-150 tabular-data"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#F4B183]" />
              <span>24/7 Fault Desk: {COMPANY.phoneDisplay}</span>
            </a>
            <span className="hidden md:inline text-white/25">|</span>
            <span className="hidden md:inline text-white/75">{COMPANY.coverage}</span>
          </div>
          <span className="font-mono text-[11px] text-[#F4B183] tabular-data">
            {COMPANY.rcNumber} · Est. {COMPANY.foundedYear}
          </span>
        </div>
      </div>

      {/* Shrinking Frosted Alabaster Navigation */}
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-200 ease-out ${
          isScrolled
            ? "border-[#D4DCD4] bg-[#FAF9F5]/92 backdrop-blur-xl"
            : "border-[#E4EAE4] bg-[#FAF9F5]"
        }`}
      >
        <div
          className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-all duration-200 ease-out ${
            isScrolled ? "min-h-[58px]" : "min-h-[70px]"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <Sun className="h-5 w-5 text-[#C8501E]" />
            <div>
              <span className="block font-display text-base sm:text-lg font-bold text-[#08241A] leading-none">
                {COMPANY.shortName}
              </span>
              <span className="block text-[11px] text-[#4C6257] mt-0.5 leading-none">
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
                  data-label={item.label}
                  className={`nav-stable relative py-1 text-sm transition-colors duration-150 ${
                    active
                      ? "text-[#08241A] font-bold"
                      : "text-[#3C5248] font-medium hover:text-[#08241A] hover:underline"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C8501E] transition-transform duration-200 ease-out origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="press-cta trim-label hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#C8501E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#AE4316]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Book a site audit
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden rounded-lg border border-[#CBD4CC] p-2 text-[#08241A] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute left-0 bottom-0 h-[2px] w-full origin-left bg-[#C8501E] pointer-events-none"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E4EAE4] bg-[#FAF9F5] px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                  activeSection === item.id
                    ? "bg-[#EFF2EC] text-[#08241A] font-semibold"
                    : "text-[#1E352A] hover:bg-[#F2F4EE]"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="press-cta trim-label mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#C8501E] px-4 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Book a site audit
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Architectural Split Hero */}
        <section id="top" className="blueprint-dots-bg border-b border-[#E0E6E0]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <h1
                  className="font-bold text-[#08241A] leading-[1.03] mb-5"
                  style={{ fontSize: "clamp(2.25rem, 4.6vw, 3.65rem)" }}
                >
                  Power your home and business without generator noise
                </h1>

                <p className="text-base sm:text-lg text-[#354B40] leading-relaxed max-w-[64ch] mb-8">
                  {COMPANY.name} engineers, installs, and maintains hybrid solar systems, lithium
                  and tubular inverter banks, switchboard upgrades, smart lighting, and 5-500 kVA
                  automatic changeover panels across {COMPANY.coverage}.
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 mb-9">
                  <a
                    href={COMPANY.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="press-cta trim-label inline-flex items-center justify-center gap-2 rounded-xl bg-[#C8501E] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#AE4316]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Book a site audit on WhatsApp
                  </a>
                  <a
                    href="#calculator"
                    className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-semibold text-[#08241A] hover:text-[#C8501E] hover:underline transition-colors duration-150"
                  >
                    Calculate your kVA size
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6 border-t border-[#D6DFD6]">
                  {COMPANY_METRICS.map((m) => (
                    <div key={m.label}>
                      <p className="font-display text-xl sm:text-2xl font-bold text-[#08241A] tabular-data">
                        {m.value}
                      </p>
                      <p className="text-xs text-[#4C6257] mt-1 leading-snug">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dual-Photo Field Proof */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-[440px] lg:max-w-none">
                  <div className="rounded-2xl overflow-hidden border border-[#CBD4CC] bg-[#08241A]">
                    <img
                      src={HERO_SOLAR_IMG}
                      alt="Rooftop solar panel installation by Aderoju Energy Systems LTD"
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className="w-full aspect-[4/4] sm:aspect-[5/4] object-cover object-center"
                    />
                  </div>

                  <div className="hidden sm:block absolute -bottom-7 -left-6 w-44 rounded-xl overflow-hidden border-4 border-[#FAF9F5] bg-[#08241A]">
                    <img
                      src={INVERTER_BANK_IMG}
                      alt="Inverter and lithium battery wall installation"
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className="w-full aspect-[4/4] object-cover"
                    />
                  </div>

                  <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-5 rounded-xl border border-[#CBD4CC] bg-[#FAF9F5] px-4 py-3 flex items-center gap-3">
                    <Clock className="h-4 w-4 text-[#C8501E] shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-[#08241A]">24/7 Fault Desk</p>
                      <p className="text-xs text-[#4C6257]">{COMPANY.officeAddress}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 7-Service Tabbed Directory */}
        <section id="services" className="py-16 sm:py-22 bg-[#FAF9F5]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl mb-10">
                <h2
                  className="font-bold text-[#08241A] leading-tight"
                  style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
                >
                  Complete solar and electrical engineering for homes and commercial sites
                </h2>
              </div>
            </Reveal>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Left Service Selector (Clean Hairline List) */}
              <div className="lg:col-span-5 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 lg:border-t lg:border-[#DCE3DC]">
                {SERVICES.map((svc, idx) => {
                  const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                  const active = idx === activeServiceIdx;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      className={`shrink-0 lg:shrink text-left px-4 py-3.5 transition-colors duration-150 cursor-pointer flex items-center gap-3 border rounded-xl lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-b ${
                        active
                          ? "border-[#08241A] bg-[#08241A] text-white lg:rounded-lg lg:border-b-transparent"
                          : "border-[#DCE3DC] bg-transparent text-[#1E352A] hover:bg-[#F2F3EC]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#F4B183]" : "text-[#C8501E]"
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold truncate">{svc.shortTitle}</p>
                        <p
                          className={`text-xs truncate ${
                            active ? "text-white/75" : "text-[#4C6257]"
                          }`}
                        >
                          {svc.tag}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Active Service Feature Panel */}
              <div className="lg:col-span-7 border border-[#D4DCD4] rounded-2xl bg-white overflow-hidden">
                <div className="aspect-[16/10] sm:aspect-[16/9] bg-[#08241A] overflow-hidden relative">
                  <img
                    src={currentService.image}
                    alt={currentService.title}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="trim-label absolute top-4 left-4 rounded-lg bg-[#08241A]/90 px-3 py-1.5 font-mono text-[11px] text-[#F4B183]">
                    {currentService.tag}
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#08241A] mb-3">
                    {currentService.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#354B40] leading-relaxed max-w-[64ch] mb-6">
                    {currentService.summary}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {currentService.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#1E352A]">
                        <CheckCircle2 className="h-4 w-4 text-[#C8501E] shrink-0 mt-0.5" />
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
                    className="press-cta trim-label inline-flex items-center justify-center gap-2 rounded-xl bg-[#C8501E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#AE4316]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Request quote for {currentService.shortTitle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Deep Forest Slate Turnkey Packages Band */}
        <section id="packages" className="dark-band py-16 sm:py-22 bg-[#08241A] text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                <h2
                  className="font-bold text-white max-w-2xl leading-tight"
                  style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
                >
                  Popular solar and inverter configurations we deploy every week
                </h2>
                <p className="text-sm text-white/75 max-w-sm">
                  Every system is adjusted after a physical load audit so you never under-size or
                  overpay.
                </p>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-6">
              {SYSTEM_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 ${
                    pkg.featured ? "dark-surface-card-featured" : "dark-surface-card"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold text-[#F4B183]">{pkg.tier}</span>
                      {pkg.featured && (
                        <span className="trim-label rounded-md bg-[#C8501E] px-2.5 py-1 text-[11px] font-semibold text-white">
                          Most popular
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-3xl sm:text-4xl font-semibold text-white mb-2 tabular-data">
                      {pkg.rating}
                    </p>
                    <p className="text-sm text-white/75 mb-6">{pkg.idealFor}</p>

                    <div className="space-y-4 pt-5 border-t border-white/12 mb-7">
                      <div>
                        <p className="text-xs font-semibold text-white/65 mb-2">
                          Typical architecture
                        </p>
                        <ul className="space-y-1.5 text-sm text-white/95">
                          {pkg.specs.map((s) => (
                            <li key={s} className="flex items-start gap-2">
                              <Zap className="h-3.5 w-3.5 text-[#F4B183] shrink-0 mt-1" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-white/65 mb-2">
                          Comfortably powers
                        </p>
                        <ul className="space-y-1.5 text-sm text-white/80">
                          {pkg.powers.map((p) => (
                            <li key={p} className="flex items-start gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#F4B183] shrink-0 mt-1" />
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
                    className={`press-cta trim-label w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
                      pkg.featured
                        ? "bg-[#C8501E] text-white hover:bg-[#AE4316]"
                        : "border border-white/20 bg-white/8 text-white hover:bg-white/15"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Request {pkg.rating} quote
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Real Site Gallery & Completed Projects */}
        <section id="projects" className="py-16 sm:py-22 bg-[#F3F1EA] border-y border-[#DFDDD4]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <h2
                  className="font-bold text-[#08241A] max-w-2xl leading-tight"
                  style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
                >
                  Verified installations across Ibadan, Lagos, and Southwest Nigeria
                </h2>
                <p className="text-xs text-[#4C6257]">Hover to expand · Tap any frame to inspect</p>
              </div>
            </Reveal>

            <div className="mb-14">
              <CompanyPhotoAccordion />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
              <h3 className="text-2xl font-bold text-[#08241A]">Commissioned case studies</h3>
              <div className="flex flex-wrap gap-2">
                {PROJECT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    data-label={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`nav-stable trim-label rounded-lg px-3.5 py-2 text-xs transition-colors duration-150 cursor-pointer ${
                      activeCategory === cat
                        ? "bg-[#08241A] text-white font-bold"
                        : "border border-[#CBD4CC] bg-white text-[#354B40] font-medium hover:border-[#08241A]"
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
                  className="group cursor-pointer rounded-2xl border border-[#D4DCD4] bg-white overflow-hidden hover:border-[#08241A] transition-colors duration-200 flex flex-col"
                >
                  <div className="aspect-[4/4] sm:aspect-[4/3] bg-[#08241A] overflow-hidden relative">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-center group-hover:scale-[1.025] transition-transform duration-300 ease-out"
                    />
                    <span className="trim-label absolute top-3 left-3 rounded-lg bg-[#08241A]/90 px-3 py-1 font-mono text-[11px] text-[#F4B183] tabular-data">
                      {proj.category} · {proj.year}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#4C6257] mb-2">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#C8501E]" />
                          {proj.location}
                        </span>
                        <span className="font-mono font-semibold text-[#08241A] tabular-data">
                          {proj.outcome}
                        </span>
                      </div>
                      <h4 className="card-title-clamp text-xl font-bold text-[#08241A] group-hover:text-[#C8501E] transition-colors duration-150 mb-2">
                        {proj.title}
                      </h4>
                      <p className="narrow-copy text-sm text-[#4C6257] mb-5">{proj.summary}</p>
                    </div>

                    <div>
                      <div className="grid grid-cols-3 gap-3 py-3 border-y border-[#E6ECE6] font-mono text-xs mb-4 tabular-data">
                        <div>
                          <span className="block text-[10px] text-[#4C6257] font-sans">
                            Inverter
                          </span>
                          <span className="font-semibold text-[#10231B]">{proj.inverterSpec}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-[#4C6257] font-sans">
                            Storage
                          </span>
                          <span className="font-semibold text-[#10231B]">{proj.storageSpec}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-[#4C6257] font-sans">Scope</span>
                          <span className="font-semibold text-[#10231B]">{proj.scopeSpec}</span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8501E]">
                        Inspect commissioning log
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
        <section id="calculator" className="py-16 sm:py-22 bg-[#FAF9F5]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl mb-10">
                <h2
                  className="font-bold text-[#08241A] leading-tight mb-3"
                  style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
                >
                  Estimate your required kVA and battery bank in 30 seconds
                </h2>
                <p className="text-sm sm:text-base text-[#4C6257] max-w-[64ch]">
                  Select your appliances and backup hours to see a practical recommendation, then
                  send the summary directly to our team on WhatsApp for pricing.
                </p>
              </div>
            </Reveal>
            <CompanyLoadEstimator />
          </div>
        </section>

        {/* About Founder & 4-Step Workflow */}
        <section id="about" className="py-16 sm:py-22 bg-[#F3F1EA] border-y border-[#DFDDD4]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-[330px] sm:max-w-sm lg:max-w-none rounded-2xl overflow-hidden border border-[#CBD4CC] bg-white p-2">
                  <img
                    src={PORTRAIT_IMG}
                    alt={`${COMPANY.founderName}, ${COMPANY.founderTitle} of ${COMPANY.name}`}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="w-full aspect-[4/5] object-cover object-top rounded-xl"
                  />
                  <div className="p-3.5 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium text-[#C8501E]">{COMPANY.founderTitle}</p>
                      <p className="text-sm font-bold text-[#08241A]">{COMPANY.founderName}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#4C6257] tabular-data">
                      Est. {COMPANY.foundedYear}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h2
                  className="font-bold text-[#08241A] leading-tight mb-4"
                  style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
                >
                  Built on real electrical engineering since 2018
                </h2>
                <p className="text-sm sm:text-base text-[#354B40] leading-relaxed max-w-[64ch] mb-8">
                  {COMPANY.originStory}
                </p>

                <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-[#D6DFD6]">
                  <div>
                    <ShieldCheck className="h-5 w-5 text-[#C8501E] mb-2" />
                    <h3 className="text-base font-bold text-[#08241A] mb-1">
                      Licensed and certified team
                    </h3>
                    <p className="text-sm text-[#4C6257] leading-relaxed">
                      Every installation follows safe earthing, surge protection, and thermal cable
                      sizing standards.
                    </p>
                  </div>
                  <div>
                    <CheckCircle2 className="h-5 w-5 text-[#C8501E] mb-2" />
                    <h3 className="text-base font-bold text-[#08241A] mb-1">
                      Warranty and aftercare
                    </h3>
                    <p className="text-sm text-[#4C6257] leading-relaxed">
                      Backed by genuine hardware warranties, handover testing, and 24/7 fault
                      response.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-12 border-t border-[#D6DFD6]">
              <h2
                className="font-bold text-[#08241A] leading-tight mb-8"
                style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)" }}
              >
                Four steps from site audit to clean handover
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.number} className="border-t-2 border-[#08241A] pt-4">
                    <h3 className="text-lg font-bold text-[#08241A] mb-2">{step.title}</h3>
                    <p className="narrow-copy text-sm text-[#4C6257] leading-relaxed">
                      {step.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ & Direct Contact */}
        <section id="faq" className="py-16 sm:py-22 bg-[#FAF9F5]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2
                className="font-bold text-[#08241A] leading-tight"
                style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
              >
                Clear answers before we visit your site
              </h2>
            </div>

            <div className="divide-y divide-[#DFE6DF] border-y border-[#DFE6DF] mb-16">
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
                      <span className="text-base sm:text-lg font-semibold text-[#08241A]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#C8501E] shrink-0 transition-transform duration-200 ease-out ${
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
              <div className="dark-band lg:col-span-5 rounded-2xl bg-[#08241A] text-white p-6 sm:p-8 space-y-5 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <h2 className="text-3xl font-bold text-white leading-tight">
                  Talk directly with our engineering desk
                </h2>
                <p className="text-sm text-white/80 leading-relaxed max-w-[60ch]">
                  Reach us for site audits, commercial proposals, solar upgrades, or urgent
                  electrical fault diagnosis across {COMPANY.coverage}.
                </p>

                <div className="space-y-3 pt-2">
                  <a
                    href={COMPANY.phoneHref}
                    className="dark-surface-card flex items-center gap-3 rounded-xl p-3.5 hover:border-white/25 transition-colors duration-150"
                  >
                    <PhoneCall className="h-5 w-5 text-[#F4B183] shrink-0" />
                    <div>
                      <p className="text-xs text-white/65">24/7 Direct Phone</p>
                      <p className="text-sm font-bold text-white tabular-data">
                        {COMPANY.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="dark-surface-card flex items-center gap-3 rounded-xl p-3.5 hover:border-white/25 transition-colors duration-150"
                  >
                    <Mail className="h-5 w-5 text-[#F4B183] shrink-0" />
                    <div>
                      <p className="text-xs text-white/65">Email</p>
                      <p className="text-sm font-semibold text-white">{COMPANY.email}</p>
                    </div>
                  </a>

                  <a
                    href={COMPANY.tiktokUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="dark-surface-card flex items-center gap-3 rounded-xl p-3.5 hover:border-white/25 transition-colors duration-150"
                  >
                    <PlayCircle className="h-5 w-5 text-[#F4B183] shrink-0" />
                    <div>
                      <p className="text-xs text-white/65">TikTok</p>
                      <p className="text-sm font-semibold text-white">{COMPANY.tiktokHandle}</p>
                    </div>
                  </a>

                  <div className="dark-surface-card flex items-center gap-3 rounded-xl p-3.5">
                    <MapPin className="h-5 w-5 text-[#F4B183] shrink-0" />
                    <div>
                      <p className="text-xs text-white/65">Head Office</p>
                      <p className="text-sm font-semibold text-white">{COMPANY.officeAddress}</p>
                    </div>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleQuoteSubmit}
                className="lg:col-span-7 rounded-2xl border border-[#D4DCD4] bg-white p-6 sm:p-8 space-y-4"
              >
                <h3 className="text-2xl font-bold text-[#08241A]">
                  Send your project details straight to WhatsApp
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-semibold text-[#3C5248] mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={quoteName}
                      onChange={(e) => setQuoteName(e.target.value)}
                      placeholder="e.g. Mr. Adewale"
                      className="w-full rounded-xl border border-[#CBD4CC] bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#10231B] placeholder:text-[#788C81] focus:border-[#C8501E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-loc"
                      className="block text-xs font-semibold text-[#3C5248] mb-1.5"
                    >
                      Property location
                    </label>
                    <input
                      id="quote-loc"
                      type="text"
                      required
                      value={quoteLocation}
                      onChange={(e) => setQuoteLocation(e.target.value)}
                      placeholder="e.g. Bodija, Ibadan / Lekki, Lagos"
                      className="w-full rounded-xl border border-[#CBD4CC] bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#10231B] placeholder:text-[#788C81] focus:border-[#C8501E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-svc"
                    className="block text-xs font-semibold text-[#3C5248] mb-1.5"
                  >
                    Service needed
                  </label>
                  <select
                    id="quote-svc"
                    value={quoteService}
                    onChange={(e) => setQuoteService(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD4CC] bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#10231B] focus:border-[#C8501E] focus:outline-none"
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
                    className="block text-xs font-semibold text-[#3C5248] mb-1.5"
                  >
                    Appliances or project notes
                  </label>
                  <textarea
                    id="quote-note"
                    rows={3}
                    value={quoteNote}
                    onChange={(e) => setQuoteNote(e.target.value)}
                    placeholder="Share what you want powered or the electrical work required."
                    className="w-full rounded-xl border border-[#CBD4CC] bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#10231B] placeholder:text-[#788C81] focus:border-[#C8501E] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="press-cta trim-label w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C8501E] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#AE4316] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send quote request via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Deep Forest Slate Footer */}
      <footer className="dark-band bg-[#08241A] text-white/80 pt-12 pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/12 text-xs">
            <div className="lg:col-span-2">
              <p className="font-display text-lg font-bold text-white mb-2">{COMPANY.name}</p>
              <p className="leading-relaxed max-w-md text-white/75">
                Registered electrical and solar engineering company ({COMPANY.rcNumber}) delivering
                hybrid solar installations, lithium and tubular inverter systems, switchboard
                upgrades, and 24/7 fault support across {COMPANY.coverage}.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#F4B183] mb-3">Navigation</p>
              <ul className="space-y-2">
                {NAV_ITEMS.slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <a href={item.href} className="hover:text-white hover:underline transition">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#F4B183] mb-3">24/7 support and policies</p>
              <ul className="space-y-2">
                <li>
                  <a
                    href={COMPANY.phoneHref}
                    className="text-white font-mono hover:text-[#F4B183] tabular-data"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal("warranty")}
                    className="hover:text-white hover:underline transition cursor-pointer"
                  >
                    Warranty and workmanship terms
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal("privacy")}
                    className="hover:text-white hover:underline transition cursor-pointer"
                  >
                    Client privacy notice
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/75">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08241A]/80 backdrop-blur-sm p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="panel-enter relative max-w-lg w-full rounded-2xl border border-[#CBD4CC] bg-[#FAF9F5] p-6 sm:p-7 text-[#10231B]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full bg-[#ECEFE8] p-1.5 text-[#08241A] hover:bg-[#DDE3D8] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="text-2xl font-bold text-[#08241A] mb-3">
              {legalModal === "warranty" ? "Warranty and workmanship terms" : "Client privacy notice"}
            </h3>
            <p className="text-sm text-[#354B40] leading-relaxed max-w-[64ch]">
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
