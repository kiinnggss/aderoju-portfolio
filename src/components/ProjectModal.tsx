import { CheckCircle2, MapPin, ShieldCheck, X } from "lucide-react";
import type { ProjectItem } from "../data/portfolioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onRequestSimilar }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 rounded-full bg-slate-950/80 p-2 text-white hover:bg-slate-900 transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-700 mb-2">
            <span className="rounded bg-amber-100 px-2.5 py-1 font-semibold">
              {project.category}
            </span>
            <span className="text-slate-500">·</span>
            <span className="inline-flex items-center gap-1 text-slate-600">
              <MapPin className="h-3.5 w-3.5" />
              {project.location}
            </span>
            <span className="text-slate-500">·</span>
            <span className="text-slate-600">{project.year}</span>
          </div>

          <h3 className="text-2xl font-bold text-slate-950 mb-4">{project.title}</h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Inverter / Main", value: project.inverterSpec },
              { label: "Storage / Gear", value: project.batterySpec },
              { label: "Solar / Scope", value: project.solarSpec },
              { label: "Performance", value: project.runtimeSpec },
            ].map((spec) => (
              <div
                key={spec.label}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3"
              >
                <p className="text-[11px] uppercase tracking-wider text-slate-500">
                  {spec.label}
                </p>
                <p className="font-mono text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-sm text-slate-700 leading-relaxed mb-6">
            <div>
              <h4 className="font-semibold text-slate-950 mb-1">Client challenge</h4>
              <p>{project.challenge}</p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-950 mb-1">Engineering solution</h4>
              <p>{project.solution}</p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-950 mb-1">Measured outcome</h4>
              <p>{project.outcome}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="rounded-xl border border-slate-200 p-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3">
                Equipment Installed
              </h4>
              <ul className="space-y-2 text-sm text-slate-700">
                {project.equipment.map((eq) => (
                  <li key={eq} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3">
                Workmanship &amp; Safety Notes
              </h4>
              <ul className="space-y-2 text-sm text-slate-700">
                {project.workmanshipNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-slate-700 shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onRequestSimilar(project);
                onClose();
              }}
              className="rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition cursor-pointer"
            >
              Request a Similar Build
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
