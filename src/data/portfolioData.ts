export type ProjectCategory = "Solar" | "Inverters" | "Electrical" | "Commercial";

export interface ProjectItem {
  slug: string;
  title: string;
  location: string;
  propertyType: string;
  category: ProjectCategory;
  year: string;
  image: string;
  inverterSpec: string;
  batterySpec: string;
  solarSpec: string;
  runtimeSpec: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  equipment: string[];
  workmanshipNotes: string[];
}

export interface ServicePillar {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  idealFor: string;
  categoryLink: ProjectCategory;
  deliverables: string[];
  warranty: string;
}

export interface ApplianceItem {
  id: string;
  name: string;
  watts: number;
  category: "Essential" | "Cooling & Heavy" | "Office";
  defaultQty: number;
}

export const COMPANY = {
  brandName: "Aderoju Power Systems",
  shortName: "ADEROJU",
  tagline: "Solar, Inverter & Electrical Engineering",
  founderName: "Engr. Aderoju",
  founderRole: "Principal Electrical & Solar Engineer",
  phone: "+234 803 412 8890",
  whatsappNumber: "2348034128890",
  email: "projects@aderojupower.com",
  baseCity: "Lagos & Southwest Nigeria",
  coverage: ["Lekki & Ajah", "Victoria Island & Ikoyi", "Ikeja & Mainland", "Ibadan & Ogun"],
  hours: "Mon - Sat, 8:00 AM - 6:00 PM (Emergency fault response available)",
};

export const PROOF_STATS = [
  { value: "420+ kW", label: "Solar Capacity Commissioned" },
  { value: "160+", label: "Homes & Businesses Powered" },
  { value: "9 Years", label: "Field Engineering Experience" },
  { value: "COREN / NEMSA", label: "Compliant Installation Standards" },
];

export const SERVICES: ServicePillar[] = [
  {
    id: "solar-hybrid",
    title: "Solar & Hybrid Power Systems",
    shortDesc:
      "Rooftop monocrystalline arrays paired with hybrid inverters and LiFePO4 battery banks for 24/7 power.",
    fullDesc:
      "Complete turnkey solar engineering from roof-orientation survey and structural rail mounting to MPPT string sizing, DC surge protection, and hybrid inverter commissioning.",
    idealFor: "Duplexes, estates, clinics, and offices cutting generator fuel bills",
    categoryLink: "Solar",
    deliverables: [
      "Tier-1 monocrystalline solar array with anodized aluminum rails",
      "Hybrid inverter setup with smart grid and generator prioritization",
      "LiFePO4 lithium battery bank with BMS communication",
      "DC isolators, Class-II SPD surge arrestors, and UV-rated PV cabling",
    ],
    warranty: "5-year inverter & lithium warranty, 25-year panel output warranty",
  },
  {
    id: "inverter-backup",
    title: "Inverter & Backup Power",
    shortDesc:
      "Clean load separation, pure sine-wave inverters, and automatic changeover for uninterrupted home or office power.",
    fullDesc:
      "We size backup systems based on real measured load rather than guesswork, separating heavy appliances onto dedicated circuits so your backup stays stable and batteries reach full cycle life.",
    idealFor: "Apartments, home offices, pharmacies, and retail shops",
    categoryLink: "Inverters",
    deliverables: [
      "Measured appliance load audit before sizing",
      "Clean wall-mounted inverter and enclosed battery rack",
      "Dedicated inverter sub-distribution board and automatic changeover",
      "Battery equalization and low-voltage cut-off calibration",
    ],
    warranty: "2-year workmanship guarantee plus manufacturer hardware cover",
  },
  {
    id: "electrical-engineering",
    title: "Residential & Commercial Electrical",
    shortDesc:
      "Full first-fix and second-fix wiring, distribution board upgrades, earthing, and electrical fault tracing.",
    fullDesc:
      "From new builds to messy legacy panels, we deliver neat, labeled, regulation-compliant wiring with proper earth resistance testing and phase balancing across three-phase supplies.",
    idealFor: "New constructions, renovations, offices, and facilities with tripping breakers",
    categoryLink: "Electrical",
    deliverables: [
      "Complete conduit wiring with fire-retardant copper conductors",
      "Distribution board dressing, RCBO protection, and circuit labeling",
      "Copper earth rod installation and earth loop impedance testing",
      "Three-phase load balancing and surge protection",
    ],
    warranty: "Full as-built circuit schedule and 2-year workmanship warranty",
  },
  {
    id: "audits-maintenance",
    title: "Audits, Upgrades & Maintenance",
    shortDesc:
      "Clamp-meter load audits, battery health diagnostics, panel servicing, and expanding undersized systems.",
    fullDesc:
      "Already have a system that dies too quickly or trips under load? We diagnose wiring losses, weak cells, and misconfigured inverter charge profiles, then bring the system back to spec.",
    idealFor: "Homeowners and facility managers troubleshooting existing installations",
    categoryLink: "Commercial",
    deliverables: [
      "Full thermal and voltage-drop inspection across AC and DC runs",
      "LiFePO4 and tubular battery capacity testing",
      "Solar array cleaning, connector inspection, and yield verification",
      "Safe system expansion to add AC units or extra battery storage",
    ],
    warranty: "Written diagnostic report with clear upgrade options",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "lekki-duplex-10kva-hybrid",
    title: "5-Bedroom Duplex Hybrid Solar Build",
    location: "Lekki Phase 1, Lagos",
    propertyType: "Residential Duplex",
    category: "Solar",
    year: "2026",
    image: "./images/hero-inverter-wall.jpg",
    inverterSpec: "10 kVA Hybrid",
    batterySpec: "15.36 kWh LiFePO4",
    solarSpec: "12 x 550W (6.6 kWp)",
    runtimeSpec: "24/7 + 2 Inverter ACs",
    summary:
      "Dual-inverter wall build replacing an 18 kVA diesel generator for daily household operation.",
    challenge:
      "The household spent over N480,000 monthly on diesel and suffered frequent voltage spikes from the estate grid that damaged two refrigerators.",
    solution:
      "Installed a 10 kVA hybrid system with 15.36 kWh wall-mounted LiFePO4 storage, a 6.6 kWp south-facing rooftop array, and dedicated AC/DC surge protection with an automatic voltage guard.",
    outcome:
      "Generator runtime dropped by 82% in the first 60 days. Lights, freezer, Wi-Fi, water pump, and two 1.5 HP inverter ACs run quietly through the night.",
    equipment: [
      "10 kVA Hybrid Pure Sine Inverter (Dual MPPT)",
      "3 x 5.12 kWh 48V LiFePO4 Wall Lithium Batteries",
      "12 x 550W Monocrystalline Half-Cut Panels",
      "Schneider AC/DC Surge Protection & Rotary Isolators",
    ],
    workmanshipNotes: [
      "All AC and DC cabling routed in laser-leveled PVC trunking",
      "Every breaker and isolator engraved with permanent circuit labels",
      "Dedicated copper earthing pit tested below 2 ohms",
    ],
  },
  {
    slug: "ikeja-clinic-15kva-commercial",
    title: "Diagnostic Clinic Uninterrupted Solar Power",
    location: "Ikeja GRA, Lagos",
    propertyType: "Commercial Clinic",
    category: "Commercial",
    year: "2026",
    image: "./images/project-rooftop-solar.jpg",
    inverterSpec: "15 kVA 3-Phase",
    batterySpec: "20.48 kWh LiFePO4",
    solarSpec: "18 x 550W (9.9 kWp)",
    runtimeSpec: "Zero-Switchover Lab Power",
    summary:
      "Commercial rooftop array and three-phase hybrid backup powering sensitive laboratory analyzers and cold-chain storage.",
    challenge:
      "Grid changeovers caused a 4-second dropout that reset hematology analyzers and forced repeated patient sample runs.",
    solution:
      "Engineered a 15 kVA three-phase hybrid plant with 10ms UPS-grade transfer time, 9.9 kWp rooftop solar on corrosion-resistant rails, and isolated clean-power circuits for diagnostic equipment.",
    outcome:
      "Zero unplanned equipment resets over eight months of operation and a 68% reduction in daytime diesel consumption.",
    equipment: [
      "15 kVA Three-Phase Hybrid Inverter",
      "20.48 kWh Rack-Mounted LiFePO4 Bank",
      "18 x 550W Tier-1 Solar Modules",
      "ABB Three-Phase Automatic Changeover & Surge Arrestors",
    ],
    workmanshipNotes: [
      "Roof penetrations sealed with EPDM flashing and marine-grade silicone",
      "Separate medical-equipment sub-board with dedicated RCBO protection",
      "Remote cloud monitoring configured for clinic operations staff",
    ],
  },
  {
    slug: "victoria-island-db-rewire",
    title: "Complete Distribution Board & Three-Phase Upgrade",
    location: "Victoria Island, Lagos",
    propertyType: "Commercial Office Floor",
    category: "Electrical",
    year: "2025",
    image: "./images/project-db-wiring.jpg",
    inverterSpec: "100A 3-Phase Main",
    batterySpec: "Surge & Earthing",
    solarSpec: "24 Labeled Circuits",
    runtimeSpec: "Balanced Phase Load",
    summary:
      "Full panel rebuild, phase rebalancing, and copper earthing for a 4,200 sq ft corporate office suite.",
    challenge:
      "Unlabeled legacy panels, burnt neutral terminals, and severe phase imbalance caused daily breaker trips whenever office ACs started.",
    solution:
      "Stripped and rebuilt the main and sub-distribution boards using DIN-rail Schneider breakers, Type-2 surge protection, color-coded ferrules, and balanced single-phase loads evenly across R, Y, and B phases.",
    outcome:
      "Eliminated nuisance tripping, lowered neutral current by 74%, and delivered a laminated circuit directory inside every panel door.",
    equipment: [
      "Schneider 36-Way Three-Phase Distribution Board",
      "Type-2 40kA AC Surge Protection Device",
      "Digital Phase Voltage & Current Monitoring Relays",
      "25mm Armored Copper Sub-Main Feeders",
    ],
    workmanshipNotes: [
      "All conductors crimped with insulated bootlace ferrules",
      "Torque-checked busbar connections with thermal imaging sign-off",
      "Full printed and digital as-built circuit schedule handed to facility team",
    ],
  },
  {
    slug: "ibadan-residence-5kva-backup",
    title: "Clean 5 kVA Home Office & Inverter Backup",
    location: "Bodija, Ibadan",
    propertyType: "3-Bedroom Bungalow",
    category: "Inverters",
    year: "2025",
    image: "./images/hero-inverter-wall.jpg",
    inverterSpec: "5 kVA Hybrid",
    batterySpec: "5.12 kWh LiFePO4",
    solarSpec: "6 x 550W (3.3 kWp)",
    runtimeSpec: "16+ Hours Night Backup",
    summary:
      "Compact lithium backup and starter solar array built for a remote software engineer and family home.",
    challenge:
      "Previous tubular lead-acid batteries failed after 14 months due to deep discharge and poor charging calibration.",
    solution:
      "Upgraded the wall to a 5 kVA hybrid inverter paired with a 5.12 kWh LiFePO4 wall battery, separated the kitchen sockets from backup circuits, and added 6 rooftop panels to recharge daily.",
    outcome:
      "Full daytime solar autonomy for workstations, Starlink, fridge, fans, and lighting, with 100% battery charge before sunset.",
    equipment: [
      "5 kVA 48V Hybrid Inverter",
      "5.12 kWh 48V Wall-Mount LiFePO4 Battery",
      "6 x 550W Monocrystalline Solar Panels",
      "Dedicated 6-Way Backup Sub-Distribution Box",
    ],
    workmanshipNotes: [
      "Clean wall layout with hidden masonry chasing for feeder lines",
      "BMS closed-loop communication cable configured for battery longevity",
      "Clear user handover guide on load limits and breaker operation",
    ],
  },
];

export const APPLIANCES: ApplianceItem[] = [
  { id: "led-lights", name: "LED Lights (15W each)", watts: 15, category: "Essential", defaultQty: 10 },
  { id: "ceiling-fans", name: "Ceiling / Standing Fans", watts: 65, category: "Essential", defaultQty: 4 },
  { id: "tv-decoder", name: "Smart TV & Entertainment", watts: 140, category: "Essential", defaultQty: 2 },
  { id: "fridge", name: "Inverter Fridge / Freezer", watts: 220, category: "Essential", defaultQty: 1 },
  { id: "router-laptops", name: "Starlink / Router & Laptops", watts: 120, category: "Office", defaultQty: 2 },
  { id: "desktop-pc", name: "Office Workstations / Monitors", watts: 250, category: "Office", defaultQty: 0 },
  { id: "inverter-ac", name: "1.5 HP Inverter AC", watts: 1150, category: "Cooling & Heavy", defaultQty: 1 },
  { id: "water-pump", name: "1 HP Borehole / Pumping Machine", watts: 850, category: "Cooling & Heavy", defaultQty: 0 },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Site Load Audit",
    desc: "We measure your actual appliance draw, inspect your distribution board, and check roof orientation before recommending hardware.",
  },
  {
    step: "02",
    title: "System Design & Quote",
    desc: "You receive an itemized bill of quantities listing exact inverter, battery, cable gauge, and protection specs with no hidden extras.",
  },
  {
    step: "03",
    title: "Clean Installation",
    desc: "Neat trunking, proper cable sizing, surge protection, earthing, and labeled breakers installed with minimal disruption.",
  },
  {
    step: "04",
    title: "Testing & Support",
    desc: "We load-test every circuit, hand over your warranty docs, and stay reachable for maintenance or future expansion.",
  },
];

export const HARDWARE_PARTNERS = [
  "DEYE",
  "VICTRON ENERGY",
  "FELICITY SOLAR",
  "SCHNEIDER ELECTRIC",
  "ABB",
  "JINKO SOLAR",
  "CANADIAN SOLAR",
  "LUMINOUS",
];

export const TESTIMONIALS = [
  {
    quote:
      "Aderoju's wiring is the cleanest I have seen in any house in Lekki. Every breaker is labeled, the trunking is dead straight, and our 10 kVA hybrid system runs two ACs all night without touching the generator.",
    name: "Dr. Babatunde O.",
    detail: "10 kVA Hybrid Solar Build, Lekki Phase 1",
  },
  {
    quote:
      "Our clinic used to lose lab runs every time NEPA blinked. Since Aderoju commissioned the 15 kVA three-phase system, our analyzers have not restarted once.",
    name: "Mrs. Funke A.",
    detail: "15 kVA Commercial Clinic Build, Ikeja GRA",
  },
  {
    quote:
      "He did not just sell me a bigger inverter. He audited our board, fixed two dangerous neutral faults another electrician left behind, and sized a 5 kVA lithium setup that actually lasts.",
    name: "Toluwanimi K.",
    detail: "5 kVA Lithium Upgrade & Rewire, Bodija",
  },
];

export const SERVICE_FAQS = [
  {
    q: "Can my solar and inverter system run air conditioners and a borehole pump?",
    a: "Yes, provided the inverter surge rating, battery discharge rate, and solar array are sized for those loads. During the site audit, we measure your AC and pump startup draw and recommend the right hybrid inverter and LiFePO4 capacity.",
  },
  {
    q: "Why do you recommend LiFePO4 lithium batteries over tubular lead-acid?",
    a: "LiFePO4 batteries deliver 4,000 to 6,000 cycles, charge faster from solar, handle deeper discharge safely, and require zero distilled-water topping. Over five years, they cost less than replacing lead-acid banks every 18 to 24 months.",
  },
  {
    q: "Do you supply genuine equipment with warranty?",
    a: "Yes. Every installation uses verified distributor hardware with serial-tracked manufacturer warranties, paired with our 2-year installation workmanship guarantee.",
  },
  {
    q: "Can you fix or expand an inverter system installed by someone else?",
    a: "Yes. We start with a diagnostic audit to check cable sizing, earthing, battery health, and protection gear before safely adding panels, lithium storage, or cleaning up the board.",
  },
];
