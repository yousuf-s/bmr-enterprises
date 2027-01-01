// Core product catalog for BMR EnterPrises.
// Note: replace stock/sample image URLs and add downloadable spec sheets when ready.
export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  industries: string[];
  features: string[];
  applications: string[];
  compliance: string[];
  span?: "wide" | "tall" | "normal";
}

export const products: Product[] = [
  {
    slug: "hermetic-sliding-doors",
    name: "Hermetic Sliding Doors",
    tagline: "Airtight movement, zero compromise.",
    description:
      "Automated and manual hermetic doors engineered to deliver cleanroom-grade perimeter sealing, smooth low-particulate operation, and reliable pressure containment across sterile corridors and surgical suites.",
    image: "/images/products/hermetic-sliding-doors.webp",
    industries: [
      "pharmaceuticals",
      "biotechnology",
      "healthcare",
      "hospitals-diagnostics",
      "research-labs",
    ],
    features: [
      "Continuous EPDM perimeter gasket compression for airtight sealing",
      "Flush, crevice-free stainless steel or powder-coated GI leaf construction",
      "Touchless sensor, push-plate, and interlock-ready automation options",
      "Double-glazed flush vision panels for safe two-way corridor visibility",
    ],
    applications: [
      "Sterile formulation and aseptic filling suites",
      "Modular operation theatres and isolation rooms",
      "BSL laboratories and controlled material airlocks",
    ],
    compliance: ["GMP-oriented flush design", "ISO 14644 cleanroom compatible", "Pressure differential sealing"],
    span: "wide",
  },
  {
    slug: "modular-cleanroom-panels",
    name: "Modular Cleanroom Panels",
    tagline: "Modular purity, assembled fast.",
    description:
      "Precision-engineered insulated wall and ceiling panel systems designed for rapid, dust-free installation, flush coving integration, and long-term durability inside classified environments.",
    image: "/images/products/modular-cleanroom-panels.webp",
    industries: [
      "pharmaceuticals",
      "biotechnology",
      "micro-electronics",
      "research-labs",
      "food-beverage",
    ],
    features: [
      "PUF, PIR, and Rockwool insulated core options for thermal and fire needs",
      "GPSP, pre-coated GI, and stainless steel skins with chemical-resistant finish",
      "Interlocking cam-lock or concealed profile joints for tight envelope sealing",
      "Factory-prepared cutouts for doors, vision panels, HEPA housings, and utilities",
    ],
    applications: [
      "API and solid oral dosage manufacturing blocks",
      "Bioprocessing suites and R&D laboratories",
      "Semiconductor and micro-electronics cleanrooms",
    ],
    compliance: ["GMP & ISO 14644 compatible", "Cleanable non-shedding surfaces", "Integrated coving profiles"],
  },
  {
    slug: "fast-fold-industrial-doors",
    name: "High-Speed Industrial Doors",
    tagline: "Fast fold, tight seal, low downtime.",
    description:
      "High-cycle roll-up and fold-up industrial doors built to accelerate material movement, minimize air exchange between zones, and withstand continuous shift operation in demanding facilities.",
    image: "/images/products/fast-fold-industrial-doors.webp",
    industries: ["automotive", "food-beverage", "pharmaceuticals"],
    features: [
      "Rapid open/close cycles reducing energy loss and particulate ingress",
      "Heavy-duty reinforced PVC curtain with wind-bar stability options",
      "Safety photo-cells, bottom edge sensors, and manual override capability",
      "Radar, loop detector, pull-cord, and airlock interlock integration",
    ],
    applications: [
      "High-traffic warehouse and dispatch bays",
      "Food processing washdown and packaging lines",
      "Automotive assembly lines and logistics corridors",
    ],
    compliance: ["Heavy-duty continuous cycle rated", "IP-rated control panels", "Zone separation sealing"],
  },
  {
    slug: "heavy-duty-racks",
    name: "Heavy Duty Racks",
    tagline: "Built to carry the full load.",
    description:
      "Heavy-gauge pallet and industrial storage racking systems engineered for high-density warehousing, safe forklift access, and dependable performance under continuous rated load cycles.",
    image: "/images/products/heavy-duty-racks.webp",
    industries: ["automotive", "food-beverage", "pharmaceuticals"],
    features: [
      "Precision roll-formed uprights and box-beam load rails for high rigidity",
      "Adjustable beam pitches to accommodate evolving SKU and pallet heights",
      "Corrosion-resistant powder-coated finishes for clean industrial warehouses",
      "Column guards, row spacers, and load-signage accessories for safe operation",
    ],
    applications: [
      "Raw material and finished-goods pharmaceutical warehouses",
      "Cold-chain and bulk food & beverage distribution centers",
      "Automotive component storage and kitting zones",
    ],
    compliance: ["Engineered load-capacity ratings", "Forklift aisle safety clearances", "Durable industrial finish"],
    span: "tall",
  },
  {
    slug: "hvac-air-handling-units",
    name: "HVAC & Air Handling Units",
    tagline: "Engineered airflow, validated clean.",
    description:
      "Custom air handling units, filtration stages, and cleanroom air distribution systems configured to maintain ISO-classified particulate counts, temperature, humidity, and room pressure cascades.",
    image: "/images/products/hvac-air-handling-units.webp",
    industries: [
      "pharmaceuticals",
      "biotechnology",
      "healthcare",
      "hospitals-diagnostics",
      "micro-electronics",
      "research-labs",
    ],
    features: [
      "Double-skin thermally insulated casing to minimize air leakage and noise",
      "Configurable pre-filter, fine-filter, and terminal HEPA filtration stages",
      "Chilled water, DX, and dehumidification coil integrations",
      "BMS-ready VFD fan and differential pressure monitoring compatibility",
    ],
    applications: [
      "Classified cleanroom suites and sterile processing zones",
      "Hospital operating rooms and diagnostic laboratories",
      "Precision humidity-controlled micro-electronics assembly areas",
    ],
    compliance: ["ISO 14644 airflow support", "Thermal break casing design", "Pressure cascade control"],
  },
  {
    slug: "modular-panel-partitions",
    name: "Insulated Partition Systems",
    tagline: "Flexible walls, permanent precision.",
    description:
      "Demountable modular partition and walkable ceiling grid systems designed for pharmaceutical, laboratory, healthcare, and electronics interiors that demand clean aesthetics and future reconfigurability.",
    image: "/images/products/modular-panel-partitions.webp",
    industries: [
      "pharmaceuticals",
      "micro-electronics",
      "research-labs",
      "healthcare",
    ],
    features: [
      "Modular non-progressive panels allowing localized upgrades without teardown",
      "Flush double-glazed viewing windows for corridor supervision and daylighting",
      "Acoustic and thermal insulation options matched to room requirements",
      "Seamless integration with cleanroom doors, pass-through openings, and lighting",
    ],
    applications: [
      "Quality control labs and analytical testing rooms",
      "Electronics assembly and inspection enclosures",
      "Administrative-to-production viewing corridors",
    ],
    compliance: ["Low-particulate smooth finish", "Easy sanitization and maintenance", "Modular reconfigurability"],
  },
  {
    slug: "cold-storage-doors",
    name: "Cold Storage & Insulated Doors",
    tagline: "Thermal integrity, sealed shut.",
    description:
      "Heavy-duty insulated hinged and sliding doors crafted for cold-chain logistics, chillers, freezers, and temperature-controlled production spaces where thermal efficiency matters every hour.",
    image: "/images/products/cold-storage-doors.webp",
    industries: ["food-beverage", "pharmaceuticals", "hospitals-diagnostics"],
    features: [
      "High-density CFC-free PUF core minimizing conductive heat transfer",
      "Replaceable low-temperature magnetic/EPDM gaskets and heated frame options",
      "Food-grade stainless steel or coated galvanized steel facings",
      "Internal safety glow-release handle preventing accidental entrapment",
    ],
    applications: [
      "Vaccine, API, and biopharma cold rooms",
      "Food & beverage blast freezers and refrigerated storage",
      "Hospital blood banks and diagnostic reagent vaults",
    ],
    compliance: ["Cold-chain thermal sealing", "Hygienic washdown surfaces", "Inside safety release"],
    span: "wide",
  },
  {
    slug: "turnkey-facility-solutions",
    name: "Turnkey Facility Solutions",
    tagline: "From blueprint to validated handover.",
    description:
      "End-to-end engineering coordination, sizing, cleanroom envelope integration, industrial door systems, and commissioning support for complete controlled-environment facility build-outs.",
    image: "/images/products/turnkey-facility-solutions.webp",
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
    features: [
      "Integrated layout planning uniting doors, panels, partitions, and utilities",
      "Single-point project management from shop drawings through site handover",
      "Coordinated delivery sequencing to compress on-site installation windows",
      "Complete as-built documentation and quality inspection dossiers",
    ],
    applications: [
      "Greenfield pharmaceutical and biotech manufacturing plants",
      "Cleanroom expansion and brownfield facility retrofits",
      "Multi-zone food, electronics, and automotive production units",
    ],
    compliance: ["GMP & ISO project readiness", "Structured QA/QC documentation", "Single-source accountability"],
  },
];
