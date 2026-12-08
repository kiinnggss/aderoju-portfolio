import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, Expand, MapPin, X } from "lucide-react";
import { FIELD_GALLERY, type FieldGalleryItem } from "../data/bundledAssets";

export function CompanyChrome() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 460);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="daylight-grain" aria-hidden="true" />
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0A5C36]/25 bg-[#062C1E] text-[#FACC15] shadow-lg transition-all duration-300 hover:bg-[#0A5C36] cursor-pointer ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </>
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal-block ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

export function EmeraldSpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !ref.current
    ) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onMouseMove={handleMove} className={`emerald-spotlight ${className}`}>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function CompanyPhotoAccordion() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox, setLightbox] = useState<FieldGalleryItem | null>(null);

  return (
    <div>
      <div className="company-accordion">
        {FIELD_GALLERY.map((item, idx) => {
          const expanded = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => setLightbox(item)}
              className={`company-accordion-item group text-left cursor-pointer ${
                expanded ? "is-expanded" : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                className={`absolute inset-0 transition-opacity duration-300 ${
                  expanded
                    ? "bg-gradient-to-t from-[#041F15]/90 via-[#041F15]/20 to-transparent"
                    : "bg-gradient-to-t from-[#041F15]/85 via-[#041F15]/40 to-[#041F15]/15"
                }`}
              />
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#062C1E]/85 border border-white/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#FACC15]">
                  {item.code}
                </span>
                {expanded && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#062C1E]">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#FACC15] truncate">
                  {item.spec}
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-tight mt-0.5 truncate">
                  {item.title}
                </h3>
                <p
                  className={`mt-1 inline-flex items-center gap-1 text-xs text-emerald-100/90 transition-opacity duration-300 ${
                    expanded ? "opacity-100" : "opacity-80 md:opacity-0"
                  }`}
                >
                  <MapPin className="h-3 w-3 text-[#FACC15]" />
                  {item.location}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041F15]/85 backdrop-blur-md p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl overflow-hidden border border-emerald-900/30 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 z-10 rounded-full bg-[#062C1E]/90 p-2 text-white hover:bg-[#0A5C36] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="bg-[#062C1E] flex items-center justify-center max-h-[75vh] overflow-hidden">
              <img
                src={lightbox.image}
                alt={lightbox.title}
                loading="eager"
                decoding="sync"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#0A5C36]">
                  {lightbox.code} · {lightbox.spec}
                </p>
                <h4 className="text-xl font-bold text-[#0B1F16] mt-0.5">{lightbox.title}</h4>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600">
                <MapPin className="h-3.5 w-3.5 text-[#0A5C36]" />
                {lightbox.location}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
