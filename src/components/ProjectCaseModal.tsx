import { MapPin, ShieldCheck, X } from "lucide-react";
import type { CompanyProject } from "../data/companyData";

interface ProjectCaseModalProps {
  project: CompanyProject | null;
  onClose: () => void;
}

export function ProjectCaseModal({ project, onClose }: ProjectCaseModalProps) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041F15]/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#D4E2DA] bg-white text-[#0B1F16] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 rounded-full bg-[#062C1E]/90 p-2 text-white hover:bg-[#0A5C36] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[4/4] sm:aspect-[4/3] max-h-[420px] w-full overflow-hidden bg-[#062C1E]">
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
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#4C6257] mb-2">
            <span className="rounded-full bg-[#ECF7F0] border border-[#BFE0CD] px-2.5 py-0.5 text-[#0A5C36] font-semibold">
              {project.category}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#0A5C36]" />
              {project.location}
            </span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1F16] mb-5">{project.title}</h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Inverter / Main", value: project.inverterSpec },
              { label: "Storage / Gear", value: project.storageSpec },
              { label: "Scope", value: project.scopeSpec },
              { label: "Outcome", value: project.outcome },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-[#DCE8E1] bg-[#F6FAF7] p-3"
              >
                <p className="font-mono text-[10px] uppercase text-[#5C7267]">{s.label}</p>
                <p className="font-mono text-xs sm:text-sm font-semibold text-[#0B1F16] mt-1">
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-sm text-[#354B40] leading-relaxed mb-6">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#0A5C36] font-semibold mb-1">
                Site Challenge
              </h4>
              <p>{project.challenge}</p>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#0A5C36] font-semibold mb-1">
                Engineering Solution
              </h4>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="rounded-xl border border-[#DCE8E1] bg-[#F6FAF7] p-4">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#4C6257] mb-3">
              Commissioning &amp; Handover Checks
            </h4>
            <ul className="space-y-2 text-sm text-[#1E352A]">
              {project.handoverChecks.map((check) => (
                <li key={check} className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#0A5C36] shrink-0 mt-0.5" />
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
