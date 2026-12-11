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
    const rawKva = ((activeWatts / 0.8) * 1.25) / 1000;
    const standardKva = [1.5, 2.5, 3.5, 5, 7.5, 10, 15, 20, 30];
    const inverterKva = standardKva.find((k) => k >= rawKva) ?? Math.ceil(rawKva / 5) * 5;
    const dailyWh = activeWatts * backupHours;
    const lithiumKwh = Math.max(2.5, Math.ceil(dailyWh / (0.85 * 0.9) / 2500) * 2.5);
    const solarKwp = Math.max(1.2, Number(((dailyWh * 1.25) / 4200).toFixed(1)));
    return { connectedWatts, activeWatts, inverterKva, lithiumKwh, solarKwp };
  }, [quantities, backupHours]);

  const whatsappEstimateUrl = useMemo(() => {
    const text = `Hello Aderoju Energy Systems LTD, I used your website calculator: ~${calc.activeWatts}W active load, ${backupHours}h backup -> suggested ${calc.inverterKva} kVA hybrid inverter, ${calc.lithiumKwh} kWh lithium storage, and ${calc.solarKwp} kWp solar array. Please send a quote.`;
    return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [calc, backupHours]);

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 rounded-2xl border border-[#D4E2DA] bg-white p-5 sm:p-7 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#E3ECE7]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#0A5C36] font-semibold">
              Step 1 · Select Your Appliances
            </p>
            <h3 className="text-xl font-bold text-[#0B1F16] mt-0.5">
              What do you want powered?
            </h3>
          </div>
          <span className="rounded-full bg-[#EFF6F2] px-3 py-1 font-mono text-xs text-[#0A5C36]">
            Total Connected: <strong>{calc.connectedWatts.toLocaleString()} W</strong>
          </span>
        </div>

        <div className="divide-y divide-[#EBF2EE]">
          {ESTIMATOR_APPLIANCES.map((item) => {
            const qty = quantities[item.id] ?? 0;
            return (
              <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#0B1F16] truncate">{item.name}</p>
                  <p className="font-mono text-[11px] text-[#4A5F54]">{item.watts}W each</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => adjust(item.id, -1)}
                    aria-label={`Decrease ${item.name}`}
                    className="h-8 w-8 rounded-lg border border-[#CFE0D6] bg-[#F6FAF7] text-[#0B1F16] hover:border-[#0A5C36] flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center font-mono text-sm font-semibold text-[#0B1F16]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjust(item.id, 1)}
                    aria-label={`Increase ${item.name}`}
                    className="h-8 w-8 rounded-lg border border-[#CFE0D6] bg-[#F6FAF7] text-[#0B1F16] hover:border-[#0A5C36] flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-5 border-t border-[#E3ECE7]">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="uppercase tracking-wider text-[#4C6257]">
              Backup Hours Needed
            </span>
            <span className="text-[#0A5C36] font-bold">{backupHours} Hours</span>
          </div>
          <input
            type="range"
            min={4}
            max={24}
            step={2}
            value={backupHours}
            onChange={(e) => setBackupHours(Number(e.target.value))}
            aria-label="Backup hours needed"
            className="w-full accent-[#0A5C36] cursor-pointer"
          />
          <div className="flex justify-between font-mono text-[10px] text-[#4A5F54] mt-1">
            <span>4h Backup</span>
            <span>12h Overnight</span>
            <span>24h Full Autonomy</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-[#062C1E] text-white p-6 sm:p-8 shadow-xl">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#FACC15] mb-1">
          Step 2 · Recommended System
        </p>
        <h3 className="text-2xl font-bold text-white mb-5">Your Preliminary Sizing</h3>

        <div className="space-y-3 mb-6">
          <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Zap className="h-4 w-4 text-[#FACC15]" />
              <span className="text-xs font-medium text-emerald-100">Inverter Size</span>
            </div>
            <span className="font-display text-2xl font-bold text-white">
              {calc.inverterKva} kVA
            </span>
          </div>

          <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <BatteryCharging className="h-4 w-4 text-[#4ADE80]" />
              <span className="text-xs font-medium text-emerald-100">LiFePO4 Battery</span>
            </div>
            <span className="font-display text-2xl font-bold text-white">
              {calc.lithiumKwh} kWh
            </span>
          </div>

          <div className="rounded-xl border border-white/12 bg-white/[0.06] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Sun className="h-4 w-4 text-[#FACC15]" />
              <span className="text-xs font-medium text-emerald-100">Solar Panel Array</span>
            </div>
            <span className="font-display text-2xl font-bold text-white">
              {calc.solarKwp} kWp
            </span>
          </div>
        </div>

        <p className="text-xs text-emerald-100/80 leading-relaxed mb-6">
          Based on ~<strong className="text-white">{calc.activeWatts.toLocaleString()}W</strong>{" "}
          average active load. Our engineers confirm exact cable gauge and battery count during your site audit.
        </p>

        <a
          href={whatsappEstimateUrl}
          target="_blank"
          rel="noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3.5 text-sm font-bold text-[#062C1E] hover:bg-[#FDE047] transition"
        >
          <MessageCircle className="h-4 w-4" />
          Get Price for This System on WhatsApp
        </a>
      </div>
    </div>
  );
}
