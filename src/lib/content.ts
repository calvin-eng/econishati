import { IMAGES } from "./images";
import {
  Sun,
  Wind,
  Leaf,
  Zap,
  Flame,
  ShieldCheck,
  Wrench,
  Sparkles,
  Award,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";

export interface Solution {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
  icon: LucideIcon;
  features: string[];
}

export const SOLUTIONS: Solution[] = [
  {
    slug: "solar",
    title: "Solar Energy",
    short: "Monocrystalline, polycrystalline and hybrid PV systems — grid-tied, off-grid and hybrid.",
    description:
      "Complete solar PV — monocrystalline, polycrystalline and hybrid (HIT) panels — engineered into grid-connected, stand-alone grid-tied, off-grid and hybrid systems. We also deliver solar water heating and solar water pumping for homes, farms, institutions and industry.",
    image: IMAGES.solarEnergy,
    icon: Sun,
    features: [
      "Monocrystalline, polycrystalline & hybrid panels",
      "Grid-connected, off-grid & hybrid systems",
      "Solar water heaters",
      "Solar water pumps (surface, submersible, floating)",
    ],
  },
  {
    slug: "wind",
    title: "Wind Energy",
    short: "Horizontal-axis (HAWT) and vertical-axis (VAWT) wind systems for coastal and highland sites.",
    description:
      "From horizontal-axis wind turbines for high-wind sites to vertical-axis turbines for urban and turbulent environments, we deliver feasibility, turbine supply, civil works, electrical integration and grid connection.",
    image: IMAGES.windEnergy,
    icon: Wind,
    features: [
      "Horizontal-Axis Wind Turbines (HAWT)",
      "Vertical-Axis Wind Turbines (VAWT)",
      "Site assessment & feasibility studies",
      "Grid-tied and hybrid integration",
    ],
  },
  {
    slug: "biomass",
    title: "Biomass & Biogas",
    short: "Biomass boilers and stoves plus anaerobic digestion and biogas plants for clean cooking and CHP.",
    description:
      "Turn agricultural residues, livestock waste and organic matter into thermal energy, electricity and clean cooking fuel. From simple household biogas digesters to anaerobic digestion plants supporting combined heat and power.",
    image: IMAGES.biogas,
    icon: Leaf,
    features: [
      "Biomass boilers & stoves",
      "Anaerobic digestion systems",
      "Biogas plants (fixed-dome & floating-drum)",
      "Operations, maintenance & training",
    ],
  },
  {
    slug: "geothermal",
    title: "Geothermal & Thermal Energy",
    short: "Binary cycle, dry steam, flash and double-flash geothermal power plant solutions.",
    description:
      "Geothermal and thermal energy engineering covering moderate-temperature binary-cycle plants, high-temperature dry-steam and flash plants, and double-flash configurations for maximum extraction from hot reservoirs.",
    image: IMAGES.geoSite,
    icon: Flame,
    features: [
      "Binary Cycle systems",
      "Direct Dry Steam systems",
      "Flash Cycle systems",
      "Double Flash Cycle systems",
    ],
  },
  {
    slug: "electrical",
    title: "Electrical Solutions",
    short: "Sockets, switches, distribution equipment and full electrical installation components.",
    description:
      "Full-spectrum electrical engineering and supply — electrical accessories, sockets, switches, distribution equipment, switchgear, cabling, earthing and installation components for residential, commercial and industrial buildings.",
    image: IMAGES.electricalSolutions,
    icon: Zap,
    features: [
      "Electrical accessories, sockets & switches",
      "Distribution boards & switchgear",
      "Cabling, earthing & surge protection",
      "Installation, testing & commissioning",
    ],
  },
];

export interface WhyItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const WHY_ITEMS: WhyItem[] = [
  {
    title: "Quality Equipment",
    description: "Tier-1 panels, inverters and switchgear sourced from trusted global manufacturers.",
    icon: Award,
  },
  {
    title: "Expert Installation",
    description: "Certified engineers and technicians delivering installations built to international standards.",
    icon: Wrench,
  },
  {
    title: "Sustainable Solutions",
    description: "Clean energy systems designed to reduce emissions and operating costs for decades.",
    icon: Sparkles,
  },
  {
    title: "Reliable Support",
    description: "Proactive monitoring, scheduled maintenance and responsive technical assistance.",
    icon: ShieldCheck,
  },
  {
    title: "Local Expertise",
    description: "Deep knowledge of Tanzanian regulations, terrain and energy infrastructure.",
    icon: HeartHandshake,
  },
];

export interface Project {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Industrial" | "Institutional" | "Rural Electrification";
  description: string;
  image: string;
}

export const PROJECTS: Project[] = [
  {
    id: "p-01",
    title: "Residential Rooftop Solar — Dar es Salaam",
    category: "Residential",
    description:
      "Grid-tied rooftop PV system with battery backup for a family home, offsetting daytime load and providing resilience during outages.",
    image: IMAGES.projectResidential,
  },
  {
    id: "p-02",
    title: "Commercial Solar Carport & Rooftop",
    category: "Commercial",
    description:
      "Hybrid commercial installation combining rooftop arrays and shaded parking canopies for a retail facility.",
    image: IMAGES.projectCommercial,
  },
  {
    id: "p-03",
    title: "Industrial PV Plant — Manufacturing",
    category: "Industrial",
    description:
      "Industrial PV array supporting daytime production load and reducing diesel generator dependency.",
    image: IMAGES.projectIndustrial,
  },
  {
    id: "p-04",
    title: "Rural Mini-Grid Electrification",
    category: "Rural Electrification",
    description:
      "Solar mini-grid delivering reliable electricity to a previously off-grid rural community in northern Tanzania.",
    image: IMAGES.projectRural,
  },
  {
    id: "p-05",
    title: "Institutional Solar — School Complex",
    category: "Institutional",
    description:
      "Rooftop solar with battery storage powering classrooms, IT labs and water pumping for an educational campus.",
    image: IMAGES.solarEnergy,
  },
  {
    id: "p-06",
    title: "Industrial Electrical Distribution Upgrade",
    category: "Industrial",
    description:
      "Switchgear modernisation, MV/LV distribution upgrade and energy monitoring across a multi-building industrial site.",
    image: IMAGES.electricalSolutions,
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Residential",
  "Commercial",
  "Industrial",
  "Institutional",
  "Rural Electrification",
] as const;

export type ProductCategory =
  | "Solar Panels"
  | "Solar Systems"
  | "Solar Water"
  | "Wind Turbines"
  | "Biomass & Biogas"
  | "Geothermal"
  | "Electrical Accessories";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
}

export const PRODUCTS: Product[] = [
  // Solar Panels
  {
    id: "panel-mono",
    name: "Monocrystalline Panels (MONO)",
    category: "Solar Panels",
    description:
      "High-efficiency panels cut from pure drawn silicon bars — uniform black appearance, best performance in direct sunlight.",
    image: IMAGES.solarPanelMono,
  },
  {
    id: "panel-poly",
    name: "Polycrystalline Panels (POLY)",
    category: "Solar Panels",
    description:
      "Multi-crystalline modules well suited to African conditions, performing well across varying light angles and low-light hours.",
    image: IMAGES.solarPanelPoly,
  },
  {
    id: "panel-hybrid",
    name: "Hybrid Panels (HIT)",
    category: "Solar Panels",
    description:
      "Premium HIT modules with an amorphous solar film layer for the highest efficiency and best low-light performance.",
    image: IMAGES.solarPanelHit,
  },

  // Solar Systems
  {
    id: "sys-grid",
    name: "Grid-Connected Systems",
    category: "Solar Systems",
    description:
      "Daytime solar offset with surplus exported to the utility grid — meets all utility interconnection requirements.",
    image: IMAGES.systemGridConnected,
  },
  {
    id: "sys-grid-tied",
    name: "Stand-Alone Grid-Tied Systems",
    category: "Solar Systems",
    description:
      "Grid-connected systems with battery storage that keep critical loads running during grid outages.",
    image: IMAGES.systemGridTiedBackup,
  },
  {
    id: "sys-off-grid",
    name: "Off-Grid Systems",
    category: "Solar Systems",
    description:
      "Fully autonomous solar systems for sites without utility access — ideal for water pumps, telecom and rural homes.",
    image: IMAGES.systemOffGrid,
  },
  {
    id: "sys-hybrid",
    name: "Hybrid Solar Systems",
    category: "Solar Systems",
    description:
      "PV combined with battery storage and wind or diesel back-up for the most demanding off-grid loads.",
    image: IMAGES.systemHybrid,
  },

  // Solar Water
  {
    id: "swh",
    name: "Solar Water Heaters",
    category: "Solar Water",
    description:
      "Thermosiphon and pressurised solar hot-water systems for residential, hospitality and institutional use.",
    image: IMAGES.solarWaterHeater,
  },
  {
    id: "swp",
    name: "Solar Water Pumps",
    category: "Solar Water",
    description:
      "Submersible, surface and floating solar pumps for irrigation, livestock and rural water supply.",
    image: IMAGES.solarWaterPump,
  },

  // Wind
  {
    id: "wind-hawt",
    name: "Horizontal-Axis Wind Turbines (HAWT)",
    category: "Wind Turbines",
    description:
      "Conventional propeller-type turbines for sites with strong, consistent prevailing wind.",
    image: IMAGES.windHawt,
  },
  {
    id: "wind-vawt",
    name: "Vertical-Axis Wind Turbines (VAWT)",
    category: "Wind Turbines",
    description:
      "Compact turbines that capture wind from any direction — well suited to rooftops and turbulent sites.",
    image: IMAGES.windVawt,
  },

  // Biomass & Biogas
  {
    id: "bio-boiler",
    name: "Biomass Boilers",
    category: "Biomass & Biogas",
    description:
      "Combustion boilers producing heat or hot water for industrial process, district heating or hospitality.",
    image: IMAGES.biomassBoiler,
  },
  {
    id: "bio-stove",
    name: "Biomass Stoves",
    category: "Biomass & Biogas",
    description:
      "Clean-burning stoves for households and small institutions — efficient use of locally available fuel.",
    image: IMAGES.biomassStove,
  },
  {
    id: "bio-anaerobic",
    name: "Anaerobic Digestion Systems",
    category: "Biomass & Biogas",
    description:
      "Convert high-moisture organic waste into methane-rich biogas for cooking, heat or electricity.",
    image: IMAGES.biomassDigester,
  },
  {
    id: "bio-plant",
    name: "Biogas Plants",
    category: "Biomass & Biogas",
    description:
      "Fixed-dome and floating-drum biogas plants for farms, abattoirs and food-processing facilities.",
    image: IMAGES.biomassBiogas,
  },

  // Geothermal
  {
    id: "geo-binary",
    name: "Binary Cycle Systems",
    category: "Geothermal",
    description:
      "Closed-loop plants using moderate-temperature geothermal fluid through a secondary working fluid.",
    image: IMAGES.geoBinary,
  },
  {
    id: "geo-dry",
    name: "Direct Dry Steam Systems",
    category: "Geothermal",
    description:
      "Plants using dry steam from below ground directly through the turbine — the oldest geothermal technology.",
    image: IMAGES.geoDrySteam,
  },
  {
    id: "geo-flash",
    name: "Flash Cycle Systems",
    category: "Geothermal",
    description:
      "High-temperature hydrothermal fluid flashed to vapour to drive the turbine.",
    image: IMAGES.geoFlash,
  },
  {
    id: "geo-double",
    name: "Double Flash Cycle Systems",
    category: "Geothermal",
    description:
      "Two-stage flash plants extracting additional energy from the remaining liquid for higher output.",
    image: IMAGES.geoDoubleFlash,
  },

  // Electrical
  {
    id: "elec-sockets",
    name: "Sockets",
    category: "Electrical Accessories",
    description:
      "Residential, commercial and industrial socket outlets including weatherproof and IP-rated variants.",
    image: IMAGES.elecSockets,
  },
  {
    id: "elec-switches",
    name: "Switches",
    category: "Electrical Accessories",
    description:
      "Single, multi-gang, dimmer, two-way and industrial isolator switches for every installation type.",
    image: IMAGES.elecSwitches,
  },
  {
    id: "elec-dist",
    name: "Distribution Equipment",
    category: "Electrical Accessories",
    description:
      "Distribution boards, MCBs, RCDs, surge protection and metering for residential and commercial use.",
    image: IMAGES.elecDistribution,
  },
  {
    id: "elec-install",
    name: "Installation Components",
    category: "Electrical Accessories",
    description:
      "Cabling, conduits, junction boxes, earthing kits and lightning protection accessories.",
    image: IMAGES.elecAccessories,
  },
];

export const PRODUCT_CATEGORIES = [
  "All",
  "Solar Panels",
  "Solar Systems",
  "Solar Water",
  "Wind Turbines",
  "Biomass & Biogas",
  "Geothermal",
  "Electrical Accessories",
] as const;
