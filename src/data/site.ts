// ============================================================================
// RAZORBLINK TECHNOLOGY — SINGLE EDITABLE SITE CONFIGURATION
// ============================================================================
// Update any contact detail, image path, placeholder statistic, product spec,
// project entry, subsidy figure, FAQ, or testimonial directly in this file.
// All placeholders are clearly wrapped in brackets or marked for client review.
// ============================================================================

export type ServiceSlug =
  | "residential"
  | "commercial"
  | "on-grid"
  | "off-grid"
  | "hybrid"
  | "maintenance";

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  icon: "Home" | "Factory" | "Zap" | "BatteryCharging" | "Layers" | "Wrench";
  image: string;
  heroBadge: string;
  whoIsItFor: string[];
  benefits: { title: string; detail: string }[];
  processSteps: { step: string; title: string; detail: string }[];
  typicalSizes: { label: string; capacity: string; idealFor: string; estimatedBill: string }[];
  faqs: { q: string; a: string }[];
}

export interface ProductItem {
  id: string;
  category: "panels" | "inverters" | "batteries";
  name: string;
  brand: string;
  shortDesc: string;
  image: string;
  badge?: string;
  specs: { label: string; value: string }[];
  whatsappMessage: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Off-Grid";
  capacity: string;
  location: string;
  year: string;
  systemType: string;
  image: string;
  summary: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  area: string;
  system: string;
  quote: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  category: "General" | "Subsidy" | "Technical" | "Maintenance";
  q: string;
  a: string;
}

export const IMAGES = {
  // Swap any path below with client Instagram or photography URLs later.
  hero: "/images/hero-solar.jpg",
  residential: "/images/residential-solar.jpg",
  commercial: "/images/commercial-solar.jpg",
  inverter: "/images/products-inverter.jpg",
  panels: "/images/products-panels.jpg",
  battery: "/images/offgrid-battery.jpg",
  team: "/images/installation-team.jpg",
  maintenance: "/images/maintenance-solar.jpg",
} as const;

// Centralized hero background image mapping for every page (all live in public/images/)
export const PAGE_IMAGES = {
  home: IMAGES.hero,
  about: IMAGES.team,
  services: IMAGES.commercial,
  residential: IMAGES.residential,
  commercial: IMAGES.commercial,
  "on-grid": IMAGES.panels,
  "off-grid": IMAGES.battery,
  hybrid: IMAGES.inverter,
  maintenance: IMAGES.maintenance,
  products: IMAGES.panels,
  projects: IMAGES.residential,
  subsidy: IMAGES.hero,
  book: IMAGES.team,
  contact: IMAGES.commercial,
  faq: IMAGES.maintenance,
  privacy: IMAGES.battery,
  terms: IMAGES.battery,
  notFound: IMAGES.hero,
} as const;

// Distinct background photos for the bottom CTABand on every public page
export const CTA_IMAGES = {
  home: IMAGES.commercial,
  about: IMAGES.residential,
  services: IMAGES.panels,
  residential: IMAGES.hero,
  commercial: IMAGES.team,
  "on-grid": IMAGES.residential,
  "off-grid": IMAGES.inverter,
  hybrid: IMAGES.hero,
  maintenance: IMAGES.panels,
  products: IMAGES.commercial,
  projects: IMAGES.maintenance,
  subsidy: IMAGES.residential,
  book: IMAGES.panels,
  contact: IMAGES.hero,
  faq: IMAGES.residential,
  privacy: IMAGES.commercial,
  terms: IMAGES.panels,
} as const;

export const HERO_CONTENT = {
  badge: "Based in Gomti Nagar, Lucknow",
  headlineLine1: "Lucknow's Trusted",
  headlineLine2: "Solar Experts",
  rotatingWords: ["home", "shop", "factory", "school", "farm"],
  subtextPrefix: "Rooftop solar designed, installed and maintained for your",
  subtextSuffix: "— with PM Surya Ghar subsidy guidance from start to finish.",
  primaryCta: "Book a Site Visit",
  secondaryCta: "Chat on WhatsApp",
  checklist: [
    "On-grid, off-grid & hybrid",
    "Subsidy paperwork help",
    "After-sales maintenance",
  ],
  subsidyFloatTitle: "PM Surya Ghar subsidy",
  subsidyFloatAction: "Check your eligibility",
  cleanEnergyPill: "Clean energy, lower bills",
  whatsappMessage:
    "Hi Razorblink Technology, I would like to book a free rooftop solar consultation in Lucknow.",
} as const;

export const CTA_BAND_CONTENT = {
  heading: "Ready to switch to solar?",
  subtext:
    "Book a free rooftop assessment in Lucknow or message our Gomti Nagar team for clear sizing, pricing, and subsidy guidance.",
  primaryLabel: "Book a Site Visit",
  secondaryLabel: "Chat on WhatsApp",
  whatsappMessage:
    "Hi Razorblink Technology, I'm ready to switch to solar and would like a free site visit in Lucknow.",
} as const;

export const SITE = {
  name: "Razorblink Technology",
  shortName: "Razorblink",
  tagline: "Engineering sustainable energy independence for the modern era.",
  heroHeadline: "Reliable Solar Power for Lucknow Homes & Businesses",
  description:
    "Razorblink Technology provides rooftop solar panel installation in Lucknow, residential & commercial solar EPC, on-grid, off-grid, hybrid systems, SolaX inverters, and PM Surya Ghar subsidy assistance.",
  city: "Lucknow, Uttar Pradesh, India",
  address: "3/144, Vidhayak Puram, Patrakar Puram, Gomti Nagar, Lucknow",
  addressShort: "Gomti Nagar, Lucknow, UP",
  phones: [
    { display: "+91 80050 37334", href: "tel:+918005037334" },
    { display: "+91 94546 00973", href: "tel:+919454600973" },
  ],
  primaryPhone: { display: "+91 80050 37334", href: "tel:+918005037334" },
  whatsappNumber: "919454600973",
  whatsappDisplay: "+91 94546 00973",
  email: "razorblinktechnology@gmail.com",
  workingHours: "Mon–Sat: 10:00 AM – 7:00 PM (placeholder — confirm hours)",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=3/144+Vidhayak+Puram+Patrakar+Puram+Gomti+Nagar+Lucknow&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=3/144+Vidhayak+Puram+Patrakar+Puram+Gomti+Nagar+Lucknow",
  social: {
    instagram: "https://www.instagram.com/razorblinktechnology/",
    facebook: "#", // placeholder — add real Facebook URL
    youtube: "#", // placeholder — add real YouTube URL
    linkedin: "#", // placeholder — add real LinkedIn URL
  },
  trustChips: [
    "Free Site Visit",
    "Subsidy Assistance",
    "Installation Warranty",
    "After-Sales Support",
  ],
  whatsappQuickReplies: [
    {
      label: "Get a quote",
      message:
        "Hi Razorblink Technology, I would like a quote for a rooftop solar installation in Lucknow.",
    },
    {
      label: "Book site visit",
      message:
        "Hi Razorblink Technology, I would like to book a free solar site visit at my property in Lucknow.",
    },
    {
      label: "Subsidy info",
      message:
        "Hi Razorblink Technology, please share details on PM Surya Ghar Muft Bijli Yojana subsidy assistance.",
    },
    {
      label: "Off-grid system",
      message:
        "Hi Razorblink Technology, I am interested in an off-grid solar system with battery backup.",
    },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Projects", href: "/projects" },
    { label: "Subsidy", href: "/subsidy" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

// ============================================================================
// DEMO STATS (replace numeric values with verified client figures before launch)
// ============================================================================
export const STATS = [
  {
    id: "installations",
    prefix: "",
    value: "120",
    suffix: "+",
    label: "Installations Completed",
    note: "Demo figure — verify with client",
  },
  {
    id: "capacity",
    prefix: "",
    value: "450",
    suffix: "+ kW",
    label: "Solar Capacity Installed",
    note: "Demo figure — verify with client",
  },
  {
    id: "customers",
    prefix: "",
    value: "100",
    suffix: "+",
    label: "Happy Lucknow Customers",
    note: "Demo figure — verify with client",
  },
  {
    id: "experience",
    prefix: "",
    value: "5",
    suffix: "+ Yrs",
    label: "Industry Experience",
    note: "Demo figure — verify with client",
  },
] as const;

// ============================================================================
// SOLAR CALCULATOR CONFIG (Clearly labelled illustrative estimates)
// ============================================================================
export const CALCULATOR_CONFIG = {
  minBill: 1000,
  maxBill: 50000,
  step: 500,
  defaultBill: 6000,
  // Illustrative Lucknow residential/light-commercial assumptions — verify for quotes
  tariffPerUnitINR: 7.5, // approx ₹/kWh blended grid tariff placeholder
  unitsPerKwPerMonth: 120, // approx average solar generation per kW per month in UP
  savingsFactor: 0.85, // typical bill offset with properly sized on-grid solar
  roofAreaSqFtPerKw: 90, // approx shade-free rooftop area needed per kW
  co2KgPerKwh: 0.82, // approx grid emission factor kg CO2 / kWh
  systemLifetimeYears: 25,
  disclaimer:
    "Illustrative estimate only (assumes approx. ₹7.5/unit tariff and ~120 units/kW/month generation). Final system size, subsidy eligibility, and savings are confirmed after a free site visit.",
} as const;

export function calculateSolarEstimate(monthlyBill: number) {
  const monthlyUnits = monthlyBill / CALCULATOR_CONFIG.tariffPerUnitINR;
  const rawKw = monthlyUnits / CALCULATOR_CONFIG.unitsPerKwPerMonth;
  // Round to nearest 0.5 kW with a minimum of 1 kW
  const recommendedKw = Math.max(1, Math.round(rawKw * 2) / 2);
  const monthlyGenerationUnits =
    recommendedKw * CALCULATOR_CONFIG.unitsPerKwPerMonth;
  const estimatedMonthlySavings = Math.round(
    monthlyBill * CALCULATOR_CONFIG.savingsFactor
  );
  const estimatedAnnualSavings = estimatedMonthlySavings * 12;
  const estimated5YearSavings = estimatedAnnualSavings * 5;
  const estimated25YearSavings =
    estimatedAnnualSavings * CALCULATOR_CONFIG.systemLifetimeYears;
  const annualCo2OffsetKg =
    monthlyGenerationUnits * 12 * CALCULATOR_CONFIG.co2KgPerKwh;
  const annualCo2OffsetTons = Number((annualCo2OffsetKg / 1000).toFixed(1));
  const equivalentTreesPerYear = Math.max(1, Math.round(annualCo2OffsetKg / 21));
  const estimatedRoofAreaSqFt = Math.round(
    recommendedKw * CALCULATOR_CONFIG.roofAreaSqFtPerKw
  );

  return {
    recommendedKw,
    monthlyGenerationUnits: Math.round(monthlyGenerationUnits),
    estimatedMonthlySavings,
    estimatedAnnualSavings,
    estimated5YearSavings,
    estimated25YearSavings,
    annualCo2OffsetTons,
    equivalentTreesPerYear,
    estimatedRoofAreaSqFt,
  };
}

// ============================================================================
// SERVICES (6 core offerings)
// ============================================================================
export const SERVICES: ServiceItem[] = [
  {
    slug: "residential",
    title: "Residential Solar Installation",
    shortTitle: "Residential Solar",
    tagline: "Clean, quiet rooftop power engineered for modern Lucknow homes.",
    description:
      "Custom rooftop solar design, neat structural mounting, inverter wiring, net metering, and long-term support for bungalows, villas, and independent houses.",
    icon: "Home",
    image: IMAGES.residential,
    heroBadge: "For Homes & Villas",
    whoIsItFor: [
      "Independent house and bungalow owners in Gomti Nagar, Indira Nagar, Aliganj & across Lucknow",
      "Families looking to cut high summer AC electricity bills significantly",
      "Homeowners seeking PM Surya Ghar Muft Bijli Yojana subsidy support",
      "Properties wanting elevated structures that keep terraces usable",
    ],
    benefits: [
      {
        title: "Custom Rooftop Layout",
        detail:
          "We inspect shade patterns, roof orientation, and load profiles during your free site visit.",
      },
      {
        title: "Subsidy Paperwork Help",
        detail:
          "Guidance through PM Surya Ghar registration, documentation, and net-metering coordination.",
      },
      {
        title: "Clean, Weather-Safe Wiring",
        detail:
          "High-grade mounting structures, neat conduit routing, and proper earthing and lightning protection.",
      },
      {
        title: "After-Sales Support",
        detail:
          "Responsive local Lucknow team for inspection, performance checks, and inverter guidance.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Free Site Visit",
        detail: "Roof measurement, shade check, and review of recent electricity bills.",
      },
      {
        step: "02",
        title: "System Proposal",
        detail: "Tailored kW sizing, panel/inverter options, and transparent quote.",
      },
      {
        step: "03",
        title: "Installation & Net Metering",
        detail: "Professional mounting, wiring, safety testing, and DISCOM coordination.",
      },
      {
        step: "04",
        title: "Handover & Support",
        detail: "Monitoring app walkthrough, warranty docs, and ongoing assistance.",
      },
    ],
    typicalSizes: [
      { label: "Compact Home", capacity: "[X] kW (e.g. 2–3 kW)", idealFor: "2–3 BHK, light AC usage", estimatedBill: "₹1,500 – ₹3,500/mo" },
      { label: "Family Home", capacity: "[X] kW (e.g. 3–5 kW)", idealFor: "3–4 BHK, 2–3 ACs", estimatedBill: "₹3,500 – ₹6,500/mo" },
      { label: "Large Villa", capacity: "[X] kW (e.g. 5–10 kW)", idealFor: "Multi-floor / EV charging", estimatedBill: "₹6,500 – ₹15,000/mo" },
    ],
    faqs: [
      {
        q: "Do you handle the free site visit in Lucknow?",
        a: "Yes. Book a preferred date and time slot via our website or WhatsApp and our team will visit your property in Lucknow.",
      },
      {
        q: "Can I still use my terrace after installing rooftop solar?",
        a: "Yes, elevated mounting structures can be planned during site assessment so usable terrace space is preserved.",
      },
      {
        q: "Is government subsidy available for residential rooftop solar?",
        a: "Eligible residential on-grid installations may qualify under PM Surya Ghar Muft Bijli Yojana. Current subsidy amounts should be verified on the official portal during booking.",
      },
    ],
  },
  {
    slug: "commercial",
    title: "Commercial & Industrial Solar",
    shortTitle: "Commercial & Industrial",
    tagline: "High-capacity rooftop arrays designed to cut daytime operating costs.",
    description:
      "Turnkey EPC solar systems for factories, offices, warehouses, schools, and showrooms — built for reliability, safety, and long-term energy savings.",
    icon: "Factory",
    image: IMAGES.commercial,
    heroBadge: "For Business & Industry",
    whoIsItFor: [
      "Manufacturing units, factories, and industrial sheds in and around Lucknow",
      "Offices, clinics, hospitals, schools, and retail showrooms",
      "Warehouses and cold storage facilities with large flat or tin roofs",
      "Businesses aiming to lower daytime grid tariff exposure",
    ],
    benefits: [
      {
        title: "Engineered EPC Execution",
        detail:
          "Load analysis, structural evaluation, string design, and safe high-capacity installation.",
      },
      {
        title: "Reliable Components",
        detail:
          "Quality solar panels and inverters selected for sustained commercial daytime generation.",
      },
      {
        title: "Minimal Operational Disruption",
        detail:
          "Planned installation scheduling to keep your daily business operations running smoothly.",
      },
      {
        title: "Dedicated Maintenance Options",
        detail:
          "Optional AMC packages to keep output steady across dusty summers and monsoons.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Energy & Roof Audit",
        detail: "Review sanctioned load, utility bills, roof area, and transformer capacity.",
      },
      {
        step: "02",
        title: "Engineering Proposal",
        detail: "Layout drawing, component schedule, and estimated payback timeline.",
      },
      {
        step: "03",
        title: "Execution & Safety",
        detail: "Structure erection, cabling, ACDB/DCDB protection, and commissioning.",
      },
      {
        step: "04",
        title: "Monitoring & AMC",
        detail: "Performance tracking and scheduled preventive maintenance support.",
      },
    ],
    typicalSizes: [
      { label: "Small Office / Shop", capacity: "[XX] kW (e.g. 5–15 kW)", idealFor: "Shops, clinics, small offices", estimatedBill: "₹8,000 – ₹25,000/mo" },
      { label: "Medium Commercial", capacity: "[XX] kW (e.g. 15–50 kW)", idealFor: "Schools, hotels, showrooms", estimatedBill: "₹25,000 – ₹75,000/mo" },
      { label: "Industrial / Warehouse", capacity: "[XX]+ kW (custom)", idealFor: "Factories & large sheds", estimatedBill: "₹75,000+/mo" },
    ],
    faqs: [
      {
        q: "Can commercial systems be mounted on metal tin-shed roofs?",
        a: "Yes. Appropriate non-penetrating or sheet-compatible mounting systems are selected after structural inspection.",
      },
      {
        q: "Do commercial projects get PM Surya Ghar subsidy?",
        a: "PM Surya Ghar Muft Bijli Yojana primarily targets residential consumers. Commercial installations follow separate applicable policies — confirm current rules during consultation.",
      },
    ],
  },
  {
    slug: "on-grid",
    title: "On-Grid Solar Systems",
    shortTitle: "On-Grid Systems",
    tagline: "Grid-tied solar with net metering for maximum electricity bill reduction.",
    description:
      "Generate clean electricity during the day, power your loads directly, and export surplus energy back to the utility grid to offset your monthly bill.",
    icon: "Zap",
    image: IMAGES.panels,
    heroBadge: "Best for Bill Savings",
    whoIsItFor: [
      "Homes and offices with steady grid electricity supply",
      "Customers whose primary goal is lowering monthly electricity bills",
      "Residential users applying for net metering and eligible subsidies",
      "Properties wanting low maintenance without battery replacement cycles",
    ],
    benefits: [
      {
        title: "Lowest Upfront Cost",
        detail:
          "No battery bank required, making on-grid systems the most cost-effective route to solar savings.",
      },
      {
        title: "Net Metering Support",
        detail:
          "Export surplus daytime units to the grid and receive credit on your electricity bill.",
      },
      {
        title: "Smart Inverter Monitoring",
        detail:
          "Track generation and system health through inverter monitoring tools (e.g. SolaX-compatible setups).",
      },
      {
        title: "Subsidy Eligibility",
        detail:
          "Residential on-grid setups qualify for applicable government rooftop solar schemes.",
      },
    ],
    processSteps: [
      { step: "01", title: "Bill & Load Review", detail: "Right-size kW capacity based on your annual electricity consumption." },
      { step: "02", title: "Design & Approval", detail: "Finalize panel layout, inverter rating, and net-metering paperwork." },
      { step: "03", title: "Install & Sync", detail: "Mount panels, wire inverter & protections, and test grid synchronization." },
      { step: "04", title: "Net Meter Commissioning", detail: "Bi-directional meter integration and start of solar bill offset." },
    ],
    typicalSizes: [
      { label: "Home Starter", capacity: "[X] kW (e.g. 2–3 kW)", idealFor: "Regular residential loads", estimatedBill: "₹2,000 – ₹4,000/mo" },
      { label: "Home Standard", capacity: "[X] kW (e.g. 4–6 kW)", idealFor: "AC-equipped family homes", estimatedBill: "₹4,500 – ₹8,500/mo" },
      { label: "Commercial Grid-Tie", capacity: "[XX] kW (custom)", idealFor: "Daytime commercial usage", estimatedBill: "₹15,000+/mo" },
    ],
    faqs: [
      {
        q: "Does an on-grid solar system work during a power cut?",
        a: "Standard on-grid inverters shut down automatically during grid outages for line-worker safety (anti-islanding). If you need backup during power cuts, consider a Hybrid or Off-Grid system.",
      },
    ],
  },
  {
    slug: "off-grid",
    title: "Off-Grid Solar Systems",
    shortTitle: "Off-Grid Systems",
    tagline: "Standalone solar + battery storage for complete power-cut independence.",
    description:
      "Store daytime solar power inside reliable battery banks so essential appliances stay running day and night — ideal for areas with frequent outages.",
    icon: "BatteryCharging",
    image: IMAGES.battery,
    heroBadge: "Power-Cut Independence",
    whoIsItFor: [
      "Properties in areas experiencing frequent or extended power cuts",
      "Farmhouses, remote sites, clinics, and critical backup loads",
      "Customers wanting reliable energy independence without relying solely on the grid",
      "Homes replacing noisy diesel generators or oversized inverter setups",
    ],
    benefits: [
      {
        title: "24/7 Backup Capability",
        detail:
          "Run fans, lights, Wi-Fi, refrigeration, and sized loads smoothly through outages.",
      },
      {
        title: "Quiet & Fuel-Free",
        detail:
          "Clean battery storage eliminates fumes, noise, and ongoing fuel costs.",
      },
      {
        title: "Flexible Battery Sizing",
        detail:
          "Battery capacity is tailored to your critical backup duration and appliance wattage.",
      },
      {
        title: "Safe Protection Gear",
        detail:
          "Dedicated DC/AC protections, proper ventilation guidance, and surge arrestors.",
      },
    ],
    processSteps: [
      { step: "01", title: "Critical Load Audit", detail: "List appliances and backup hours needed during power outages." },
      { step: "02", title: "Battery & Panel Sizing", detail: "Match solar array kW with inverter and battery storage capacity." },
      { step: "03", title: "Installation & Wiring", detail: "Integrate solar panels, charge controller/inverter, and battery rack safely." },
      { step: "04", title: "Load Testing & Training", detail: "Verify seamless backup performance and usage best practices." },
    ],
    typicalSizes: [
      { label: "Essential Backup", capacity: "[X] kW + Battery", idealFor: "Lights, fans, Wi-Fi, TV", estimatedBill: "Backup focused" },
      { label: "Home Comfort", capacity: "[X] kW + Battery", idealFor: "Essential loads + fridge/pump", estimatedBill: "Backup focused" },
      { label: "Heavy / Farmhouse", capacity: "[XX] kW + Battery Bank", idealFor: "Extended outage resilience", estimatedBill: "Custom sizing" },
    ],
    faqs: [
      {
        q: "Which battery type should I choose?",
        a: "We help compare modern lithium battery storage units and traditional options during your consultation based on budget, lifespan, and space.",
      },
    ],
  },
  {
    slug: "hybrid",
    title: "Hybrid Solar Systems",
    shortTitle: "Hybrid Systems",
    tagline: "The best of both worlds: on-grid net metering plus instant battery backup.",
    description:
      "Save aggressively on monthly electricity bills with grid export while keeping modern battery backup ready the instant the grid goes down.",
    icon: "Layers",
    image: IMAGES.inverter,
    heroBadge: "Savings + Backup",
    whoIsItFor: [
      "Modern homes wanting zero bill stress AND uninterrupted power during outages",
      "Work-from-home professionals, clinics, and offices requiring clean switchover",
      "Homeowners planning to add EV charging or expand battery storage later",
      "Customers preferring compact wall-mounted SolaX-style hybrid inverter setups",
    ],
    benefits: [
      {
        title: "Dual-Mode Intelligence",
        detail:
          "Prioritizes solar for home loads, charges batteries, and interacts smartly with the grid.",
      },
      {
        title: "Seamless Backup Switchover",
        detail:
          "Keeps essential circuits powered automatically when the utility grid fails.",
      },
      {
        title: "Future-Ready Storage",
        detail:
          "Modular hybrid inverter and lithium battery architecture built for clean modern utility rooms.",
      },
      {
        title: "Smart Monitoring",
        detail:
          "View live solar generation, battery state-of-charge, and grid flow in one interface.",
      },
    ],
    processSteps: [
      { step: "01", title: "Usage & Outage Profile", detail: "Balance bill-saving goals with your required backup circuits." },
      { step: "02", title: "Hybrid Architecture", detail: "Specify hybrid inverter rating, panel array, and battery storage kWh." },
      { step: "03", title: "DB Split & Install", detail: "Clean separation of critical backup loads and grid-fed circuits." },
      { step: "04", title: "Commissioning & App Setup", detail: "Verify grid-tie export, backup failover, and monitoring access." },
    ],
    typicalSizes: [
      { label: "Smart Home Hybrid", capacity: "[X] kW + [X] kWh", idealFor: "Home + essential backup", estimatedBill: "₹4,000 – ₹8,000/mo" },
      { label: "Premium Residence", capacity: "[X] kW + [XX] kWh", idealFor: "AC backup / larger loads", estimatedBill: "₹8,000 – ₹18,000/mo" },
      { label: "Office / Clinic Hybrid", capacity: "[XX] kW + Storage", idealFor: "Uninterrupted operations", estimatedBill: "Custom sizing" },
    ],
    faqs: [
      {
        q: "Is hybrid solar worth it compared to on-grid?",
        a: "If your area experiences power cuts and you want clean backup without a noisy generator or separate inverter wiring, a hybrid system gives you both savings and peace of mind.",
      },
    ],
  },
  {
    slug: "maintenance",
    title: "Maintenance & After-Sales Support / AMC",
    shortTitle: "Maintenance & AMC",
    tagline: "Keep your rooftop array generating at peak efficiency year after year.",
    description:
      "Scheduled panel cleaning, inverter diagnostics, electrical health checks, tightening of mounting structures, and prompt troubleshooting across Lucknow.",
    icon: "Wrench",
    image: IMAGES.maintenance,
    heroBadge: "AMC & Repairs",
    whoIsItFor: [
      "Existing rooftop solar owners noticing lower-than-expected generation",
      "Commercial buildings requiring quarterly preventive maintenance logs",
      "Homes needing seasonal post-summer or post-monsoon inspection and cleaning",
      "Systems needing inverter error diagnosis, wiring checks, or warranty assistance",
    ],
    benefits: [
      {
        title: "Better Solar Output",
        detail:
          "Dust and bird droppings reduce yield. Safe cleaning restores optimal panel performance.",
      },
      {
        title: "Safety & Connection Checks",
        detail:
          "Inspection of MC4 connectors, ACDB/DCDB breakers, earthing, and lightning arrestors.",
      },
      {
        title: "Fast Local Response",
        detail:
          "Lucknow-based support team reachable directly by phone or WhatsApp.",
      },
      {
        title: "Inverter & Warranty Guidance",
        detail:
          "Help diagnosing error codes and coordinating OEM warranty claims where applicable.",
      },
    ],
    processSteps: [
      { step: "01", title: "Health Inspection", detail: "Visual array check, thermal/connection review, and inverter log reading." },
      { step: "02", title: "Cleaning & Tightening", detail: "Gentle deionized/soft cleaning and torque checks on mounting hardware." },
      { step: "03", title: "Performance Test", detail: "Verify string voltages, output current, and earthing continuity." },
      { step: "04", title: "Service Report", detail: "Actionable recommendations and optional AMC scheduling." },
    ],
    typicalSizes: [
      { label: "One-Time Service", capacity: "On-demand visit", idealFor: "Cleaning & fault check", estimatedBill: "[Quote on call]" },
      { label: "Residential AMC", capacity: "Annual plan", idealFor: "Scheduled seasonal visits", estimatedBill: "[Quote on call]" },
      { label: "Commercial AMC", capacity: "Custom SLA", idealFor: "Multi-visit preventive care", estimatedBill: "[Quote on call]" },
    ],
    faqs: [
      {
        q: "How often should solar panels be cleaned in Lucknow?",
        a: "Due to dust levels, light cleaning every few weeks (or scheduled quarterly inspections under an AMC) helps maintain steady generation.",
      },
    ],
  },
];

export const SERVICES_BY_SLUG = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s])
) as Record<ServiceSlug, ServiceItem>;

// ============================================================================
// PRODUCTS (SolaX Inverters, Battery Storage Units, Solar Panels)
// ============================================================================
export const PRODUCTS: ProductItem[] = [
  {
    id: "panel-mono-perc",
    category: "panels",
    name: "Mono PERC / Half-Cut Solar Panel",
    brand: "[Brand / Tier-1 Option]",
    shortDesc:
      "High-efficiency monocrystalline modules designed for Indian rooftop temperatures and limited terrace space.",
    image: IMAGES.panels,
    badge: "Popular Choice",
    specs: [
      { label: "Wattage Range", value: "[XXX] Wp (placeholder)" },
      { label: "Cell Type", value: "Monocrystalline Half-Cut" },
      { label: "Efficiency", value: "[XX.X]% (verify datasheet)" },
      { label: "Warranty", value: "[XX]-Yr Performance (placeholder)" },
    ],
    whatsappMessage:
      "Hi Razorblink Technology, I'd like pricing and specs for Mono PERC / Half-Cut Solar Panels.",
  },
  {
    id: "panel-bifacial",
    category: "panels",
    name: "Bifacial High-Output Solar Panel",
    brand: "[Brand / Tier-1 Option]",
    shortDesc:
      "Dual-glass bifacial modules capturing reflected light from bright roofs for stronger elevated-rack yield.",
    image: IMAGES.residential,
    specs: [
      { label: "Wattage Range", value: "[XXX] Wp (placeholder)" },
      { label: "Glass Type", value: "Dual-Glass Bifacial" },
      { label: "Best For", value: "Elevated RCC & commercial roofs" },
      { label: "Warranty", value: "[XX]-Yr Linear Output (placeholder)" },
    ],
    whatsappMessage:
      "Hi Razorblink Technology, I'd like to enquire about Bifacial Solar Panels for my roof.",
  },
  {
    id: "inverter-solax-ongrid",
    category: "inverters",
    name: "SolaX On-Grid String Inverter",
    brand: "SolaX",
    shortDesc:
      "Compact, wall-mounted grid-tie inverter engineered for high conversion efficiency and smart monitoring.",
    image: IMAGES.inverter,
    badge: "SolaX Featured",
    specs: [
      { label: "Capacity Options", value: "[X] kW – [XX] kW (placeholder)" },
      { label: "Phase", value: "Single / Three Phase" },
      { label: "Protection", value: "IP65 Outdoor Ready (verify model)" },
      { label: "Monitoring", value: "App / Wi-Fi Ready (verify model)" },
    ],
    whatsappMessage:
      "Hi Razorblink Technology, please share availability and pricing for SolaX On-Grid Inverters.",
  },
  {
    id: "inverter-solax-hybrid",
    category: "inverters",
    name: "SolaX Hybrid Solar Inverter",
    brand: "SolaX",
    shortDesc:
      "Intelligent hybrid inverter integrating rooftop solar, grid net metering, and backup battery storage seamlessly.",
    image: IMAGES.inverter,
    badge: "Grid + Backup",
    specs: [
      { label: "Capacity Options", value: "[X] kW – [XX] kW (placeholder)" },
      { label: "Battery Support", value: "Lithium-ion / Compatible Banks" },
      { label: "Switchover", value: "Fast Backup Transition (verify)" },
      { label: "Warranty", value: "[X] Years OEM (placeholder)" },
    ],
    whatsappMessage:
      "Hi Razorblink Technology, I'm interested in the SolaX Hybrid Inverter for my home/office.",
  },
  {
    id: "battery-lithium-wall",
    category: "batteries",
    name: "Lithium Solar Battery Storage Unit",
    brand: "[Brand / SolaX Compatible]",
    shortDesc:
      "Sleek, low-maintenance wall-mounted lithium storage built for long cycle life and clean modern utility spaces.",
    image: IMAGES.battery,
    badge: "Compact Storage",
    specs: [
      { label: "Energy Capacity", value: "[X.X] kWh (placeholder)" },
      { label: "Chemistry", value: "LiFePO4 / Lithium (verify model)" },
      { label: "Mounting", value: "Wall / Rack Mount" },
      { label: "Warranty", value: "[X]–[XX] Years (placeholder)" },
    ],
    whatsappMessage:
      "Hi Razorblink Technology, please share details on your Lithium Solar Battery Storage Units.",
  },
  {
    id: "battery-offgrid-bank",
    category: "batteries",
    name: "High-Capacity Off-Grid Battery Bank",
    brand: "[Brand / Configurable]",
    shortDesc:
      "Scalable storage bank configured for homes, farmhouses, and businesses needing extended power-cut autonomy.",
    image: IMAGES.battery,
    specs: [
      { label: "Configuration", value: "Custom kWh Sizing" },
      { label: "Application", value: "Off-Grid & Hybrid Backup" },
      { label: "Monitoring", value: "BMS Protection Included (verify)" },
      { label: "Warranty", value: "[X] Years (placeholder)" },
    ],
    whatsappMessage:
      "Hi Razorblink Technology, I need help sizing a Battery Storage Bank for an off-grid solar system.",
  },
];

// ============================================================================
// PROJECTS GALLERY (Placeholders — swap with client's Instagram photos)
// ============================================================================
export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Elevated Residential Rooftop Array",
    category: "Residential",
    capacity: "[X] kW (placeholder)",
    location: "Gomti Nagar, Lucknow",
    year: "[202X]",
    systemType: "On-Grid Net Metered",
    image: IMAGES.residential,
    summary:
      "Placeholder project entry. Replace with verified capacity, area, savings, and client rooftop photograph.",
  },
  {
    id: "proj-2",
    title: "Commercial Warehouse Solar Plant",
    category: "Commercial",
    capacity: "[XX] kW (placeholder)",
    location: "[Industrial Area], Lucknow",
    year: "[202X]",
    systemType: "Commercial On-Grid",
    image: IMAGES.commercial,
    summary:
      "Placeholder commercial EPC case study. Swap photo and fill in verified installed kW and bill impact.",
  },
  {
    id: "proj-3",
    title: "Hybrid Inverter & Utility Room Setup",
    category: "Off-Grid",
    capacity: "[X] kW + Storage (placeholder)",
    location: "[Area Name], Lucknow",
    year: "[202X]",
    systemType: "Hybrid / Backup",
    image: IMAGES.inverter,
    summary:
      "Clean wall-mounted hybrid inverter setup placeholder. Update with SolaX installation photo from Instagram.",
  },
  {
    id: "proj-4",
    title: "Villa Solar Panel Close-Up",
    category: "Residential",
    capacity: "[X] kW (placeholder)",
    location: "[Area Name], Lucknow",
    year: "[202X]",
    systemType: "Residential On-Grid",
    image: IMAGES.panels,
    summary:
      "Placeholder residential project showcase. Add real installation photo and customer area.",
  },
  {
    id: "proj-5",
    title: "Lithium Battery Backup System",
    category: "Off-Grid",
    capacity: "[X.X] kWh Storage (placeholder)",
    location: "[Area Name], Lucknow",
    year: "[202X]",
    systemType: "Off-Grid / Hybrid",
    image: IMAGES.battery,
    summary:
      "Placeholder battery backup installation. Replace with verified hardware specs and photo.",
  },
  {
    id: "proj-6",
    title: "Site Inspection & Commissioning",
    category: "Commercial",
    capacity: "[XX] kW (placeholder)",
    location: "Lucknow, UP",
    year: "[202X]",
    systemType: "EPC & Handover",
    image: IMAGES.team,
    summary:
      "Placeholder engineering handover showcase. Replace with actual Razorblink team field photos.",
  },
];

// ============================================================================
// PM SURYA GHAR SUBSIDY DATA (All amounts are placeholders — verify current rates)
// ============================================================================
export const SUBSIDY_DATA = {
  schemeName: "PM Surya Ghar Muft Bijli Yojana",
  disclaimer:
    "All subsidy figures below are placeholders for demonstration. Please verify current government rates and eligibility guidelines on the official PM Surya Ghar portal before finalizing any decision.",
  tiers: [
    {
      capacity: "1 kW System",
      subsidyAmount: "₹[XX,XXX]",
      note: "Placeholder — verify current rates",
      highlight: false,
    },
    {
      capacity: "2 kW System",
      subsidyAmount: "₹[XX,XXX]",
      note: "Placeholder — verify current rates",
      highlight: false,
    },
    {
      capacity: "3 kW & Above",
      subsidyAmount: "₹[XX,XXX] (max cap)",
      note: "Placeholder — verify current rates",
      highlight: true,
    },
  ],
  eligibility: [
    "Indian citizen with a valid residential electricity connection",
    "Ownership of a house with a suitable, shade-free rooftop",
    "No previous rooftop solar subsidy claimed on the same connection",
    "Installation completed using eligible grid-tied (on-grid) system components per prevailing guidelines",
  ],
  steps: [
    {
      step: "01",
      title: "Portal Registration",
      detail: "Register with your state (UP), DISCOM details, electricity consumer number, and mobile number.",
    },
    {
      step: "02",
      title: "Free Site Visit & Feasibility",
      detail: "Razorblink inspects your roof, sizes your system, and assists with technical feasibility submission.",
    },
    {
      step: "03",
      title: "Installation & Inspection",
      detail: "After approval, our team installs the system cleanly and coordinates net-meter installation.",
    },
    {
      step: "04",
      title: "Subsidy Disbursement",
      detail: "Submit bank details after commissioning certificate generation for direct transfer per portal timeline.",
    },
  ],
  documents: [
    "Recent electricity bill (residential connection)",
    "Aadhaar card & PAN card of the connection holder",
    "Proof of property ownership / latest tax receipt",
    "Passport-size photograph & cancelled cheque / bank passbook",
  ],
} as const;

// ============================================================================
// TESTIMONIALS (Placeholders — replace with verified customer reviews)
// ============================================================================
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Customer Name",
    area: "Gomti Nagar, Lucknow",
    system: "[X] kW Residential On-Grid",
    quote:
      "[Placeholder testimonial] Share a genuine customer review about site visit clarity, neat rooftop wiring, and monthly electricity bill savings here.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Customer Name",
    area: "Indira Nagar, Lucknow",
    system: "[X] kW Hybrid Solar",
    quote:
      "[Placeholder testimonial] Highlight how Razorblink helped with subsidy paperwork, inverter setup, and reliable backup during summer outages.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Business Owner Name",
    area: "Lucknow Industrial Area",
    system: "[XX] kW Commercial Solar",
    quote:
      "[Placeholder testimonial] Replace with verified feedback from a commercial or office installation about execution speed and after-sales support.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Customer Name",
    area: "Aliganj, Lucknow",
    system: "[X] kW Off-Grid System",
    quote:
      "[Placeholder testimonial] Add a real review mentioning battery performance, clean mounting structure, and friendly local support.",
    rating: 5,
  },
];

// ============================================================================
// FAQS
// ============================================================================
export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "General",
    q: "How much does rooftop solar installation cost in Lucknow?",
    a: "Final pricing depends on system capacity (kW), structure elevation, panel/inverter choice (on-grid, off-grid, or hybrid), and battery storage if required. Book a free site visit for an accurate, itemized quote.",
  },
  {
    id: "faq-2",
    category: "Subsidy",
    q: "Does Razorblink help with PM Surya Ghar Muft Bijli Yojana subsidy?",
    a: "Yes. We guide residential customers in Lucknow through eligibility checks, portal registration, required documents, and net-metering steps. Always verify current subsidy rates on the official government portal.",
  },
  {
    id: "faq-3",
    category: "Technical",
    q: "What is the difference between On-Grid, Off-Grid, and Hybrid solar?",
    a: "On-Grid connects to the utility grid for net metering and lowest upfront cost (no battery). Off-Grid uses batteries for standalone power during outages. Hybrid combines both — net metering savings plus automatic battery backup.",
  },
  {
    id: "faq-4",
    category: "General",
    q: "Is the site visit really free in Lucknow?",
    a: "Yes, we offer a free initial site visit in Lucknow to assess your rooftop area, shade, electrical load, and bill history before recommending a system.",
  },
  {
    id: "faq-5",
    category: "Technical",
    q: "Which inverters and components do you offer?",
    a: "We work with modern solar panels, battery storage units, and SolaX inverters — selecting options suited to your budget, roof conditions, and warranty preferences.",
  },
  {
    id: "faq-6",
    category: "General",
    q: "How long does a typical residential installation take?",
    a: "On-site physical installation for standard homes usually takes a few days once materials are scheduled. Net-metering and DISCOM inspection timelines vary by utility processing schedules.",
  },
  {
    id: "faq-7",
    category: "Maintenance",
    q: "What maintenance does a rooftop solar system need?",
    a: "Solar panels have no moving parts and need minimal upkeep — primarily periodic gentle cleaning to clear dust and occasional electrical health checks. We also offer ongoing support and AMC options.",
  },
  {
    id: "faq-8",
    category: "Technical",
    q: "Will solar panels damage my rooftop waterproofing?",
    a: "No, when mounted properly. Our team evaluates the roof surface during the site visit and uses proper elevated mounting, sealing practices, and weather-resistant hardware.",
  },
];

// ============================================================================
// ABOUT PAGE CONTENT (Placeholders marked clearly)
// ============================================================================
export const ABOUT_DATA = {
  story: [
    "Razorblink Technology is a Lucknow-based solar EPC and rooftop solar installer dedicated to making clean, reliable electricity straightforward for homes and businesses across Uttar Pradesh.",
    "From our office in Gomti Nagar, we combine thoughtful engineering, quality hardware such as SolaX inverters and modern storage solutions, and honest local support — handling everything from your first free site visit to net metering and after-sales care.",
  ],
  mission:
    "To engineer reliable, transparent, and affordable rooftop solar systems that give Lucknow families and businesses lasting energy independence.",
  vision:
    "To be the trusted solar-tech partner powering clean rooftops across Lucknow and Uttar Pradesh with modern hardware and responsive service.",
  values: [
    {
      title: "Engineering Honesty",
      detail: "Right-sized recommendations based on real roof shade and bill data — never overselling.",
    },
    {
      title: "Neat Workmanship",
      detail: "Clean elevated structures, tidy conduits, proper earthing, and safe DC/AC protection.",
    },
    {
      title: "Paperwork Made Simple",
      detail: "Step-by-step help with net metering and PM Surya Ghar documentation.",
    },
    {
      title: "Local Accountability",
      detail: "A reachable Gomti Nagar team you can call or WhatsApp long after installation day.",
    },
  ],
  team: [
    {
      name: "[Founder / Director Name]",
      role: "Leadership & Strategy (placeholder)",
      bio: "Replace with a short authentic bio and portrait photo.",
    },
    {
      name: "[Lead Solar Engineer Name]",
      role: "System Design & Site Audits (placeholder)",
      bio: "Replace with engineering background and credentials.",
    },
    {
      name: "[Operations & Support Lead]",
      role: "Installations & AMC Support (placeholder)",
      bio: "Replace with installation coordination experience.",
    },
  ],
  certifications: [
    { title: "[Certification / Empanelment Name]", note: "Placeholder — add verified registration" },
    { title: "[Safety / Electrical Standard]", note: "Placeholder — add verified license/cert" },
    { title: "[OEM Partner Badge]", note: "Placeholder — e.g. inverter/panel partner status" },
  ],
  timeline: [
    { year: "[Year]", title: "Founded in Lucknow", detail: "Placeholder milestone — add founding year and story." },
    { year: "[Year]", title: "First Residential Rooftop Projects", detail: "Placeholder milestone — update with real highlight." },
    { year: "[Year]", title: "Commercial & Hybrid Expansion", detail: "Placeholder milestone — update with key projects." },
    { year: "Today", title: "Powering Lucknow Forward", detail: "Serving homes, offices, and industries from Gomti Nagar." },
  ],
} as const;

export const WHY_CHOOSE_US = [
  {
    icon: "ShieldCheck",
    title: "Trained Engineering Team",
    detail: "Careful site audits, safe earthing, and clean rooftop mounting built for UP weather.",
  },
  {
    icon: "Cpu",
    title: "Quality Brands & Hardware",
    detail: "Featuring SolaX inverters, modern battery storage units, and reliable solar panels.",
  },
  {
    icon: "Workflow",
    title: "End-to-End Execution",
    detail: "Design, supply, installation, testing, and net metering handled under one roof.",
  },
  {
    icon: "FileCheck2",
    title: "Subsidy Paperwork Help",
    detail: "Guided assistance for PM Surya Ghar Muft Bijli Yojana registration and documentation.",
  },
  {
    icon: "Award",
    title: "Installation Warranty",
    detail: "Clear workmanship coverage alongside OEM panel and inverter warranties.",
  },
  {
    icon: "MapPin",
    title: "Local Lucknow Support",
    detail: "Based right in Gomti Nagar — reachable on call or WhatsApp for ongoing service.",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Free Site Visit",
    detail: "Book a slot online or on WhatsApp. Our engineer visits your roof, checks shade, and reviews bills.",
    icon: "CalendarCheck",
  },
  {
    step: "02",
    title: "Custom Design & Quote",
    detail: "Receive a tailored kW sizing plan, on-grid/hybrid/off-grid recommendation, and clear estimate.",
    icon: "Compass",
  },
  {
    step: "03",
    title: "Install & Net Metering",
    detail: "Clean installation, safety protection wiring, testing, and utility/subsidy paperwork support.",
    icon: "Zap",
  },
  {
    step: "04",
    title: "Support & Savings",
    detail: "Start generating clean power with walkthrough guidance, warranty docs, and local AMC care.",
    icon: "TrendingDown",
  },
] as const;
