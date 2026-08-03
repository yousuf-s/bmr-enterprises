// SAMPLE COPY — replace with client-approved content before launch.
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
    image: "https://shorturl.at/VbEM7",
    alt: "Interior of an industrial fabrication facility",
    label: "Fire Doors · Shaft Doors · Scientific Doors · Heavy Duty Racks",
    heading: "Engineering the Air Around Precision.",
    body: "BMR EnterPrises designs and builds hermetic doors, modular cleanrooms and pharmaceutical infrastructure trusted across pharma, biotech, healthcare and advanced manufacturing.",
  },
  {
    id: "fire-doors",
    // SAMPLE IMAGE: replace with client-supplied photo
    image: "https://shorturl.at/6izq9",
    alt: "Fire-rated steel door installed in an industrial corridor",
    label: "Fire Door Systems",
    heading: "Rated for the Moment That Matters Most.",
    body: "Fire-rated door assemblies engineered and certified to contain heat, smoke and flame spread — protecting people, assets and structural integrity when seconds count.",
  },
  {
    id: "shaft-doors",
    // SAMPLE IMAGE: replace with client-supplied photo
    image: "https://shorturl.at/R1UC6",
    alt: "Shaft access door installed in a utility corridor",
    label: "Shaft Door Systems",
    heading: "Access Points Built to Hold the Line.",
    body: "Fabricated shaft and riser doors designed for compartmentalization, structural fire ratings and long-term reliability in demanding utility and service environments.",
  },
  {
    id: "scientific-doors",
    // SAMPLE IMAGE: replace with client-supplied photo
    image: "https://shorturl.at/jKlwq",
    alt: "Scientific-grade door installed in a laboratory environment",
    label: "Scientific Door Systems",
    heading: "Precision Sealing for Sensitive Environments.",
    body: "Purpose-built scientific and laboratory doors engineered for contamination control, pressure differentials and the exacting tolerances research environments demand.",
  },
  {
    id: "heavy-duty-racks",
    // SAMPLE IMAGE: replace with client-supplied photo
    image: "https://shorturl.at/aD10O",
    alt: "Heavy duty industrial storage racks in a warehouse facility",
    label: "Heavy Duty Racking Systems",
    heading: "Fabricated to Carry the Full Load.",
    body: "Heavy-gauge storage and pallet racking systems fabricated for high-density warehousing, built to hold rated capacity under continuous industrial use.",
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
      "BMR delivered our cleanroom fit-out ahead of schedule with documentation that made our audit painless. [Sample quote]",
    name: "A. Sharma",
    role: "Head of Facilities",
    company: "Placeholder Pharma Ltd.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=60",
  },
  {
    quote:
      "Their hermetic doors have run flawlessly through three years of continuous cycles with minimal servicing. [Sample quote]",
    name: "J. Mendes",
    role: "Plant Engineer",
    company: "Placeholder Biotech Inc.",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=300&q=60",
  },
  {
    quote:
      "From design to validation, BMR acted as a true partner rather than just a vendor. [Sample quote]",
    name: "R. Fernandes",
    role: "Project Director",
    company: "Placeholder Foods Co.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=60",
  },
];

export interface NewsEvent {
  date: string;
  title: string;
  location: string;
}

export const newsEvents: NewsEvent[] = [
  {
    date: "14–16 Sep 2026",
    title: "CPhI Worldwide [Sample Event]",
    location: "Barcelona, Spain [Placeholder]",
  },
  {
    date: "03–05 Nov 2026",
    title: "Pharma Expo India [Sample Event]",
    location: "Hyderabad, India [Placeholder]",
  },
  {
    date: "19–21 Jan 2027",
    title: "CleanroomTech Summit [Sample Event]",
    location: "Singapore [Placeholder]",
  },
  {
    date: "08–10 Mar 2027",
    title: "Food Processing Expo [Sample Event]",
    location: "Mumbai, India [Placeholder]",
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 20, suffix: "+", label: "Years in Business" },
  { value: 450, suffix: "+", label: "Projects Delivered" },
  { value: 12, suffix: "", label: "Countries Served" },
  { value: 98, suffix: "%", label: "On-Time Handover Rate" },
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
      "Every system is designed against GMP, ISO 14644 and local regulatory frameworks. [Sample copy]",
    icon: "shield",
  },
  {
    title: "In-House Fabrication",
    description:
      "Controlled manufacturing means consistent tolerances and faster lead times. [Sample copy]",
    icon: "layers",
  },
  {
    title: "Turnkey Execution",
    description:
      "Single point of accountability from design through commissioning. [Sample copy]",
    icon: "wrench",
  },
  {
    title: "Transparent Timelines",
    description:
      "Milestone-based reporting keeps every stakeholder aligned on progress. [Sample copy]",
    icon: "clock",
  },
  {
    title: "Durable by Design",
    description:
      "Materials and mechanisms selected for high-cycle, long-service environments. [Sample copy]",
    icon: "check",
  },
  {
    title: "Pan-Regional Delivery",
    description:
      "Project teams and service partners positioned across key manufacturing hubs. [Sample copy]",
    icon: "globe",
  },
];

export interface Certification {
  name: string;
}

export const certifications: Certification[] = [
  { name: "ISO 9001" },
  { name: "ISO 14644" },
  { name: "CE Marked" },
  { name: "GMP Compliant" },
  { name: "NSF Listed" },
  { name: "OHSAS 18001" },
];
