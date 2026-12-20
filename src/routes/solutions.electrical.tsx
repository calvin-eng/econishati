import { createFileRoute, Link } from "@/lib/pages";
import { ArrowRight, CheckCircle2, Zap } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { IMAGES } from "@/lib/images";

export const Route = createFileRoute("/solutions/electrical")({
  head: () => ({
    meta: [
      { title: "Electrical Solutions — Accessories, Sockets & Distribution | Eco-Nishati" },
      {
        name: "description",
        content:
          "Full-spectrum electrical engineering: sockets, switches, cables, distribution boards, installation components and certified electrician services across Tanzania.",
      },
      { property: "og:title", content: "Electrical Solutions — Eco-Nishati" },
      { property: "og:image", content: IMAGES.elecDistribution },
    ],
    links: [{ rel: "canonical", href: "/solutions/electrical" }],
  }),
  component: ElectricalPage,
});

const CATS = [
  {
    id: "accessories",
    tag: "ACCESSORIES",
    name: "Electrical Accessories",
    image: IMAGES.elecAccessories,
    body: "Doorbells, extension leads, batteries, chargers, meters and detectors — the everyday accessories that keep a property safe and connected. We stock a curated range of trusted brands.",
    bullets: ["Cables, conduits & trunking", "Batteries & chargers", "Meters & safety detectors"],
  },
  {
    id: "sockets",
    tag: "SOCKETS",
    name: "Sockets",
    image: IMAGES.elecSockets,
    body: "Plug sockets in many designs and styles — single, double and multi-gang, with USB, smart and weatherproof options for indoor and outdoor use.",
    bullets: ["BS 1363 UK 3-pin standard", "USB & smart variants", "IP-rated outdoor models"],
  },
  {
    id: "switches",
    tag: "SWITCHES",
    name: "Switches",
    image: IMAGES.elecSwitches,
    body: "Light switches, dimmers, key-card switches and intermediate switches in clean modern finishes — selected for durability and reliable contact life.",
    bullets: ["Single & multi-gang", "Dimmer & smart options", "Premium polymer finishes"],
  },
  {
    id: "distribution",
    tag: "DISTRIBUTION",
    name: "Distribution Equipment",
    image: IMAGES.elecDistribution,
    body: "Distribution boards (DBs), MCBs, RCDs/RCBOs, isolators, contactors and surge protection — sized and configured to meet the load profile of your home, office, workshop or institution.",
    bullets: ["MCBs, RCDs, RCBOs & SPDs", "Single- & three-phase boards", "Surge & lightning protection"],
  },
  {
    id: "installation",
    tag: "INSTALLATION",
    name: "Installation Components & Services",
    image: IMAGES.elecInstaller,
    body: "Conduits, junction boxes, terminations, lugs, glands, earthing and bonding — supplied and installed by certified electricians. From rough-in wiring to final commissioning and testing.",
    bullets: ["Certified installation crews", "Earthing & bonding", "Testing & commissioning"],
  },
];

function ElectricalPage() {
  return (
    <>
      <PageHero
        eyebrow="Electrical Solutions"
        title="Full-spectrum electrical engineering & installation"
        description="It's almost impossible to picture a home or business without electricity. We supply the accessories, sockets, switches and distribution equipment — and our certified electricians install and commission it all safely."
      />

      <section className="section-y">
        <div className="container-x">
          <div className="mb-12 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Zap className="h-3.5 w-3.5" /> What we supply & install
            </div>
            <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">
              Everything between the meter and the load
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground md:text-lg">
              From the consumer unit through every circuit to the final socket — we supply quality-rated
              electrical materials and install them to Tanzanian and international wiring standards.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {CATS.map((c) => (
              <article
                key={c.id}
                id={c.id}
                className="flex scroll-mt-24 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="aspect-[16/10] overflow-hidden bg-surface">
                  <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-navy px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
                    {c.tag}
                  </div>
                  <h3 className="text-xl font-bold text-navy">{c.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{c.body}</p>
                  <ul className="mt-5 grid gap-2">
                    {c.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:translate-y-[-1px] hover:shadow-elevated"
            >
              Request an Electrical Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
