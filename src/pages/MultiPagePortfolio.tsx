import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  CheckCircle2,
  ChevronDown,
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
  SERVICE_FAQS,
  SERVICES,
  TESTIMONIALS,
  type ProjectCategory,
  type ProjectItem,
} from "../data/portfolioData";
import { LoadEstimator } from "../components/LoadEstimator";
import { QuoteForm } from "../components/QuoteForm";
import { CircuitBlock } from "../components/CircuitBlock";
import type { CircuitControl } from "./SinglePagePortfolio";

export type MultiPageRoute =
  | "home"
  | "services"
  | "projects"
  | "estimator"
  | "about"
  | "contact";

interface MultiPagePortfolioProps {
  page: MultiPageRoute;
  projectSlug: string | null;
  onNavigate: (page: MultiPageRoute, slug?: string | null) => void;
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

export function MultiPagePortfolio({
  page,
  projectSlug,
  onNavigate,
  circuits,
}: MultiPagePortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [quotePrefill, setQuotePrefill] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const goToContactWithNotes = (notes: string) => {
    setQuotePrefill(notes);
    onNavigate("contact");
  };

  // Dedicated Project Case Study Page
  if (page === "projects" && projectSlug) {
    const project = PROJECTS.find((p) => p.slug === projectSlug) ?? PROJECTS[0];
    const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

    return (
      <div>
        <CircuitBlock
          circuitId="mp-project-detail-hero"
          circuitCode="CKT-01 · CASE SPEC"
          darkSurface
          energized={circuits.isEnergized("mp-project-detail-hero")}
          active={circuits.isActive("mp-project-detail-hero")}
        >
        <section className="bg-[#0B0F14] text-white py-12 sm:py-16 spec-grid-bg">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate("projects", null)}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 hover:text-amber-300 mb-6 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Projects
            </button>

            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-slate-400 mb-3">
              <span className="rounded bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 text-amber-400">
                {project.category}
              </span>
              <span>·</span>
              <span>{project.location}</span>
              <span>·</span>
              <span>{project.propertyType}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white max-w-3xl mb-6">
              {project.title}
            </h1>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              {[
                { label: "Inverter / Main", value: project.inverterSpec },
                { label: "Storage / Gear", value: project.batterySpec },
                { label: "Solar / Scope", value: project.solarSpec },
                { label: "Result", value: project.runtimeSpec },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-4"
                >
                  <p className="text-[11px] font-mono uppercase text-slate-400">
                    {spec.label}
                  </p>
                  <p className="font-mono text-sm sm:text-base font-semibold text-white mt-1">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-project-detail-body"
          circuitCode="CKT-02 · BUILD LOG"
          energized={circuits.isEnergized("mp-project-detail-body")}
          active={circuits.isActive("mp-project-detail-body")}
        >
        <section className="py-14 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl overflow-hidden border border-slate-200 mb-12 bg-slate-900">
              <img
                src={project.image}
                alt={project.title}
                className="w-full max-h-[520px] object-cover"
              />
            </div>

            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <h2 className="text-xl font-bold text-slate-950 mb-2">
                    1. Client challenge
                  </h2>
                  <p className="text-slate-600 leading-relaxed">{project.challenge}</p>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-950 mb-2">
                    2. Engineering solution
                  </h2>
                  <p className="text-slate-600 leading-relaxed">{project.solution}</p>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-950 mb-2">
                    3. Measured outcome
                  </h2>
                  <p className="text-slate-600 leading-relaxed">{project.outcome}</p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">
                    Installed Equipment
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-800">
                    {project.equipment.map((eq) => (
                      <li key={eq} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{eq}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">
                    Workmanship Checklist
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-700">
                    {project.workmanshipNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <ShieldCheck className="h-4 w-4 text-slate-800 shrink-0 mt-0.5" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    goToContactWithNotes(
                      `Interested in a build similar to "${project.title}" (${project.inverterSpec}, ${project.batterySpec}, ${project.solarSpec}).`
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition cursor-pointer"
                >
                  Request a Similar Installation
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-slate-200">
              <h3 className="text-xl font-bold text-slate-950 mb-6">
                More installations by Aderoju
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {otherProjects.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => onNavigate("projects", item.slug)}
                    className="text-left rounded-xl border border-slate-200 p-5 hover:border-slate-400 transition cursor-pointer flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-mono text-xs text-amber-700">{item.category}</p>
                      <p className="font-bold text-slate-950 mt-1">{item.title}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        {item.inverterSpec} · {item.batterySpec}
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
        </CircuitBlock>
      </div>
    );
  }

  // Dedicated HOME Page
  if (page === "home") {
    return (
      <div>
        <CircuitBlock
          circuitId="mp-home-hero"
          circuitCode="CKT-01 · MAIN BUS"
          voltageLabel="48V DC / 230V AC"
          darkSurface
          energized={circuits.isEnergized("mp-home-hero")}
          active={circuits.isActive("mp-home-hero")}
        >
        <section className="bg-[#0B0F14] text-white spec-grid-bg">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-amber-400 mb-6">
                  {COMPANY.brandName} · {COMPANY.baseCity}
                </div>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-5">
                  Dependable solar, inverter, and electrical engineering.
                </h1>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">
                  We engineer hybrid solar power, lithium backup systems, and clean electrical
                  installations for homeowners, clinics, and commercial facilities.
                </p>
                <div className="flex flex-wrap gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate("contact")}
                    className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition cursor-pointer"
                  >
                    Book a Site Audit
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("projects")}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-white hover:border-slate-500 transition cursor-pointer"
                  >
                    Explore Projects
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
                  <img
                    src="./images/hero-inverter-wall.jpg"
                    alt="Clean inverter wall installation"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 bg-[#080B0F]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {PROOF_STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-mono text-2xl font-bold text-white">{s.value}</p>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        </CircuitBlock>

        {/* Home: Services Summary */}
        <CircuitBlock
          circuitId="mp-home-services"
          circuitCode="CKT-02 · SERVICES"
          energized={circuits.isEnergized("mp-home-services")}
          active={circuits.isActive("mp-home-services")}
        >
        <section className="py-16 bg-[#F6F7F9]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 mb-2">
                  What We Do
                </p>
                <h2 className="text-3xl font-bold text-slate-950">
                  Four specialized engineering pillars
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("services")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 hover:text-amber-700 cursor-pointer"
              >
                View full service catalog
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <div
                    key={service.id}
                    className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-10 w-10 rounded-lg bg-slate-950 text-amber-400 flex items-center justify-center mb-4">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-bold text-slate-950 mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate("services")}
                      className="mt-5 inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-amber-700 hover:text-amber-800 cursor-pointer"
                    >
                      Details <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        </CircuitBlock>

        {/* Home: Featured Projects Preview */}
        <CircuitBlock
          circuitId="mp-home-projects"
          circuitCode="CKT-03 · PROJECTS"
          energized={circuits.isEnergized("mp-home-projects")}
          active={circuits.isActive("mp-home-projects")}
        >
        <section className="py-16 bg-white border-y border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 mb-2">
                  Selected Builds
                </p>
                <h2 className="text-3xl font-bold text-slate-950">
                  Recent installations across Lagos &amp; Ibadan
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("projects")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 hover:text-amber-700 cursor-pointer"
              >
                Browse all case studies
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {PROJECTS.slice(0, 3).map((project) => (
                <article
                  key={project.slug}
                  onClick={() => onNavigate("projects", project.slug)}
                  className="group cursor-pointer rounded-2xl border border-slate-200 overflow-hidden hover:border-slate-400 transition"
                >
                  <div className="aspect-[16/10] bg-slate-900 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-xs text-amber-700 mb-1">
                      {project.inverterSpec} · {project.batterySpec}
                    </p>
                    <h3 className="font-bold text-slate-950 group-hover:text-amber-700 transition mb-1.5">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500">{project.location}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        </CircuitBlock>

        {/* Home: Estimator Banner */}
        <CircuitBlock
          circuitId="mp-home-estimator"
          circuitCode="CKT-04 · SIZING BUS"
          darkSurface
          energized={circuits.isEnergized("mp-home-estimator")}
          active={circuits.isActive("mp-home-estimator")}
        >
        <section className="py-16 bg-[#0B0F14] text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                Interactive Sizing Calculator
              </p>
              <h2 className="text-3xl font-bold mb-3">
                Estimate your inverter, lithium battery, and solar panel size in 60 seconds.
              </h2>
              <p className="text-slate-400">
                Use our interactive load calculator to pick your appliances and send a ready-made
                spec directly to {COMPANY.founderName}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("estimator")}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-4 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition cursor-pointer"
            >
              Open Load Estimator
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
        </CircuitBlock>

        {/* Home: Testimonials */}
        <CircuitBlock
          circuitId="mp-home-testimonials"
          circuitCode="CKT-05 · CLIENT PROOF"
          energized={circuits.isEnergized("mp-home-testimonials")}
          active={circuits.isActive("mp-home-testimonials")}
        >
        <section className="py-16 bg-[#F6F7F9]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.name}
                  className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
                >
                  <p className="text-sm text-slate-700 leading-relaxed mb-5">"{t.quote}"</p>
                  <footer className="border-t border-slate-100 pt-4">
                    <p className="text-sm font-bold text-slate-950">{t.name}</p>
                    <p className="font-mono text-xs text-slate-500">{t.detail}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
        </CircuitBlock>
      </div>
    );
  }

  // Dedicated SERVICES Page
  if (page === "services") {
    return (
      <div>
        <CircuitBlock
          circuitId="mp-services-hero"
          circuitCode="CKT-01 · CATALOG"
          darkSurface
          energized={circuits.isEnergized("mp-services-hero")}
          active={circuits.isActive("mp-services-hero")}
        >
        <section className="bg-[#0B0F14] text-white py-14 sm:py-16 spec-grid-bg">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
              Services &amp; Specifications
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold max-w-3xl mb-4">
              End-to-end power and electrical engineering.
            </h1>
            <p className="text-slate-300 max-w-2xl">
              Detailed scope, deliverables, and warranty standards across our four core service
              lines.
            </p>
          </div>
        </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-services-list"
          circuitCode="CKT-02 · PILLARS"
          energized={circuits.isEnergized("mp-services-list")}
          active={circuits.isActive("mp-services-list")}
        >
        <section className="py-14 bg-[#F6F7F9]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <div
                  key={service.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 grid lg:grid-cols-12 gap-8"
                >
                  <div className="lg:col-span-5">
                    <div className="h-11 w-11 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-950 mb-3">
                      {service.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.fullDesc}
                    </p>
                    <p className="text-xs font-mono text-slate-500 mb-6">
                      WARRANTY: {service.warranty}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        goToContactWithNotes(`Quote request for ${service.title}.`)
                      }
                      className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition cursor-pointer"
                    >
                      Request a Quote
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50 p-6">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">
                      What Is Included
                    </p>
                    <ul className="space-y-3">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-800"
                        >
                          <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        </CircuitBlock>

        {/* FAQs */}
        <CircuitBlock
          circuitId="mp-services-faq"
          circuitCode="CKT-03 · TECH FAQ"
          energized={circuits.isEnergized("mp-services-faq")}
          active={circuits.isActive("mp-services-faq")}
        >
        <section className="py-14 bg-white border-t border-slate-200">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-6">
              Common technical questions
            </h2>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
              {SERVICE_FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.q} className="bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-950 hover:bg-slate-50 cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 shrink-0 transition ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        </CircuitBlock>
      </div>
    );
  }

  // Dedicated PROJECTS Index Page
  if (page === "projects") {
    const filtered =
      activeCategory === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeCategory);

    return (
      <div>
        <CircuitBlock
          circuitId="mp-projects-hero"
          circuitCode="CKT-01 · ARCHIVE"
          darkSurface
          energized={circuits.isEnergized("mp-projects-hero")}
          active={circuits.isActive("mp-projects-hero")}
        >
        <section className="bg-[#0B0F14] text-white py-14 sm:py-16 spec-grid-bg">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
              Project Archive
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold max-w-3xl mb-4">
              Completed installations &amp; engineering case studies.
            </h1>
            <p className="text-slate-300 max-w-2xl">
              Click any installation to read the full equipment list, problem statement,
              workmanship standards, and measured outcome.
            </p>
          </div>
        </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-projects-grid"
          circuitCode="CKT-02 · CASE STUDIES"
          energized={circuits.isEnergized("mp-projects-grid")}
          active={circuits.isActive("mp-projects-grid")}
        >
        <section className="py-14 bg-[#F6F7F9]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 mb-8">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    activeCategory === cat
                      ? "bg-slate-950 text-white"
                      : "bg-white border border-slate-200 text-slate-700 hover:border-slate-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-7">
              {filtered.map((project: ProjectItem) => (
                <article
                  key={project.slug}
                  onClick={() => onNavigate("projects", project.slug)}
                  className="group cursor-pointer rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-slate-400 hover:shadow-lg transition"
                >
                  <div className="aspect-[16/10] bg-slate-900 overflow-hidden relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition duration-500"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] uppercase text-amber-400">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-slate-500 mb-2">
                      {project.location} · {project.propertyType} · {project.year}
                    </p>
                    <h2 className="text-xl font-bold text-slate-950 group-hover:text-amber-700 transition mb-2">
                      {project.title}
                    </h2>
                    <p className="text-sm text-slate-600 mb-5">{project.summary}</p>
                    <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 border border-slate-200 p-3 font-mono text-xs mb-4">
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
                          Array
                        </span>
                        <span className="font-semibold text-slate-900">
                          {project.solarSpec}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 group-hover:text-amber-700">
                      Read full case study
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        </CircuitBlock>
      </div>
    );
  }

  // Dedicated ESTIMATOR Page
  if (page === "estimator") {
    return (
      <div>
        <CircuitBlock
          circuitId="mp-estimator-hero"
          circuitCode="CKT-01 · SIZING"
          darkSurface
          energized={circuits.isEnergized("mp-estimator-hero")}
          active={circuits.isActive("mp-estimator-hero")}
        >
        <section className="bg-[#0B0F14] text-white py-14 sm:py-16 spec-grid-bg">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
              System Sizing Calculator
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold max-w-3xl mb-4">
              Size your solar and inverter setup before requesting a quote.
            </h1>
            <p className="text-slate-300 max-w-2xl">
              Pick a property preset or adjust individual appliance counts and backup hours.
              When you click send, your full spec transfers directly to the Contact page.
            </p>
          </div>
        </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-estimator-tool"
          circuitCode="CKT-02 · LOAD CALC"
          voltageLabel="MPPT CALC"
          energized={circuits.isEnergized("mp-estimator-tool")}
          active={circuits.isActive("mp-estimator-tool")}
        >
        <section className="py-14 bg-[#F6F7F9]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <LoadEstimator expanded onSendToQuote={goToContactWithNotes} />
          </div>
        </section>
        </CircuitBlock>
      </div>
    );
  }

  // Dedicated ABOUT Page
  if (page === "about") {
    return (
      <div>
        <CircuitBlock
          circuitId="mp-about-hero"
          circuitCode="CKT-01 · PROFILE"
          darkSurface
          energized={circuits.isEnergized("mp-about-hero")}
          active={circuits.isActive("mp-about-hero")}
        >
        <section className="bg-[#0B0F14] text-white py-14 sm:py-16 spec-grid-bg">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
              About {COMPANY.brandName}
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold max-w-3xl mb-4">
              Hands-on technical discipline backed by a reliable company.
            </h1>
          </div>
        </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-about-body"
          circuitCode="CKT-02 · STANDARDS"
          energized={circuits.isEnergized("mp-about-body")}
          active={circuits.isActive("mp-about-body")}
        >
        <section className="py-14 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 items-center mb-16">
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                  <img
                    src="./images/founder-aderoju.jpg"
                    alt="Engr. Aderoju portrait"
                    className="w-full aspect-[4/5] object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <p className="font-mono text-xs uppercase tracking-wider text-amber-700">
                  {COMPANY.founderRole}
                </p>
                <h2 className="text-3xl font-bold text-slate-950">{COMPANY.founderName}</h2>
                <p className="text-slate-600 leading-relaxed">
                  With nine years across residential wiring, commercial three-phase panels, and
                  hybrid solar engineering, Aderoju leads every major system design personally
                  while operating a dedicated installation and maintenance crew.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Our promise is plain: honest load sizing, neat cable routing, authentic
                  manufacturer-backed hardware, and zero shortcuts on earthing or surge
                  protection.
                </p>
                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  {[
                    "COREN & NEMSA aligned electrical standards",
                    "Thermal & earth-resistance testing on handover",
                    "Full schematic & breaker directory provided",
                    "Dedicated after-sales WhatsApp & site support",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800"
                    >
                      <Cpu className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B0F14] text-white p-8 sm:p-10 mb-14">
              <h3 className="text-2xl font-bold mb-6">Our 4-step engineering process</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {PROCESS_STEPS.map((item) => (
                  <div key={item.step} className="border-t border-slate-800 pt-4">
                    <span className="font-mono text-xs font-bold text-amber-400">
                      STEP {item.step}
                    </span>
                    <h4 className="text-base font-bold text-white mt-2 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500 mb-4">
                Supported Hardware Partners
              </p>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
                {HARDWARE_PARTNERS.map((b) => (
                  <span key={b} className="font-mono text-sm font-semibold text-slate-500">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
        </CircuitBlock>
      </div>
    );
  }

  // Dedicated CONTACT Page
  return (
    <div>
      <CircuitBlock
        circuitId="mp-contact-hero"
        circuitCode="CKT-01 · DISPATCH"
        darkSurface
        energized={circuits.isEnergized("mp-contact-hero")}
        active={circuits.isActive("mp-contact-hero")}
      >
      <section className="bg-[#0B0F14] text-white py-14 sm:py-16 spec-grid-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
            Contact &amp; Site Audit
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-3xl mb-4">
            Tell us about your power needs.
          </h1>
          <p className="text-slate-300 max-w-2xl">
            Schedule an on-site load audit or request a clear itemized quote for solar,
            inverter, or electrical work.
          </p>
        </div>
      </section>
      </CircuitBlock>

      <CircuitBlock
        circuitId="mp-contact-body"
        circuitCode="CKT-02 · QUOTE FORM"
        energized={circuits.isEnergized("mp-contact-body")}
        active={circuits.isActive("mp-contact-body")}
      >
      <section className="py-14 bg-[#F6F7F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 text-sm">
              <h2 className="text-lg font-bold text-slate-950">Direct channels</h2>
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
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm
              prefillNotes={quotePrefill}
              onClearPrefill={() => setQuotePrefill("")}
            />
          </div>
        </div>
      </section>
      </CircuitBlock>
    </div>
  );
}
