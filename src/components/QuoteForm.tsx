import { useEffect, useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { COMPANY } from "../data/portfolioData";

interface QuoteFormProps {
  prefillNotes: string;
  onClearPrefill?: () => void;
}

export function QuoteForm({ prefillNotes, onClearPrefill }: QuoteFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("Residential Home / Duplex");
  const [service, setService] = useState("Solar & Hybrid System");
  const [notes, setNotes] = useState(prefillNotes);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillNotes) {
      setNotes(prefillNotes);
      setSubmitted(false);
    }
  }, [prefillNotes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Engr. Aderoju, I would like a quote for ${service} (${propertyType}) in ${location || "my area"}. ${notes}`
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      {submitted ? (
        <div className="py-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-950 mb-2">
            Site audit request received
          </h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
            Thank you, {name || "friend"}. In the live deployment, this request goes directly
            to {COMPANY.founderName} via email and WhatsApp for a same-day callback.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={`https://wa.me/${COMPANY.whatsappNumber}?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 transition"
            >
              <MessageCircle className="h-4 w-4" />
              Continue on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClearPrefill?.();
              }}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              Submit another request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Full Name
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Chinedu Okafor"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Phone / WhatsApp
              </label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0803 000 0000"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Location / Area
              </label>
              <input
                required
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Lekki, Ikeja, Ibadan"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Property Type
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
              >
                <option>Residential Home / Duplex</option>
                <option>Apartment / Flat</option>
                <option>Office / Commercial Building</option>
                <option>Clinic / Pharmacy / Lab</option>
                <option>New Construction Site</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Service Needed
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
            >
              <option>Solar &amp; Hybrid System</option>
              <option>Inverter &amp; Backup Power</option>
              <option>Full Electrical Wiring / DB Upgrade</option>
              <option>Load Audit / Maintenance / Repair</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Project Notes or Load Estimate
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell us what you want to power or any electrical issues you are facing..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none font-sans"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Request Site Audit &amp; Quote
            </button>
            <a
              href={`https://wa.me/${COMPANY.whatsappNumber}?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-600/30 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
