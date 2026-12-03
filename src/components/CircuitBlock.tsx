import type { ReactNode } from "react";

interface CircuitBlockProps {
  circuitId: string;
  circuitCode: string;
  energized: boolean;
  active: boolean;
  voltageLabel?: string;
  darkSurface?: boolean;
  children: ReactNode;
  className?: string;
}

export function CircuitBlock({
  circuitId,
  circuitCode,
  energized,
  active,
  voltageLabel = "230V AC",
  darkSurface = false,
  children,
  className = "",
}: CircuitBlockProps) {
  return (
    <div
      data-circuit-target={circuitId}
      className={`relative transition-all duration-500 ${
        !energized && !active ? "circuit-standby" : ""
      } ${active ? "circuit-energizing" : ""} ${className}`}
    >
      {/* Corner terminal locks while energizing */}
      {active && (
        <>
          <span className="pointer-events-none absolute top-0 left-0 z-30 h-2.5 w-2.5 border-t-2 border-l-2 border-amber-500" />
          <span className="pointer-events-none absolute top-0 right-0 z-30 h-2.5 w-2.5 border-t-2 border-r-2 border-amber-500" />
          <span className="pointer-events-none absolute bottom-0 left-0 z-30 h-2.5 w-2.5 border-b-2 border-l-2 border-amber-500" />
          <span className="pointer-events-none absolute bottom-0 right-0 z-30 h-2.5 w-2.5 border-b-2 border-r-2 border-amber-500" />
        </>
      )}

      {/* Standby / Energizing technical circuit tag */}
      {(!energized || active) && (
        <div
          className={`pointer-events-none absolute top-3 right-4 z-30 inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider shadow-sm ${
            active
              ? "border-amber-500 bg-amber-500 text-slate-950"
              : darkSurface
                ? "border-amber-500/40 bg-slate-950/90 text-amber-400"
                : "border-amber-600/40 bg-slate-950/90 text-amber-400"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              active ? "bg-slate-950 animate-pulse" : "bg-amber-500/60"
            }`}
          />
          {active
            ? `${circuitCode} · ENERGIZING · ${voltageLabel}`
            : `${circuitCode} · STANDBY · 0V`}
        </div>
      )}

      {/* Content reveal */}
      <div
        className={`transition-all duration-500 ease-out ${
          energized
            ? "opacity-100 translate-y-0 blur-0"
            : active
              ? "opacity-75 translate-y-0.5 blur-[0.4px]"
              : "opacity-30 translate-y-1.5 blur-[1.2px] saturate-50"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
