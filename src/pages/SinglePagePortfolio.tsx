import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  CheckCircle2,
  Clock,
  Cpu,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";
import {
  COMPANY,
  HARDWARE_PARTNERS,
  PROCESS_STEPS,
  PROJECTS,
  PROOF_STATS,
  SERVICES,
  TESTIMONIALS,
  type ProjectCategory,
  type ProjectItem,
} from "../data/portfolioData";
import { LoadEstimator } from "../components/LoadEstimator";
import { ProjectModal } from "../components/ProjectModal";
import { QuoteForm } from "../components/QuoteForm";
import { CircuitBlock } from "../components/CircuitBlock";

export interface CircuitControl {
  isEnergized: (id: string) => boolean;
  isActive: (id: string) => boolean;
}

interface SinglePagePortfolioProps {
  circuits: CircuitControl;
}

const SERVICE_ICONS = [Sun, BatteryCharging, Zap, Wrench];
const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Solar",
  "Inverters",
  "Electrical",
  "Commercial",
];

export function SinglePagePortfolio({ circuits }: SinglePagePortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [quotePrefill, setQuotePrefill] = useState("");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const jumpToContactWithNotes = (notes: string) => {
    setQuotePrefill(notes);
    const el = document.getElementById("sp-contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Hero */}
      <CircuitBlock
        circuitId="sp-hero"
        circuitCode="CKT-01 · MAIN BUS"
        voltageLabel="48V DC / 230V AC"
        darkSurface
        energized={circuits.isEnergized("sp-hero")}
        active={circuits.isActive("sp-hero")}
      >
      <section
        id="sp-top"
        className="relative bg-[#0B0F14] text-white spec-grid-bg overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-amber-400 mb-6">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                {COMPANY.baseCity}
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] mb-5">
                Solar, inverter, and electrical systems engineered to last.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">
                {COMPANY.brandName} designs and installs residential hybrid solar, commercial
                backup power, and full building electrical wiring with clean workmanship and
                verified components.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#sp-contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition"
                >
                  Request a Site Audit
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#sp-projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-white hover:border-slate-500 hover:bg-slate-800 transition"
                >
                  See Completed Work
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-amber-400" />
                  Surge &amp; Earthing Standard
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-4 w-4 text-amber-400" />
                  LiFePO4 &amp; Hybrid Specialists
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
                <img
                  src="./images/hero-inverter-wall.jpg"
                  alt="Clean residential hybrid solar inverter and lithium battery installation by Aderoju"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/10 bg-slate-950/85 backdrop-blur-md p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-amber-400">
                      Featured Build · Lekki Phase 1
                    </p>
                    <p className="text-sm font-semibold text-white">
                      10 kVA Hybrid Inverter + 15.36 kWh LiFePO4 Wall
                    </p>
                  </div>
                  <span className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-xs text-slate-200">
                    6.6 kWp Solar
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Proof bar */}
        <div className="border-t border-slate-800/90 bg-[#080B0F]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {PROOF_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-xl sm:text-2xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      </CircuitBlock>

      {/* Services */}
      <CircuitBlock
        circuitId="sp-services"
        circuitCode="CKT-02 · SERVICES"
        energized={circuits.isEnergized("sp-services")}
        active={circuits.isActive("sp-services")}
      >
      <section id="sp-services" className="py-16 sm:py-20 bg-[#F6F7F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 mb-2">
              Core Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 mb-3">
              Built around real power reliability, not guesswork.
            </h2>
            <p className="text-slate-600 text-base">
              Every project starts with measured load data and finishes with clean trunking,
              labeled protection, and proper documentation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <div
                  key={service.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between hover:border-slate-300 transition shadow-xs"
                >
                  <div>
                    <div className="h-11 w-11 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center mb-5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-950 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.shortDesc}
                    </p>
                    <p className="text-xs text-slate-500 mb-5">
                      <span className="font-semibold text-slate-700">Best for:</span>{" "}
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory(service.categoryLink);
                        document
                          .getElementById("sp-projects")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-amber-700 transition cursor-pointer"
                    >
                      View {service.categoryLink} builds
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        jumpToContactWithNotes(`Inquiry regarding ${service.title}.`)
                      }
                      className="text-xs font-mono uppercase tracking-wider text-amber-700 hover:text-amber-800 cursor-pointer"
                    >
                      Get quote
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      </CircuitBlock>

      {/* Projects */}
      <CircuitBlock
        circuitId="sp-projects"
        circuitCode="CKT-03 · INSTALLATIONS"
        energized={circuits.isEnergized("sp-projects")}
        active={circuits.isActive("sp-projects")}
      >
      <section id="sp-projects" className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 mb-2">
                Completed Installations
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-950">
                Real systems with documented specs.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    activeCategory === cat
                      ? "bg-slate-950 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {filteredProjects.map((project) => (
              <article
                key={project.slug}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-slate-400 hover:shadow-lg transition"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-900 relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover group-hover:scale-[1.03] transition duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-md bg-slate-950/85 backdrop-blur-sm px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                    {project.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {project.location}
                    </span>
                    <span className="font-mono">{project.propertyType}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-950 group-hover:text-amber-700 transition mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-5">{project.summary}</p>

                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 border border-slate-200/80 p-3 font-mono text-xs mb-4">
                    <div>
                      <span className="block text-[10px] uppercase text-slate-400">
                        Inverter
                      </span>
                      <span className="font-semibold text-slate-900">
                        {project.inverterSpec}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-slate-400">
                        Storage
                      </span>
                      <span className="font-semibold text-slate-900">
                        {project.batterySpec}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-slate-400">
                        Array / Scope
                      </span>
                      <span className="font-semibold text-slate-900">
                        {project.solarSpec}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 group-hover:text-amber-700">
                    Inspect full case study
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      </CircuitBlock>

      {/* Interactive Load Estimator */}
      <CircuitBlock
        circuitId="sp-estimator"
        circuitCode="CKT-04 · LOAD SIZING"
        voltageLabel="MPPT CALC"
        energized={circuits.isEnergized("sp-estimator")}
        active={circuits.isActive("sp-estimator")}
      >
      <section id="sp-estimator" className="py-16 sm:py-20 bg-[#F6F7F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 mb-2">
              Quick Sizing Tool
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 mb-3">
              Not sure what inverter or battery size you need?
            </h2>
            <p className="text-slate-600">
              Toggle the appliances you want to keep running during an outage. Send the
              breakdown straight into the quote form below.
            </p>
          </div>

          <LoadEstimator onSendToQuote={jumpToContactWithNotes} />
        </div>
      </section>
      </CircuitBlock>

      {/* About Aderoju & Process */}
      <CircuitBlock
        circuitId="sp-about"
        circuitCode="CKT-05 · STANDARDS"
        energized={circuits.isEnergized("sp-about")}
        active={circuits.isActive("sp-about")}
      >
      <section id="sp-about" className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-md">
                <img
                  src="./images/founder-aderoju.jpg"
                  alt="Engr. Aderoju on an installation site"
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 mb-2">
                Founder &amp; Standards
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 mb-4">
                Led by {COMPANY.founderName}. Built on neat, safe engineering.
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Too many homes and businesses pay premium prices for solar and electrical
                systems only to end up with tangled cables, undersized breakers, and batteries
                that fail in a year. {COMPANY.brandName} was built to fix that.
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                Whether Aderoju is personally commissioning a 15 kVA clinic hybrid plant or
                leading his technical team on a full residential rewire, every job follows the
                same rule: accurate cable gauges, genuine warranted hardware, tested earthing,
                and clean finishes you are proud to open and inspect.
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  "Measured load audits before quoting",
                  "Genuine distributor hardware with serial warranties",
                  "Class-II AC/DC surge protection & earthing",
                  "Clear circuit labeling & post-install support",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800"
                  >
                    <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4-step process */}
          <div className="rounded-2xl bg-[#0B0F14] text-white p-8 sm:p-10">
            <div className="mb-8">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-1">
                How We Work
              </p>
              <h3 className="text-2xl font-bold">Four clear steps from audit to handover</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="border-t border-slate-800 pt-4"
                >
                  <span className="font-mono text-xs font-bold text-amber-400">
                    STEP {item.step}
                  </span>
                  <h4 className="text-base font-bold text-white mt-2 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      </CircuitBlock>

      {/* Hardware brands & Testimonials */}
      <CircuitBlock
        circuitId="sp-trust"
        circuitCode="CKT-06 · PARTNERS"
        energized={circuits.isEnergized("sp-trust")}
        active={circuits.isActive("sp-trust")}
      >
      <section className="py-16 bg-[#F6F7F9] border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-slate-500 mb-4">
              Equipment Brands We Install &amp; Support
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {HARDWARE_PARTNERS.map((brand) => (
                <span
                  key={brand}
                  className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-slate-500"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-slate-700 leading-relaxed mb-5">
                  "{t.quote}"
                </p>
                <footer className="border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-slate-950">{t.name}</p>
                  <p className="font-mono text-xs text-slate-500 mt-0.5">{t.detail}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
      </CircuitBlock>

      {/* Contact */}
      <CircuitBlock
        circuitId="sp-contact"
        circuitCode="CKT-07 · SITE AUDIT"
        energized={circuits.isEnergized("sp-contact")}
        active={circuits.isActive("sp-contact")}
      >
      <section id="sp-contact" className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 mb-2">
                Start Your Project
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 mb-4">
                Book a site load audit or request a transparent quote.
              </h2>
              <p className="text-slate-600 mb-8">
                Reach out directly on WhatsApp for fast enquiries, or send your details using
                the form and Aderoju will respond the same business day.
              </p>

              <div className="space-y-4 text-sm">
                <a
                  href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 text-slate-800 hover:text-amber-700"
                >
                  <Phone className="h-4 w-4 text-amber-600" />
                  <span className="font-mono font-medium">{COMPANY.phone}</span>
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 text-slate-800 hover:text-amber-700"
                >
                  <Mail className="h-4 w-4 text-amber-600" />
                  <span>{COMPANY.email}</span>
                </a>
                <div className="flex items-start gap-3 text-slate-700">
                  <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{COMPANY.coverage.join(" · ")}</span>
                </div>
                <div className="flex items-start gap-3 text-slate-700">
                  <Clock className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{COMPANY.hours}</span>
                </div>
              </div>

              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition"
              >
                <MessageCircle className="h-4 w-4" />
                Chat Directly on WhatsApp
              </a>
            </div>

            <div className="lg:col-span-7">
              <QuoteForm
                prefillNotes={quotePrefill}
                onClearPrefill={() => setQuotePrefill("")}
              />
            </div>
          </div>
        </div>
      </section>
      </CircuitBlock>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={(project) =>
          jumpToContactWithNotes(
            `Interested in a build similar to "${project.title}" (${project.inverterSpec}, ${project.batterySpec}, ${project.solarSpec}).`
          )
        }
      />
    </div>
  );
}
