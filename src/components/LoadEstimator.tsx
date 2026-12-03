import { useMemo, useState } from "react";
import { ArrowRight, BatteryCharging, Calculator, Cpu, RotateCcw, Sun, Zap } from "lucide-react";
import { APPLIANCES } from "../data/portfolioData";

interface LoadEstimatorProps {
  onSendToQuote: (summaryText: string) => void;
  expanded?: boolean;
}

const PRESETS: Record<string, { label: string; hours: number; qty: Record<string, number> }> = {
  apartment: {
    label: "2-Bed Apartment",
    hours: 10,
    qty: {
      "led-lights": 8,
      "ceiling-fans": 3,
      "tv-decoder": 1,
      fridge: 1,
      "router-laptops": 2,
      "desktop-pc": 0,
      "inverter-ac": 0,
      "water-pump": 0,
    },
  },
  duplex: {
    label: "4-Bed Duplex + AC",
    hours: 12,
    qty: {
      "led-lights": 14,
      "ceiling-fans": 5,
      "tv-decoder": 2,
      fridge: 2,
      "router-laptops": 2,
      "desktop-pc": 0,
      "inverter-ac": 2,
      "water-pump": 1,
    },
  },
  office: {
    label: "Small Office / Clinic",
    hours: 8,
    qty: {
      "led-lights": 16,
      "ceiling-fans": 4,
      "tv-decoder": 1,
      fridge: 1,
      "router-laptops": 3,
      "desktop-pc": 6,
      "inverter-ac": 2,
      "water-pump": 0,
    },
  },
};

export function LoadEstimator({ onSendToQuote, expanded = false }: LoadEstimatorProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const item of APPLIANCES) {
      initial[item.id] = item.defaultQty;
    }
    return initial;
  });
  const [backupHours, setBackupHours] = useState<number>(10);

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(30, (prev[id] ?? 0) + delta)),
    }));
  };

  const applyPreset = (key: string) => {
    const preset = PRESETS[key];
    if (!preset) return;
    setQuantities({ ...preset.qty });
    setBackupHours(preset.hours);
  };

  const resetEstimator = () => {
    const initial: Record<string, number> = {};
    for (const item of APPLIANCES) {
      initial[item.id] = item.defaultQty;
    }
    setQuantities(initial);
    setBackupHours(10);
  };

  const result = useMemo(() => {
    let totalWatts = 0;
    const selectedLines: string[] = [];
    for (const item of APPLIANCES) {
      const qty = quantities[item.id] ?? 0;
      if (qty > 0) {
        totalWatts += qty * item.watts;
        selectedLines.push(`${qty}x ${item.name}`);
      }
    }

    // Apply realistic diversity factor (0.78) for simultaneous load
    const effectiveWatts = Math.round(totalWatts * 0.78);
    const requiredKvaRaw = (totalWatts / 0.8) / 1000;
    const kvaTiers = [1.5, 2.5, 3.5, 5, 8, 10, 12, 15, 20, 30];
    const recommendedKva =
      totalWatts === 0
        ? 0
        : kvaTiers.find((tier) => tier >= requiredKvaRaw * 1.15) ?? 30;

    // Usable lithium energy needed (90% DoD, 90% inverter efficiency)
    const energyKwh = (effectiveWatts * backupHours) / 1000;
    const batteryPacks = totalWatts === 0 ? 0 : Math.max(1, Math.ceil(energyKwh / 4.2));
    const batteryKwh = Number((batteryPacks * 5.12).toFixed(2));

    // Solar panels (550W) assuming 4.5 peak sun hours and 80% real-world yield
    const solarPanels =
      totalWatts === 0
        ? 0
        : Math.max(4, Math.ceil((batteryKwh * 1000) / (550 * 4.5 * 0.78)));
    const solarKw = Number(((solarPanels * 550) / 1000).toFixed(1));

    const summaryText =
      totalWatts === 0
        ? ""
        : `Estimated Load: ${totalWatts.toLocaleString()}W peak (${backupHours} hrs backup) | Suggested Spec: ${recommendedKva} kVA Hybrid Inverter, ${batteryKwh} kWh LiFePO4 (${batteryPacks}x 5.12 kWh), ${solarPanels}x 550W Solar Panels (${solarKw} kWp) | Appliances: ${selectedLines.join(", ")}.`;

    return {
      totalWatts,
      effectiveWatts,
      recommendedKva,
      batteryPacks,
      batteryKwh,
      solarPanels,
      solarKw,
      summaryText,
    };
  }, [quantities, backupHours]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0D131A] text-slate-100 shadow-2xl overflow-hidden">
      <div className="border-b border-slate-800/90 px-6 py-5 sm:px-8 flex flex-wrap items-center justify-between gap-4 bg-[#101822]">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Interactive Sizing Tool
            </p>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Solar &amp; Inverter Load Estimator
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {Object.entries(PRESETS).map(([key, preset]) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className="rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-amber-500/60 hover:text-white transition cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={resetEstimator}
            title="Reset quantities"
            className="rounded-md border border-slate-700 bg-slate-900/80 p-1.5 text-slate-400 hover:text-white hover:border-slate-500 transition cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className={`grid gap-0 ${expanded ? "lg:grid-cols-12" : "lg:grid-cols-12"}`}>
        {/* Left: Appliances */}
        <div className="lg:col-span-7 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-slate-800/90">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-300">
              Select appliances to power
            </span>
            <span className="font-mono text-xs text-slate-400">
              QTY × WATTS
            </span>
          </div>

          <div className="divide-y divide-slate-800/80">
            {APPLIANCES.map((item) => {
              const qty = quantities[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-100 truncate">
                      {item.name}
                    </p>
                    <p className="font-mono text-xs text-slate-400">
                      {item.watts}W · {item.category}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                      aria-label={`Decrease ${item.name}`}
                      className="h-8 w-8 rounded-md border border-slate-700 bg-slate-900 text-slate-200 hover:border-amber-500/70 hover:text-white transition cursor-pointer font-mono"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-mono text-sm font-semibold text-white">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      aria-label={`Increase ${item.name}`}
                      className="h-8 w-8 rounded-md border border-slate-700 bg-slate-900 text-slate-200 hover:border-amber-500/70 hover:text-white transition cursor-pointer font-mono"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Backup hours slider */}
          <div className="mt-6 pt-5 border-t border-slate-800/90">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="backup-hours" className="text-sm font-medium text-slate-200">
                Target night / outage backup duration
              </label>
              <span className="font-mono text-sm font-semibold text-amber-400">
                {backupHours} hours
              </span>
            </div>
            <input
              id="backup-hours"
              type="range"
              min={4}
              max={24}
              step={2}
              value={backupHours}
              onChange={(e) => setBackupHours(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[11px] text-slate-500 mt-1">
              <span>4 hrs</span>
              <span>12 hrs</span>
              <span>24 hrs</span>
            </div>
          </div>
        </div>

        {/* Right: Output Spec */}
        <div className="lg:col-span-5 p-6 sm:p-8 bg-[#0A0F15] flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-slate-400 mb-4">
              Recommended System Spec
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <div className="flex items-center gap-2 text-amber-400 mb-1.5">
                  <Zap className="h-4 w-4" />
                  <span className="text-xs font-medium text-slate-400">Peak Load</span>
                </div>
                <p className="font-mono text-xl font-bold text-white">
                  {result.totalWatts.toLocaleString()}W
                </p>
                <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                  ~{result.effectiveWatts.toLocaleString()}W avg draw
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <div className="flex items-center gap-2 text-amber-400 mb-1.5">
                  <Cpu className="h-4 w-4" />
                  <span className="text-xs font-medium text-slate-400">Inverter</span>
                </div>
                <p className="font-mono text-xl font-bold text-white">
                  {result.recommendedKva ? `${result.recommendedKva} kVA` : "0 kVA"}
                </p>
                <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                  Pure sine hybrid
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <div className="flex items-center gap-2 text-amber-400 mb-1.5">
                  <BatteryCharging className="h-4 w-4" />
                  <span className="text-xs font-medium text-slate-400">LiFePO4 Bank</span>
                </div>
                <p className="font-mono text-xl font-bold text-white">
                  {result.batteryKwh} kWh
                </p>
                <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                  {result.batteryPacks} × 5.12 kWh 48V
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <div className="flex items-center gap-2 text-amber-400 mb-1.5">
                  <Sun className="h-4 w-4" />
                  <span className="text-xs font-medium text-slate-400">Solar Array</span>
                </div>
                <p className="font-mono text-xl font-bold text-white">
                  {result.solarKw} kWp
                </p>
                <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                  {result.solarPanels} × 550W panels
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3.5 text-xs text-slate-300 leading-relaxed mb-6">
              This estimate gives a realistic ballpark for planning. Aderoju confirms exact
              surge loads, cable gauges, and roof space during an on-site load audit.
            </div>
          </div>

          <button
            type="button"
            disabled={result.totalWatts === 0}
            onClick={() => onSendToQuote(result.summaryText)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            Send This Spec for a Quote
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
