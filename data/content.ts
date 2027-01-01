// Core marketing content for BMR EnterPrises (Hyderabad, India).
export interface Slide {
  id: string;
  image: string;
  alt: string;
  label: string;
  heading: string;
  body: string;
}

export const slides: Slide[] = [
  {
    id: "fabrication-overview",
    image: "/images/hero/fabrication-overview.webp",
    alt: "Industrial doors and modular cleanroom infrastructure workspace",
    label: "Industrial Doors · Modular Cleanrooms · Pharma Infrastructure",
    heading: "Engineering the Air Around Precision.",
    body: "BMR EnterPrises delivers industrial doors, modular cleanrooms, and pharmaceutical infrastructure from Hyderabad, India for pharma, biotech, healthcare, food & beverage, micro-electronics, and automotive facilities.",
  },
  {
    id: "fire-doors",
    image: "/images/hero/fire-doors.webp",
    alt: "Fire-rated steel door installed in an industrial corridor",
    label: "Fire Door Systems",
    heading: "Rated for the Moment That Matters Most.",
    body: "Fire-rated steel door assemblies engineered to contain heat, smoke, and flame spread — safeguarding personnel, critical equipment, and structural integrity across high-risk corridors.",
  },
  {
    id: "shaft-doors",
    image: "/images/hero/shaft-doors.webp",
    alt: "Shaft access door installed in a utility corridor",
    label: "Shaft Door Systems",
    heading: "Access Points Built to Hold the Line.",
    body: "Flush-finish shaft and riser access doors designed for fire compartmentalization, clean architectural lines, and dependable long-term service in pharmaceutical and utility cores.",
  },
  {
    id: "scientific-doors",
    image: "/images/hero/scientific-doors.webp",
    alt: "Scientific-grade door installed in a laboratory environment",
    label: "Scientific & Cleanroom Doors",
    heading: "Precision Sealing for Sensitive Environments.",
    body: "Hermetic and scientific-grade doors engineered for strict pressure differentials, smooth non-porous cleanability, and contamination control in GMP and ISO-classified zones.",
  },
  {
    id: "heavy-duty-racks",
    image: "/images/hero/heavy-duty-racks.webp",
    alt: "Heavy duty industrial storage racks in a warehouse facility",
    label: "Heavy Duty Racking Systems",
    heading: "Built to Carry the Full Load.",
    body: "Heavy-gauge industrial storage and pallet racking systems designed for high-density warehousing, optimized workflows, and continuous rated load cycles.",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Every cleanroom door, panel, and partition system is coordinated with clear technical submittals and documentation structured to keep facility audits straightforward.",
    name: "Audit-Ready Delivery",
    role: "Built For",
    company: "Facilities & QA Teams",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=60",
  },
  {
    quote:
      "High-cycle door hardware, EPDM perimeter seals, and corrosion-resistant finishes selected to hold pressure differentials reliably through daily plant operations.",
    name: "Operational Reliability",
    role: "Built For",
    company: "Plant Engineering Teams",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=300&q=60",
  },
  {
    quote:
      "From initial sizing and BOQ alignment through coordinated delivery and handover support, you work with one accountable partner at every project stage.",
    name: "Single-Point Execution",
    role: "Built For",
    company: "Project & Procurement Leads",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=60",
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 8, suffix: "", label: "Core Product Systems" },
  { value: 8, suffix: "", label: "Critical Sectors Supported" },
  { value: 24, suffix: "h", label: "Typical Quote Response" },
];

export interface Differentiator {
  title: string;
  description: string;
  icon: "shield" | "layers" | "clock" | "wrench" | "globe" | "check";
}

export const differentiators: Differentiator[] = [
  {
    title: "Compliance-First Engineering",
    description:
      "Doors, panels, and cleanroom systems specified to align with GMP, ISO 14644, and sector-specific safety requirements.",
    icon: "shield",
  },
  {
    title: "Quality-Verified Systems",
    description:
      "Dimensional accuracy, cleanroom-grade finishes, and hardware performance checked before every project dispatch.",
    icon: "layers",
  },
  {
    title: "Turnkey Project Execution",
    description:
      "Single-point accountability covering technical coordination, sizing, site installation, and commissioning support.",
    icon: "wrench",
  },
  {
    title: "Predictable Delivery Schedules",
    description:
      "Milestone-driven scheduling and site readiness coordination keep critical facility timelines on track.",
    icon: "clock",
  },
  {
    title: "Built for High-Cycle Duty",
    description:
      "Corrosion-resistant finishes, reinforced hardware, and precision seals selected for demanding industrial operation.",
    icon: "check",
  },
  {
    title: "Multi-Sector Expertise",
    description:
      "Purpose-matched solutions for pharmaceuticals, biotechnology, healthcare, food & beverage, micro-electronics, and automotive.",
    icon: "globe",
  },
];
