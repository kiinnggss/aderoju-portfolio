import { useEffect } from "react";
import { MapPin, ShieldCheck, X } from "lucide-react";
import type { CompanyProject } from "../data/companyData";

interface ProjectCaseModalProps {
  project: CompanyProject | null;
  onClose: () => void;
}

export function ProjectCaseModal({ project, onClose }: ProjectCaseModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08241A]/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="panel-enter relative max-h-[90vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border border-[#CBD4CC] bg-[#FAF9F5] text-[#10231B]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 rounded-full bg-[#08241A]/90 p-2 text-white hover:bg-[#C8501E] transition-colors duration-150 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[4/4] sm:aspect-[4/3] max-h-[420px] w-full overflow-hidden bg-[#08241A]">
          <img
            src={project.image}
            alt={project.title}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#3C5248] mb-2">
            <span className="font-semibold text-[#A83B10]">{project.category}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#C8501E]" />
              {project.location}
            </span>
            <span>·</span>
            <span className="font-mono tabular-data">{project.year}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-[#10231B] mb-5">{project.title}</h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#DFE6DF] mb-6">
            {[
              { label: "Inverter / Main", value: project.inverterSpec },
              { label: "Storage / Gear", value: project.storageSpec },
              { label: "Scope", value: project.scopeSpec },
              { label: "Outcome", value: project.outcome },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-xs text-[#4C6257]">{s.label}</p>
                <p className="font-mono text-xs sm:text-sm font-semibold text-[#10231B] mt-1 tabular-data">
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-sm text-[#354B40] leading-relaxed max-w-[64ch] mb-6">
            <div>
              <h4 className="text-sm font-bold text-[#10231B] mb-1">Site challenge</h4>
              <p>{project.challenge}</p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#10231B] mb-1">Engineering solution</h4>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="border-t border-[#DFE6DF] pt-5">
            <h4 className="text-sm font-bold text-[#10231B] mb-3">
              Commissioning and handover checks
            </h4>
            <ul className="space-y-2 text-sm text-[#1E352A]">
              {project.handoverChecks.map((check) => (
                <li key={check} className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#C8501E] shrink-0 mt-0.5" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
