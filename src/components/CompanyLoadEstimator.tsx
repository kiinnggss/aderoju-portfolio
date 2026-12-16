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
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 border-t border-[#CBD4CC] pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5 pb-4 border-b border-[#DFE6DF]">
          <h3 className="text-xl font-bold text-[#10231B]">Appliance load schedule</h3>
          <span className="font-mono text-xs text-[#3C5248] tabular-data">
            Connected load:{" "}
            <strong className="text-[#10231B]">{calc.connectedWatts.toLocaleString()} W</strong>
          </span>
        </div>

        <div className="divide-y divide-[#E7ECE7]">
          {ESTIMATOR_APPLIANCES.map((item) => {
            const qty = quantities[item.id] ?? 0;
            return (
              <div key={item.id} className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#10231B] truncate">{item.name}</p>
                  <p className="font-mono text-[11px] text-[#4C6257] tabular-data">
                    {item.watts}W each
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => adjust(item.id, -1)}
                    aria-label={`Decrease ${item.name}`}
                    className="press-cta h-8 w-8 rounded-lg border border-[#CBD4CC] bg-white text-[#10231B] hover:border-[#08241A] flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center font-mono text-sm font-semibold text-[#10231B] tabular-data">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjust(item.id, 1)}
                    aria-label={`Increase ${item.name}`}
                    className="press-cta h-8 w-8 rounded-lg border border-[#CBD4CC] bg-white text-[#10231B] hover:border-[#08241A] flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-5 border-t border-[#DFE6DF]">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-medium text-[#3C5248]">Backup runtime target</span>
            <span className="font-mono font-semibold text-[#C8501E] tabular-data">
              {backupHours} hours
            </span>
          </div>
          <input
            type="range"
            min={4}
            max={24}
            step={2}
            value={backupHours}
            onChange={(e) => setBackupHours(Number(e.target.value))}
            aria-label="Backup hours needed"
            className="w-full accent-[#C8501E] cursor-pointer"
          />
          <div className="flex justify-between font-mono text-[11px] text-[#4C6257] mt-1 tabular-data">
            <span>4h backup</span>
            <span>12h overnight</span>
            <span>24h full autonomy</span>
          </div>
        </div>
      </div>

      <div className="dark-band lg:col-span-5 rounded-2xl bg-[#08241A] text-white p-6 sm:p-8 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
        <h3 className="text-2xl font-bold text-white mb-6">Recommended system sizing</h3>

        <div className="space-y-3 mb-6">
          <div className="dark-surface-card rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Zap className="h-4 w-4 text-[#F4B183]" />
              <span className="text-sm text-white/85">Inverter rating</span>
            </div>
            <span className="font-mono text-2xl font-semibold text-white tabular-data">
              {calc.inverterKva} kVA
            </span>
          </div>

          <div className="dark-surface-card rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <BatteryCharging className="h-4 w-4 text-[#F4B183]" />
              <span className="text-sm text-white/85">LiFePO4 battery bank</span>
            </div>
            <span className="font-mono text-2xl font-semibold text-white tabular-data">
              {calc.lithiumKwh} kWh
            </span>
          </div>

          <div className="dark-surface-card rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Sun className="h-4 w-4 text-[#F4B183]" />
              <span className="text-sm text-white/85">Solar PV array</span>
            </div>
            <span className="font-mono text-2xl font-semibold text-white tabular-data">
              {calc.solarKwp} kWp
            </span>
          </div>
        </div>

        <p className="text-xs text-white/75 leading-relaxed mb-6 tabular-data">
          Calculated from ~<strong className="text-white">{calc.activeWatts.toLocaleString()} W</strong>{" "}
          average running load. Engineers confirm final cable gauge and battery count on site.
        </p>

        <a
          href={whatsappEstimateUrl}
          target="_blank"
          rel="noreferrer"
          className="press-cta trim-label w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C8501E] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#AE4316]"
        >
          <MessageCircle className="h-4 w-4" />
          Get pricing for this sizing
        </a>
      </div>
    </div>
  );
}
