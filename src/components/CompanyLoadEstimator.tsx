import { useMemo, useState } from "react";
import { BatteryCharging, MessageCircle, Minus, Plus, Sun, Zap } from "lucide-react";
import { COMPANY, ESTIMATOR_APPLIANCES } from "../data/companyData";

export function CompanyLoadEstimator() {
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(ESTIMATOR_APPLIANCES.map((a) => [a.id, a.defaultQty]))
  );
  const [backupHours, setBackupHours] = useState(10);

  const adjust = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(30, (prev[id] ?? 0) + delta)),
    }));
  };

  const calc = useMemo(() => {
    const connectedWatts = ESTIMATOR_APPLIANCES.reduce(
      (sum, item) => sum + item.watts * (quantities[item.id] ?? 0),
      0
    );
    const activeWatts = Math.round(connectedWatts * 0.72);
    const rawKva = (activeWatts / 0.8) * 1.25 / 1000;
    const standardKva = [1.5, 2.5, 3.5, 5, 7.5, 10, 15, 20, 30];
    const inverterKva = standardKva.find((k) => k >= rawKva) ?? Math.ceil(rawKva / 5) * 5;
    const dailyWh = activeWatts * backupHours;
    const lithiumKwh = Math.max(2.5, Math.ceil((dailyWh / (0.85 * 0.9)) / 2500) * 2.5);
    const solarKwp = Math.max(1.2, Number(((dailyWh * 1.25) / 4200).toFixed(1)));
    return { connectedWatts, activeWatts, inverterKva, lithiumKwh, solarKwp };
  }, [quantities, backupHours]);

  const whatsappEstimateUrl = useMemo(() => {
    const text = `Hello Aderoju Energy Systems LTD, I used your site estimator: ~${calc.activeWatts}W active load, ${backupHours}h backup -> suggested ${calc.inverterKva} kVA hybrid inverter, ${calc.lithiumKwh} kWh lithium storage, and ${calc.solarKwp} kWp solar array. Please send a quote.`;
    return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [calc, backupHours]);

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#06090D] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
              Appliance Load Schedule
            </p>
            <h3 className="text-2xl font-bold uppercase text-white mt-0.5">
              Select what you want powered
            </h3>
          </div>
          <span className="font-mono text-xs text-slate-400">
            Connected: <strong className="text-white">{calc.connectedWatts.toLocaleString()} W</strong>
          </span>
        </div>

        <div className="divide-y divide-white/10">
          {ESTIMATOR_APPLIANCES.map((item) => {
            const qty = quantities[item.id] ?? 0;
            return (
              <div
                key={item.id}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-100 truncate">{item.name}</p>
                  <p className="font-mono text-[11px] text-slate-500">{item.watts}W each</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => adjust(item.id, -1)}
                    aria-label={`Decrease ${item.name}`}
                    className="h-8 w-8 rounded-lg border border-white/15 bg-white/[0.03] text-slate-300 hover:border-amber-400/60 hover:text-white flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center font-mono text-sm font-semibold text-white">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjust(item.id, 1)}
                    aria-label={`Increase ${item.name}`}
                    className="h-8 w-8 rounded-lg border border-white/15 bg-white/[0.03] text-slate-300 hover:border-amber-400/60 hover:text-white flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-5 border-t border-white/10">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="uppercase tracking-wider text-slate-400">
              Target Backup Autonomy
            </span>
            <span className="text-amber-400 font-semibold">{backupHours} Hours</span>
          </div>
          <input
            type="range"
            min={4}
            max={24}
            step={2}
            value={backupHours}
            onChange={(e) => setBackupHours(Number(e.target.value))}
            aria-label="Target backup autonomy in hours"
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className="flex justify-between font-mono text-[10px] text-slate-500 mt-1">
            <span>4h</span>
            <span>12h</span>
            <span>24h Off-Grid</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl border border-amber-400/35 bg-[#06090D] p-6 sm:p-7">
        <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400 mb-1">
          Recommended System Architecture
        </p>
        <h3 className="text-2xl font-bold uppercase text-white mb-5">
          Preliminary Sizing Output
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 mb-6">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Zap className="h-4 w-4 text-amber-400" />
              <span className="font-mono text-xs uppercase text-slate-400">Inverter Rating</span>
            </div>
            <span className="font-display text-2xl font-extrabold text-white">
              {calc.inverterKva} kVA
            </span>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <BatteryCharging className="h-4 w-4 text-emerald-400" />
              <span className="font-mono text-xs uppercase text-slate-400">LiFePO4 Storage</span>
            </div>
            <span className="font-display text-2xl font-extrabold text-white">
              {calc.lithiumKwh} kWh
            </span>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Sun className="h-4 w-4 text-amber-300" />
              <span className="font-mono text-xs uppercase text-slate-400">Solar PV Array</span>
            </div>
            <span className="font-display text-2xl font-extrabold text-white">
              {calc.solarKwp} kWp
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed mb-6">
          Estimated active draw: <strong className="text-slate-200">{calc.activeWatts.toLocaleString()}W</strong>{" "}
          (72% diversity factor). Final inverter, battery, and cable sizing is confirmed after our physical site audit.
        </p>

        <a
          href={whatsappEstimateUrl}
          target="_blank"
          rel="noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition"
        >
          <MessageCircle className="h-4 w-4" />
          Send This Estimate on WhatsApp
        </a>
      </div>
    </div>
  );
}
