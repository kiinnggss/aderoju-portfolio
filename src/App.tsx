import { useEffect, useState } from "react";
import { Layers, LayoutList, Menu, MessageCircle, Phone, X, Zap } from "lucide-react";
import { COMPANY } from "./data/portfolioData";
import { SinglePagePortfolio } from "./pages/SinglePagePortfolio";
import { MultiPagePortfolio, type MultiPageRoute } from "./pages/MultiPagePortfolio";

type DemoMode = "single" | "multi";

const VALID_MULTI_PAGES: MultiPageRoute[] = [
  "home",
  "services",
  "projects",
  "estimator",
  "about",
  "contact",
];

function parseHash(): { mode: DemoMode; page: MultiPageRoute; slug: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean);
  if (parts[0] === "multi") {
    const candidate = parts[1] as MultiPageRoute | undefined;
    const page = candidate && VALID_MULTI_PAGES.includes(candidate) ? candidate : "home";
    const slug = page === "projects" && parts[2] ? parts[2] : null;
    return { mode: "multi", page, slug };
  }
  return { mode: "single", page: "home", slug: null };
}

export default function App() {
  const initial = parseHash();
  const [mode, setMode] = useState<DemoMode>(initial.mode);
  const [multiPage, setMultiPage] = useState<MultiPageRoute>(initial.page);
  const [projectSlug, setProjectSlug] = useState<string | null>(initial.slug);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setMode(parsed.mode);
      setMultiPage(parsed.page);
      setProjectSlug(parsed.slug);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const switchMode = (nextMode: DemoMode) => {
    setMode(nextMode);
    setMobileMenuOpen(false);
    if (nextMode === "single") {
      window.location.hash = "/single";
    } else {
      window.location.hash = `/multi/${multiPage}`;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateMulti = (nextPage: MultiPageRoute, slug: string | null = null) => {
    setMode("multi");
    setMultiPage(nextPage);
    setProjectSlug(slug);
    setMobileMenuOpen(false);
    window.location.hash = slug ? `/multi/${nextPage}/${slug}` : `/multi/${nextPage}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const singleNavItems = [
    { label: "Services", href: "#sp-services" },
    { label: "Projects", href: "#sp-projects" },
    { label: "Load Estimator", href: "#sp-estimator" },
    { label: "About", href: "#sp-about" },
    { label: "Contact", href: "#sp-contact" },
  ];

  const multiNavItems: Array<{ label: string; page: MultiPageRoute }> = [
    { label: "Home", page: "home" },
    { label: "Services", page: "services" },
    { label: "Projects", page: "projects" },
    { label: "Load Estimator", page: "estimator" },
    { label: "About", page: "about" },
    { label: "Contact", page: "contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Demo Mode Switcher */}
      <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-medium">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold uppercase tracking-wider">
              Aderoju Demo Preview
            </span>
            <span className="hidden sm:inline text-slate-900/80">
              Compare both portfolio architectures live:
            </span>
          </div>

          <div className="inline-flex rounded-lg bg-slate-950/15 p-0.5">
            <button
              type="button"
              onClick={() => switchMode("single")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                mode === "single"
                  ? "bg-slate-950 text-white shadow-xs"
                  : "text-slate-950 hover:bg-slate-950/10"
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              Single-Page Site
            </button>
            <button
              type="button"
              onClick={() => switchMode("multi")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                mode === "multi"
                  ? "bg-slate-950 text-white shadow-xs"
                  : "text-slate-950 hover:bg-slate-950/10"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Multi-Page Site
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#0B0F14]/95 backdrop-blur-md text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() =>
              mode === "single"
                ? document.getElementById("sp-top")?.scrollIntoView({ behavior: "smooth" })
                : navigateMulti("home")
            }
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="h-9 w-9 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center">
              <Zap className="h-5 w-5 fill-current" />
            </div>
            <div>
              <span className="block font-display text-sm font-extrabold tracking-wide leading-none">
                {COMPANY.shortName}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 mt-0.5">
                Solar · Inverter · Electrical
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {mode === "single"
              ? singleNavItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-sm font-medium text-slate-300 hover:text-white transition"
                  >
                    {item.label}
                  </a>
                ))
              : multiNavItems.map((item) => (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => navigateMulti(item.page)}
                    className={`text-sm font-medium transition cursor-pointer ${
                      multiPage === item.page
                        ? "text-amber-400"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              {COMPANY.phone}
            </a>
            <a
              href={`https://wa.me/${COMPANY.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className="md:hidden rounded-lg border border-slate-800 p-2 text-slate-300 hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-[#0B0F14] px-4 py-4 space-y-2">
            {mode === "single"
              ? singleNavItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900"
                  >
                    {item.label}
                  </a>
                ))
              : multiNavItems.map((item) => (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => navigateMulti(item.page)}
                    className={`block w-full text-left rounded-lg px-3 py-2 text-sm font-medium cursor-pointer ${
                      multiPage === item.page
                        ? "bg-amber-500/15 text-amber-400"
                        : "text-slate-200 hover:bg-slate-900"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
            <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Aderoju
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {mode === "single" ? (
          <SinglePagePortfolio />
        ) : (
          <MultiPagePortfolio
            page={multiPage}
            projectSlug={projectSlug}
            onNavigate={navigateMulti}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#080B0F] text-slate-400 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 pb-8 border-b border-slate-800/80">
            <div>
              <div className="flex items-center gap-2 text-white mb-3">
                <Zap className="h-5 w-5 text-amber-400" />
                <span className="font-display font-bold">{COMPANY.brandName}</span>
              </div>
              <p className="text-sm leading-relaxed">
                Solar installations, hybrid inverters, lithium storage, and compliant
                electrical engineering led by {COMPANY.founderName}.
              </p>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-white mb-3">
                Service Areas
              </p>
              <ul className="space-y-1.5 text-sm">
                {COMPANY.coverage.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-white mb-3">
                Direct Contact
              </p>
              <p className="font-mono text-sm text-slate-200">{COMPANY.phone}</p>
              <p className="text-sm mt-1">{COMPANY.email}</p>
              <p className="text-xs text-slate-500 mt-3">{COMPANY.hours}</p>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <span>
              © {new Date().getFullYear()} {COMPANY.brandName}. All rights reserved.
            </span>
            <span className="font-mono">
              Mode: {mode === "single" ? "Single-Page Demo" : `Multi-Page Demo (${multiPage})`}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
