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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0A0F16] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 rounded-full bg-black/75 border border-white/15 p-2 text-slate-200 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[4/4] sm:aspect-[4/3] max-h-[420px] w-full overflow-hidden bg-slate-950">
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
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400 mb-2">
            <span className="rounded bg-amber-500/15 border border-amber-400/35 px-2.5 py-0.5 text-amber-300">
              {project.category}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              {project.location}
            </span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h3 className="text-3xl font-bold uppercase text-white mb-5">{project.title}</h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Inverter / Main", value: project.inverterSpec },
              { label: "Storage / Gear", value: project.storageSpec },
              { label: "Scope", value: project.scopeSpec },
              { label: "Outcome", value: project.outcome },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-lg border border-white/10 bg-[#06090D] p-3"
              >
                <p className="font-mono text-[10px] uppercase text-slate-500">{s.label}</p>
                <p className="font-mono text-xs sm:text-sm font-semibold text-white mt-1">
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-sm text-slate-300 leading-relaxed mb-6">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-1">
                Site Challenge
              </h4>
              <p>{project.challenge}</p>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-1">
                Engineering Solution
              </h4>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#06090D] p-4">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
              Commissioning &amp; Handover Checks
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {project.handoverChecks.map((check) => (
                <li key={check} className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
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
