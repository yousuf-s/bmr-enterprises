// SAMPLE COPY — replace with client-approved product data before launch.
export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  industries: string[];
  span?: "wide" | "tall" | "normal";
}

export const products: Product[] = [
  {
    slug: "hermetic-sliding-doors",
    name: "Hermetic Sliding Doors",
    tagline: "Airtight movement, zero compromise.",
    description:
      "Automated hermetic doors engineered for cleanroom-grade sealing and low-particulate operation. [Sample copy]",
    image: "https://shorturl.at/P80XX",
    industries: [
      "pharmaceuticals",
      "biotechnology",
      "healthcare",
      "hospitals-diagnostics",
      "research-labs",
    ],
    span: "wide",
  },
  {
    slug: "modular-cleanroom-panels",
    name: "Modular Cleanroom Panels",
    tagline: "Prefabricated purity, assembled fast.",
    description:
      "Insulated modular wall and ceiling panel systems for rapid, contamination-controlled build-outs. [Sample copy]",
    image: "https://shorturl.at/cbqBR",
    industries: [
      "pharmaceuticals",
      "biotechnology",
      "micro-electronics",
      "research-labs",
      "food-beverage",
    ],
  },
  {
    slug: "fast-fold-industrial-doors",
    name: "High-Speed Industrial Doors",
    tagline: "Fast fold, tight seal, low downtime.",
    description:
      "High-cycle fabric and steel doors built for demanding industrial throughput environments. [Sample copy]",
    image: "https://shorturl.at/zvshL",
    industries: ["automotive", "food-beverage", "pharmaceuticals"],
  },
  {
    slug: "heavy-duty-racks",
    name: "Heavy Duty Racks",
    tagline: "Fabricated to carry the full load.",
    description:
      "Heavy-gauge pallet and industrial storage racking systems engineered for high-density warehousing and continuous load cycles. [Sample copy]",
    image: "https://shorturl.at/pgk1S",
    industries: ["automotive", "food-beverage", "pharmaceuticals"],
    span: "tall",
  },
  {
    slug: "hvac-air-handling-units",
    name: "HVAC & Air Handling Units",
    tagline: "Engineered airflow, validated clean.",
    description:
      "Custom AHUs and ductwork designed to hold ISO-classified particulate and pressure specifications. [Sample copy]",
    image:
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=60",
    industries: [
      "pharmaceuticals",
      "biotechnology",
      "healthcare",
      "hospitals-diagnostics",
      "micro-electronics",
      "research-labs",
    ],
  },
  {
    slug: "modular-panel-partitions",
    name: "Insulated Partition Systems",
    tagline: "Flexible walls, permanent precision.",
    description:
      "Demountable partition and ceiling grid systems for pharmaceutical and micro-electronics fit-outs. [Sample copy]",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=60",
    industries: [
      "pharmaceuticals",
      "micro-electronics",
      "research-labs",
      "healthcare",
    ],
  },
  {
    slug: "cold-storage-doors",
    name: "Cold Storage & Insulated Doors",
    tagline: "Thermal integrity, sealed shut.",
    description:
      "Insulated swing and sliding doors engineered for cold-chain and temperature-controlled facilities. [Sample copy]",
    image:
      "https://images.unsplash.com/photo-1584622781867-1c5da3d34cec?auto=format&fit=crop&w=1200&q=60",
    industries: ["food-beverage", "pharmaceuticals", "hospitals-diagnostics"],
    span: "wide",
  },
  {
    slug: "turnkey-facility-solutions",
    name: "Turnkey Facility Solutions",
    tagline: "From blueprint to validated handover.",
    description:
      "End-to-end design, fabrication, installation and validation support for complete facility rollouts. [Sample copy]",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=60",
    industries: [
      "pharmaceuticals",
      "biotechnology",
      "healthcare",
      "food-beverage",
      "micro-electronics",
      "automotive",
      "hospitals-diagnostics",
      "research-labs",
    ],
  },
];
