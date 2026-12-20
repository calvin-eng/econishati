import { LayoutGrid, Box, BriefcaseBusiness, Info, Mail, MapPin, Phone, Instagram, MessageCircle, Sun, Wind, Leaf, Flame, Zap, type LucideIcon } from "lucide-react";
import { Link } from "@/lib/pages";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/site-config";

const company: [string, string, LucideIcon][] = [
  ["About Us", "/about", Info], ["Solutions", "/solutions", LayoutGrid],
  ["Products", "/products", Box], ["Projects", "/projects", BriefcaseBusiness],
  ["Contact", "/contact#contact-form", MessageCircle],
];
const solutions: [string, string, LucideIcon][] = [
  ["Solar Energy", "solar", Sun], ["Wind Energy", "wind", Wind],
  ["Biomass & Biogas", "biomass", Leaf], ["Geothermal & Thermal", "geothermal", Flame],
  ["Electrical Solutions", "electrical", Zap],
];
const whatsapp = `https://wa.me/${SITE.whatsappNumber}`;
export function Footer() {
  return <footer className="bg-navy text-navy-foreground">
    <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <div className="flex items-center gap-2">
          <img src={IMAGES.logo} alt="" className="h-12 w-11 object-contain" />
          <span className="brand-wordmark footer-wordmark"><strong><span>eco</span>NISHATI</strong><small>INTERNATIONAL LTD</small></span>
        </div>
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">Trusted renewable energy and electrical solutions for homes, businesses and institutions across Tanzania and East Africa.</p>
      </div>
      <div>
        <h4 className="footer-heading">Company</h4>
        <ul className="footer-list">{company.map(([label, path, Icon]) => <li key={label}>
          <Link to={path.split("#")[0]} hash={path.split("#")[1]}><Icon />{label}</Link>
        </li>)}</ul>
      </div>
      <div>
        <h4 className="footer-heading">Solutions</h4>
        <ul className="footer-list">{solutions.map(([label, hash, Icon]) => <li key={label}>
          <Link to="/solutions" hash={hash}><Icon />{label}</Link>
        </li>)}</ul>
      </div>
      <div>
        <h4 className="footer-heading">Contact</h4>
        <ul className="footer-list">
          <li><a href={`tel:${SITE.phoneTel}`}><Phone className="contact-phone" />{SITE.phone}</a></li>
          <li><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle className="contact-whatsapp" />WhatsApp Chat</a></li>
          <li><a href={`mailto:${SITE.email}`}><Mail className="contact-email" />{SITE.email}</a></li>
          <li><span><MapPin className="contact-location" />{SITE.address}</span></li>
        </ul>
        <div className="footer-socials">
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="contact-location"><Instagram /></a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="contact-whatsapp"><MessageCircle /></a>
          <a href={`tel:${SITE.phoneTel}`} aria-label="Call us" className="contact-phone"><Phone /></a>
          <a href={`mailto:${SITE.email}`} aria-label="Email us" className="contact-email"><Mail /></a>
        </div>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/55 md:flex-row">
        <div>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
        <div className="flex items-center gap-2"><img src="/assets/calrix-logo.png" alt="" className="h-6 w-auto object-contain" /> Designed by Calrix Softworks</div>
      </div>
    </div>
  </footer>;
}
