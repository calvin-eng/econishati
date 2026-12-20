import { Award, Battery, Box, Cpu, Flame, Grid2X2, Mail, MapPin, MessageCircle, Phone, Plug, ShieldCheck, Sun, TrendingUp, Wind, Leaf, Zap, type LucideIcon } from "lucide-react";
import { SITE } from "@/lib/site-config";
import { LiveEnergyPoster } from "./LiveEnergyPoster";

type Tile = { label: string; detail?: string; icon: LucideIcon; color: string; href?: string };
type Panel = { eyebrow: string; badge: string; title: string; subtitle: string; icon: LucideIcon; color: string; tiles: Tile[] };
const panels: Record<string, Panel> = {
  Solutions: {
    eyebrow: "5 practice areas", badge: "End-to-end engineering", title: "Complete Solutions",
    subtitle: "From feasibility to long-term support", icon: Grid2X2, color: "green",
    tiles: [
      { label: "Solar", icon: Sun, color: "orange" }, { label: "Wind", icon: Wind, color: "blue" },
      { label: "Biomass", icon: Leaf, color: "green" }, { label: "Geothermal", icon: Flame, color: "red" },
      { label: "Electrical", icon: Plug, color: "gold" },
    ],
  },
  Contact: {
    eyebrow: "We're online", badge: "Talk to an engineer", title: "Multiple ways to reach us",
    subtitle: "Phone · WhatsApp · Email · On-site", icon: MessageCircle, color: "green",
    tiles: [
      { label: "Call us", detail: "Mon – Sat", icon: Phone, color: "green", href: `tel:${SITE.phoneTel}` },
      { label: "WhatsApp", detail: "Instant chat", icon: MessageCircle, color: "lime", href: `https://wa.me/${SITE.whatsappNumber}` },
      { label: "Email", detail: "Replies in 1 day", icon: Mail, color: "blue", href: `mailto:${SITE.email}` },
      { label: "Visit", detail: "Mwenge, Dar", icon: MapPin, color: "pink", href: "#contact-form" },
    ],
  },
  Products: {
    eyebrow: "Tier-1 catalogue", badge: "Premium equipment", title: "Engineered to last",
    subtitle: "Full warranty · Local support", icon: ShieldCheck, color: "blue",
    tiles: [
      { label: "PV Panels", detail: "Mono / Poly", icon: Sun, color: "gold" },
      { label: "Inverters", detail: "Hybrid / Grid-tie", icon: Cpu, color: "blue" },
      { label: "Batteries", detail: "Lithium / Gel", icon: Battery, color: "green" },
      { label: "Accessories", detail: "MPPT / BOS", icon: Box, color: "orange" },
    ],
  },
  "About Us": {
    eyebrow: "Our impact", badge: "Engineered for East Africa", title: "A decade of clean power",
    subtitle: "Trusted by homes, businesses & institutions", icon: Award, color: "green",
    tiles: [
      { label: "100%", detail: "Renewable", icon: Sun, color: "gold" },
      { label: "1,200+", detail: "kW installed", icon: TrendingUp, color: "green" },
      { label: "10+", detail: "Years of service", icon: Award, color: "blue" },
      { label: "50+", detail: "Projects delivered", icon: Zap, color: "orange" },
    ],
  },
};
const projectBars = [["Residential", 82], ["Commercial", 68], ["Industrial", 54], ["Institutional", 47], ["Rural Electrification", 73]] as const;

export function HeroPanel({ kind }: { kind: string }) {
  if (kind === "Projects") return <div className="inner-panel" title="Figures shown in the original preview">
    <div className="panel-badge"><span className="poster-eyebrow"><i /> Portfolio</span><strong>350+ <small>projects</small></strong></div>
    <div className="poster-symbol symbol-orange"><TrendingUp size={28} /></div>
    <h3>Delivered across East Africa</h3><p className="poster-subtitle">From single rooftops to mini-grids</p>
    <div className="project-bars">{projectBars.map(([label, value], i) => <div key={label}>
      <div><span>{label}</span><span>{value}%</span></div>
      <div className={`bar bar-${i}`}><span style={{ width: `${value}%` }} /></div>
    </div>)}</div>
  </div>;
  const panel = panels[kind];
  if (!panel) return <LiveEnergyPoster />;
  const Icon = panel.icon;
  return <div className="inner-panel" title={kind === "About Us" ? "Figures shown in the original preview" : undefined}>
    <div className="panel-badge"><span className="poster-eyebrow"><i /> {panel.eyebrow}</span><strong>{panel.badge}</strong></div>
    <div className={`poster-symbol symbol-${panel.color}`}><Icon size={28} /></div>
    <h3>{panel.title}</h3><p className="poster-subtitle">{panel.subtitle}</p>
    <div className={`panel-tiles ${kind === "Solutions" ? "compact-tiles" : ""}`}>
      {panel.tiles.map(({ label, detail, icon: TileIcon, color, href }) => {
        const content = <><TileIcon className={`tile-icon icon-${color}`} size={20} /><span><strong>{label}</strong>{detail && <small>{detail}</small>}</span></>;
        return href ? <a className="panel-tile" href={href} key={label}>{content}</a> : <div className="panel-tile" key={label}>{content}</div>;
      })}
      {kind === "Solutions" && <div className="panel-tile tile-extra">+ Storage & Hybrid</div>}
    </div>
  </div>;
}
