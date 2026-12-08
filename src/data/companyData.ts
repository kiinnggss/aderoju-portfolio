import {
  ATS_CHANGEOVER_IMG,
  HERO_SOLAR_IMG,
  HYBRID_SOLAR_IMG,
  INVERTER_BANK_IMG,
  SMART_LIGHTING_IMG,
  SWITCHBOARD_IMG,
} from "./bundledAssets";

export type ProjectCategory = "Solar" | "Inverters" | "Electrical" | "Commercial";

export interface CompanyService {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  tag: string;
  image: string;
  summary: string;
  deliverables: string[];
}

export interface SystemPackage {
  id: string;
  tier: string;
  rating: string;
  idealFor: string;
  featured?: boolean;
  specs: string[];
  powers: string[];
}

export interface CompanyProject {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  image: string;
  inverterSpec: string;
  storageSpec: string;
  scopeSpec: string;
  outcome: string;
  summary: string;
  challenge: string;
  solution: string;
  handoverChecks: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface EstimatorAppliance {
  id: string;
  name: string;
  watts: number;
  defaultQty: number;
}

export const COMPANY = {
  name: "Aderoju Energy Systems LTD",
  shortName: "Aderoju Energy",
  rcNumber: "RC 8818231",
  foundedYear: "2018",
  founderName: "Engr. Aderoju Oluwatosin Olawuyi",
  founderTitle: "Founder & Chief Executive Officer",
  officeAddress: "New Garage, Ibadan, Oyo State, Nigeria",
  coverage: "Ibadan · Lagos · Ogbomoso · Abeokuta",
  phoneDisplay: "+234 813 546 3210",
  phoneHref: "tel:+2348135463210",
  whatsappUrl: "https://wa.link/qlwain",
  whatsappNumber: "2348135463210",
  email: "aomecontractors@gmail.com",
  tiktokUrl: "https://www.tiktok.com/@aderojuenergy",
  tiktokHandle: "@aderojuenergy",
  originStory:
    "Aderoju Energy Systems LTD began in 2018 as Aderoju Electrical/Mechanical Contractor, earning a reputation across Oyo State for disciplined conduit wiring and dependable electrical installations. Today we deliver turnkey hybrid, off-grid, and on-grid solar power plants, lithium and tubular backup systems, switchboard upgrades, smart lighting, and 5–500 kVA ATS changeover panels for homes and businesses across Southwest Nigeria.",
};

export const COMPANY_METRICS = [
  { value: "Since 2018", label: "Active Electrical & Solar Practice" },
  { value: "8+ Years", label: "Field-Commissioned Installations" },
  { value: "Ibadan · Lagos", label: "Oyo, Ogun & Southwest Coverage" },
  { value: "24/7", label: "Emergency Fault Response" },
];

export const SERVICES: CompanyService[] = [
  {
    id: "solar-power",
    code: "01",
    title: "Solar Power Systems (Hybrid, Off-Grid & On-Grid)",
    shortTitle: "Solar Power Systems",
    tag: "Hybrid · Off-Grid · On-Grid",
    image: HYBRID_SOLAR_IMG,
    summary:
      "Custom rooftop and ground-mount solar installations sized to cut daily generator spend while keeping homes and offices running quietly.",
    deliverables: [
      "Measured site load audit, string sizing, and structural roof mounting",
      "Hybrid, off-grid, and on-grid configurations plus solar water pumps",
      "Class-II AC/DC surge protection, earthing, and handover testing",
    ],
  },
  {
    id: "inverter-battery",
    code: "02",
    title: "Inverter & Battery Installations (Lithium & Tubular)",
    shortTitle: "Inverters & Batteries",
    tag: "LiFePO4 · Tubular Backup",
    image: INVERTER_BANK_IMG,
    summary:
      "Uninterrupted pure sine-wave backup systems paired with long-cycle LiFePO4 lithium or tubular battery banks and dedicated sub-circuits.",
    deliverables: [
      "Essential load separation to prevent early battery degradation",
      "Calibrated charge profiles for fast recovery on grid return",
      "Full warranty documentation and scheduled preventative maintenance",
    ],
  },
  {
    id: "wiring",
    code: "03",
    title: "Residential & Commercial Wiring (Conduit & Surface)",
    shortTitle: "Building Wiring",
    tag: "New Builds · Renovations",
    image: SWITCHBOARD_IMG,
    summary:
      "Neat, code-compliant first-fix conduit and surface electrical installations for homes, offices, plazas, and estates.",
    deliverables: [
      "Copper cabling sized for real thermal load and future expansion",
      "Clean trunking, balanced circuits, and engraved breaker schedules",
      "Full continuity, insulation, and earth loop verification",
    ],
  },
  {
    id: "switchboards",
    code: "04",
    title: "Switchboard Upgrades & Distribution Systems",
    shortTitle: "Switchboard Upgrades",
    tag: "DB Retrofits · Phase Balancing",
    image: SWITCHBOARD_IMG,
    summary:
      "Modern multi-way distribution board retrofits with surge protective devices, RCBO protection, and three-phase load balancing.",
    deliverables: [
      "Replaces unsafe legacy boards that cause nuisance breaker trips",
      "Three-phase load redistribution for voltage stability",
      "Full commissioning sign-off and labeled circuit directory",
    ],
  },
  {
    id: "smart-lighting",
    code: "05",
    title: "Smart Home Lighting & Remote-Control Systems",
    shortTitle: "Smart Lighting",
    tag: "Automation · Sensors",
    image: SMART_LIGHTING_IMG,
    summary:
      "Automated indoor and perimeter lighting with remote switches, motion sensors, dusk-to-dawn timers, and energy monitoring.",
    deliverables: [
      "App and remote lighting control integrated with backup circuits",
      "Automated security floodlights and solar street lighting",
      "Clean concealed wiring with zero wall clutter",
    ],
  },
  {
    id: "repairs-diagnostics",
    code: "06",
    title: "24/7 Electrical Repairs, Maintenance & Fault Diagnosis",
    shortTitle: "24/7 Repairs & Faults",
    tag: "Emergency Response",
    image: HERO_SOLAR_IMG,
    summary:
      "Rapid fault-finding for tripping breakers, inverter errors, earth leakage, phase failures, and urgent power restoration.",
    deliverables: [
      "24-hour emergency call-out across Ibadan and surrounding hubs",
      "Thermal and voltage diagnostics to fix root causes, not symptoms",
      "Preventative maintenance plans for commercial facilities",
    ],
  },
  {
    id: "generator-ats",
    code: "07",
    title: "Generator Installation & Automatic Changeover (ATS)",
    shortTitle: "Generator & ATS",
    tag: "5 kVA – 500 kVA ATS",
    image: ATS_CHANGEOVER_IMG,
    summary:
      "Turnkey standby generator hookups and custom automatic transfer switch panels with phase-failure protection for zero manual switching.",
    deliverables: [
      "Motorized breakers and contactors rated from 5 kVA to 500 kVA",
      "Adjustable start and cool-down timers integrated with hybrid solar",
      "Full-load transfer testing and Certificate of Compliance",
    ],
  },
];

export const SYSTEM_PACKAGES: SystemPackage[] = [
  {
    id: "home-essential",
    tier: "Residential Essential",
    rating: "2.5 – 3.5 kVA",
    idealFor: "Apartments, 2–3 bedroom flats, and remote-work setups",
    specs: ["Pure Sine Hybrid Inverter", "2.5–5 kWh Lithium or Tubular Bank", "1.6–2.4 kWp Solar Array"],
    powers: ["LED lighting & ceiling fans", "Smart TVs, routers & laptops", "Inverter fridge / freezer"],
  },
  {
    id: "family-hybrid",
    tier: "Whole-Home Hybrid",
    rating: "5 – 10 kVA",
    idealFor: "Duplexes, family homes, and small offices running AC",
    featured: true,
    specs: ["48V Hybrid MPPT Inverter", "5–15 kWh LiFePO4 Lithium Storage", "3.6–6.6 kWp Rooftop PV Array"],
    powers: ["1–2 Inverter AC units", "Fridges, freezers & borehole pump", "All lighting, entertainment & Wi-Fi"],
  },
  {
    id: "commercial-plant",
    tier: "Commercial & Estate",
    rating: "15 – 50+ kVA",
    idealFor: "Clinics, offices, plazas, hotels, and mini-grids",
    specs: ["3-Phase Hybrid / Parallel Inverters", "High-Capacity LiFePO4 Rack Banks", "5–500 kVA ATS & SPD Switchgear"],
    powers: ["Full office workstations & servers", "Multi-zone HVAC & cold storage", "Seamless grid + solar + generator"],
  },
];

export const PROJECTS: CompanyProject[] = [
  {
    slug: "residential-hybrid-solar",
    title: "Residential Hybrid Solar & Rooftop PV Deployment",
    category: "Solar",
    location: "Ibadan & Lagos, Nigeria",
    year: "2026",
    image: HYBRID_SOLAR_IMG,
    inverterSpec: "Hybrid MPPT",
    storageSpec: "LiFePO4 Bank",
    scopeSpec: "Rooftop PV Array",
    outcome: "24/7 Quiet Power",
    summary:
      "Complete rooftop solar array, hybrid inverter, and lithium battery bank engineered to eliminate daily generator dependence.",
    challenge:
      "Unpredictable grid supply and rising fuel costs required dependable daytime solar generation paired with safe AC/DC surge isolation.",
    solution:
      "Audited roof orientation and daily appliance draw, matched monocrystalline strings to hybrid MPPT inputs, and commissioned clean conduit runs with rotary DC isolators.",
    handoverChecks: [
      "Open-circuit string voltage and roof rail torque verified",
      "AC/DC surge protection and earth continuity tested under load",
      "Client handover walkthrough and warranty documentation issued",
    ],
  },
  {
    slug: "home-office-inverter-bank",
    title: "Home & Office Pure Sine Inverter & Battery Commissioning",
    category: "Inverters",
    location: "New Garage, Ibadan & Oyo State",
    year: "2026",
    image: INVERTER_BANK_IMG,
    inverterSpec: "Pure Sine Inverter",
    storageSpec: "Lithium / Tubular",
    scopeSpec: "Dedicated Sub-DB",
    outcome: "Fast Grid Recovery",
    summary:
      "Measured-load inverter and battery installation with isolated backup sub-circuits so heavy appliances never trip or drain the bank.",
    challenge:
      "Tying cookers, water heaters, and pumping machines directly onto backup circuits leads to frequent inverter overload and premature battery failure.",
    solution:
      "Separated essential home and office loads onto a clean sub-distribution circuit, sized DC cabling to minimize voltage drop, and calibrated charging cut-offs.",
    handoverChecks: [
      "Low-voltage cut-off and absorption charging thresholds verified",
      "Clean wall-mounted cable dressing and DC isolator labeled",
      "Aftercare schedule and warranty coverage registered",
    ],
  },
  {
    slug: "commercial-switchboard-retrofit",
    title: "Switchboard Retrofit, Surge Protection & Phase Balancing",
    category: "Electrical",
    location: "Ibadan, Lagos & Abeokuta",
    year: "2025",
    image: SWITCHBOARD_IMG,
    inverterSpec: "Multi-Way DB",
    storageSpec: "Class-II SPD",
    scopeSpec: "3-Phase Balance",
    outcome: "Zero Nuisance Trips",
    summary:
      "Full distribution board modernization with surge arrestors, properly rated MCB/RCBO breakers, and balanced three-phase circuits.",
    challenge:
      "Aging switchboards with overloaded single phases and no surge protection caused recurring outages and appliance damage during utility spikes.",
    solution:
      "Replaced the legacy panel with a modern distribution board, installed Class-II surge protection, rebalanced outgoing phases, and labeled every circuit.",
    handoverChecks: [
      "Insulation resistance, earth loop, and breaker selectivity tested",
      "Balanced amperage confirmed across R, Y, and B phases",
      "Permanent engraved circuit directory mounted inside the board",
    ],
  },
  {
    slug: "commercial-generator-ats",
    title: "Standby Generator & Automatic Transfer Switch (ATS) Build",
    category: "Commercial",
    location: "Ibadan, Lagos & Ogbomoso",
    year: "2025",
    image: ATS_CHANGEOVER_IMG,
    inverterSpec: "5–500 kVA ATS",
    storageSpec: "Phase Relay",
    scopeSpec: "Hybrid Integration",
    outcome: "Zero-Delay Transfer",
    summary:
      "Custom automatic changeover panel with phase-failure protection and hybrid solar integration so power switches seamlessly without staff intervention.",
    challenge:
      "Commercial operations suffered downtime and equipment resets whenever staff had to manually switch between utility mains and standby generators.",
    solution:
      "Built and wired an automated ATS panel with adjustable start/cool-down timers, phase-failure monitoring, and interlocked mains/generator contactors.",
    handoverChecks: [
      "Simulated grid outage and automatic return transfer tested at full load",
      "Mechanical and electrical interlocks verified for safety",
      "Certificate of Compliance delivered at handover",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation & Load Audit",
    summary:
      "We review your appliances, building wiring, roof layout, and backup hours so every recommendation is based on measured watts, not guesswork.",
  },
  {
    number: "02",
    title: "Transparent Quote & Schedule",
    summary:
      "You receive a clear itemized breakdown covering inverter, batteries, panels, protection gear, and labor with zero hidden charges.",
  },
  {
    number: "03",
    title: "Code-Compliant Installation",
    summary:
      "Our licensed electricians and solar technicians execute neat conduit runs, proper earthing, surge protection, and clean wall mounting.",
  },
  {
    number: "04",
    title: "Load Testing & Aftercare",
    summary:
      "We test every circuit under real load, walk you through daily operation, hand over warranty paperwork, and stay available 24/7 for support.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Should I choose lithium (LiFePO4) or tubular batteries for my inverter?",
    answer:
      "LiFePO4 lithium batteries charge faster, deliver deeper usable capacity (80–90% DoD), last 5–10+ years, and require zero distilled water maintenance. Tubular batteries have a lower upfront cost and work well when paired with solid charging discipline. We size both options honestly based on your budget and daily load.",
  },
  {
    question: "Which cities and states does Aderoju Energy Systems LTD serve?",
    answer:
      "Our head office is at New Garage, Ibadan, Oyo State, and our engineering teams actively deploy residential and commercial projects across Ibadan, Lagos, Ogbomoso, Abeokuta, and wider Southwest Nigeria.",
  },
  {
    question: "Can a hybrid solar system run my air conditioners, freezer, and borehole pump?",
    answer:
      "Yes, when properly sized. We measure peak surge draw and separate heavy loads if needed so your inverter and battery bank run inverter ACs, freezers, and pumps safely without tripping.",
  },
  {
    question: "Do you handle repairs or upgrades on existing installations done by someone else?",
    answer:
      "Yes. We provide 24/7 electrical fault diagnosis, switchboard retrofits, battery bank replacements, and solar array expansions for both new and existing installations.",
  },
  {
    question: "How quickly can I get a site audit or quote?",
    answer:
      "Use the interactive load estimator on this page or message us directly on WhatsApp. We respond promptly with an initial estimate and schedule a physical site audit.",
  },
];

export const ESTIMATOR_APPLIANCES: EstimatorAppliance[] = [
  { id: "lights", name: "LED Lights (15W)", watts: 15, defaultQty: 10 },
  { id: "fans", name: "Ceiling / Standing Fans", watts: 65, defaultQty: 4 },
  { id: "tv", name: "Smart TV & Decoder", watts: 140, defaultQty: 2 },
  { id: "fridge", name: "Inverter Fridge / Freezer", watts: 220, defaultQty: 1 },
  { id: "internet", name: "Starlink / Router & Laptops", watts: 120, defaultQty: 2 },
  { id: "ac", name: "1.5 HP Inverter AC", watts: 1150, defaultQty: 1 },
  { id: "pump", name: "1 HP Borehole Pump", watts: 850, defaultQty: 0 },
];
