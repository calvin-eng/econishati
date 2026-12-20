import { useEffect, useState } from "react";
import { Link } from "@/lib/pages";
import { IMAGES } from "@/lib/images";

const nav = [
  ["/", "Home"], ["/about", "About"], ["/solutions", "Solutions"],
  ["/products", "Products"], ["/projects", "Projects"], ["/contact", "Contact"],
];
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header className={`site-header fixed inset-x-0 top-0 z-50 ${scrolled ? "is-scrolled" : ""}`}>
    <div className="header-row container-x flex h-16 items-center justify-between gap-4 md:h-20">
      <a href="/" className="header-brand flex shrink-0 items-center gap-2" aria-label="Eco-Nishati home">
        <img src={IMAGES.logo} alt="" className="h-11 w-10 object-contain md:h-14 md:w-12" />
        <span className="brand-wordmark"><strong><span>eco</span>NISHATI</strong><small>INTERNATIONAL LTD</small></span>
      </a>
      <nav aria-label="Main navigation" className="main-nav flex items-center gap-1">
        {nav.map(([to, label]) => <Link key={to} to={to} className="nav-link">{label}</Link>)}
      </nav>
      <Link to="/contact" hash="contact-form" className="quote-link inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white">Get a Quote</Link>
    </div>
    <div className="brand-strip" aria-hidden="true">
      <div className="brand-strip-track">{[0, 1].map(i => <span key={i}>CLEAN ENERGY FOR SUSTAINABLE LIFE <b>✦</b> SOLAR • WIND • BIOMASS • GEOTHERMAL <b>✦</b> ENGINEERED FOR RELIABILITY <b>✦</b> POWERING TANZANIA & EAST AFRICA <b>✦</b></span>)}</div>
    </div>
  </header>;
}
