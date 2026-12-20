import { createFileRoute, Link } from "@/lib/pages";
import { ArrowRight, CheckCircle2, Sun, Zap, Battery, Droplets } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { IMAGES } from "@/lib/images";

export const Route = createFileRoute("/solutions/solar")({
  head: () => ({
    meta: [
      { title: "Solar Energy — Panels & Systems | Eco-Nishati" },
      {
        name: "description",
        content:
          "Monocrystalline, polycrystalline and hybrid HIT solar panels with grid-connected, stand-alone grid-tied, off-grid and hybrid solar systems engineered for Tanzania.",
      },
      { property: "og:title", content: "Solar Energy Solutions — Eco-Nishati" },
      {
        property: "og:description",
        content:
          "Complete solar PV: panel types, system architectures, solar water heaters and solar water pumps.",
      },
      { property: "og:url", content: "/solutions/solar" },
      { property: "og:image", content: IMAGES.solarPanelHit },
      { name: "twitter:image", content: IMAGES.solarPanelHit },
    ],
    links: [{ rel: "canonical", href: "/solutions/solar" }],
  }),
  component: SolarPage,
});

interface Panel {
  id: string;
  name: string;
  tag: string;
  image: string;
  body: string[];
}

const PANELS: Panel[] = [
  {
    id: "mono",
    name: "Monocrystalline Panels",
    tag: "MONO",
    image: IMAGES.solarPanelMono,
    body: [
      "Cells in monocrystalline panels are slices cut from pure drawn crystalline silicon bars. The entire cell is aligned in one direction — when sunlight hits the panel at the correct angle, they are extremely efficient. Mono panels work best in bright direct sunshine and have a uniform black appearance because they absorb most of the light.",
      "Pure cells are octagonal, so there is unused space in the corners when many cells are assembled into a module. Mono panels are slightly smaller than poly panels for the same power — only really noticeable on industrial-scale installations where higher overall power per square metre matters.",
      "The cost of producing pure silicon wafers is a little higher than polycrystalline, but in today's market there is not much difference in price.",
    ],
  },
  {
    id: "poly",
    name: "Polycrystalline / Multicrystalline Panels",
    tag: "POLY",
    image: IMAGES.solarPanelPoly,
    body: [
      "Polycrystalline panels are made from silicon offcuts moulded into blocks, creating cells from many small crystals. Because the individual crystals are not perfectly aligned there are slight losses at the joints, so they are not quite as efficient as mono panels.",
      "That mis-alignment can actually help in real conditions — the cells work better from light at all angles and in low-light hours. For the African environment the difference in real-world yield is marginal. The appearance is more blue and slightly reflective due to the random crystal arrangement.",
      "Cells are cut into rectangles, so there is very little wasted space on the panel and you do not see the small diamonds typical of mono or hybrid panels. The overall size and cost is very similar to monocrystalline.",
    ],
  },
  {
    id: "hit",
    name: "Hybrid Panels — HIT",
    tag: "HIT",
    image: IMAGES.solarPanelHit,
    body: [
      "The HIT module has a thin layer of amorphous solar film behind monocrystalline cells. That extra amorphous layer extracts even more energy from available sunlight, especially in low-light conditions — these are the most efficient panels available and take up the least space on your roof.",
      "Unless you have a very small roof and need to extract the maximum amount of energy from it, HIT panels are not the most cost-effective choice. They are significantly more expensive than mono or polycrystalline panels and the increase in energy produced does not always justify the additional cost.",
      "We recommend HIT only when roof space is constrained — otherwise standard crystalline panels deliver the same energy for less.",
    ],
  },
  {
    id: "black",
    name: "Black Frames & Black-Backed Panels",
    tag: "ALL-BLACK",
    image: IMAGES.solarPanelBlack,
    body: [
      "Across the African market many clients now request completely black panels — not just with black frames but also with a black backing behind the cells instead of traditional white. They give a much cleaner appearance, particularly on slate roofs or traditional dark-tiled cottages.",
      "The trade-off is that black absorbs more light and heat from the sun, so you do not get the bonus of light reflected back onto the cells from a white backing. Panels with black backing also run hotter — and like most electrical equipment, solar cells are more efficient when cooler. So all-black panels typically perform slightly below equivalent panels with white backing.",
      "If aesthetics matter, we recommend a compromise: a black anodised outer frame with a standard white backing sheet — preserving cooler operation while still looking premium.",
    ],
  },
];

interface SystemType {
  id: string;
  name: string;
  icon: typeof Sun;
  image: string;
  body: string;
  bullets: string[];
}

const SYSTEMS: SystemType[] = [
  {
    id: "grid-connected",
    name: "Grid-Connected Systems",
    icon: Zap,
    image: IMAGES.systemGridConnected,
    body: "In grid-connected (or grid-tied) systems, solar energy is used during the day by the system owner. At night the owner draws on the established electricity grid. The benefit is that the solar system does not need to be sized for peak loads — overages are drawn from the grid. In many cases surplus energy generated during the day is exported back to the grid. Grid-connected inverters must meet utility interconnection requirements: low harmonic distortion, stable voltage and current waveforms, and automatic shutdown on grid failure.",
    bullets: [
      "Daytime offset + night-time grid supply",
      "Surplus export to utility grid",
      "Anti-islanding & grid-code compliance",
      "Ideal for residential and commercial sites with reliable mains",
    ],
  },
  {
    id: "grid-tied-backup",
    name: "Stand-Alone Grid-Tied Systems",
    icon: Battery,
    image: IMAGES.systemGridTiedBackup,
    body: "Stand-alone grid-tied systems are the same as grid-connected systems but with battery storage added so power can keep flowing even when the utility grid fails. They are ideal for residential and business premises that require uninterrupted power — banks, clinics, ICT facilities, hospitality.",
    bullets: [
      "Continuous power through utility outages",
      "Hybrid inverter + battery bank architecture",
      "Critical-load circuits kept live automatically",
      "Best for sites with frequent or extended outages",
    ],
  },
  {
    id: "off-grid",
    name: "Off-Grid Systems",
    icon: Sun,
    image: IMAGES.systemOffGrid,
    body: "Off-grid systems are not connected to the electricity grid. Output is entirely dependent on the intensity of the sun — the more intense the exposure, the greater the output. Generated electricity is used immediately, so the system must function on direct current and variable power output. Off-grid systems are commonly used for water pumps, greenhouse ventilation, telecom sites and rural homes. Specialised solar water pumps are designed for submersible use in boreholes or to float on open water.",
    bullets: [
      "Fully autonomous — no utility connection required",
      "PV array + charge controller + battery bank",
      "Perfect for rural, agricultural and telecom sites",
      "Solar water pumping for irrigation and livestock",
    ],
  },
  {
    id: "hybrid",
    name: "Stand-Alone Off-Grid Hybrid Systems",
    icon: Sun,
    image: IMAGES.systemHybrid,
    body: "To meet the largest power requirements in an off-grid location, the PV system can be combined with a small wind turbine and/or diesel back-up generator. This means the PV system no longer has to be sized for worst-case sunlight conditions. The wind turbine generator can also be used during the sunniest part of the year to reduce fuel and maintenance costs.",
    bullets: [
      "Solar + wind + optional diesel back-up",
      "Smaller PV array required for the same reliability",
      "Lower fuel & maintenance over the lifecycle",
      "Best for industrial off-grid loads and mini-grids",
    ],
  },
];

function SolarPage() {
  return (
    <>
      <PageHero
        eyebrow="Solar Energy"
        title="Solar PV — panels, systems and water solutions"
        description="The full Eco-Nishati solar portfolio: panel technologies, electrical connection architectures, solar water heating and solar water pumping — engineered for Tanzanian conditions."
      />

      {/* Quick nav */}
      <section className="border-b border-border bg-surface">
        <div className="container-x flex flex-wrap gap-2 py-4">
          {[
            { href: "#panels", label: "Panel Types" },
            { href: "#systems", label: "Connection Systems" },
            { href: "#water", label: "Solar Water" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy ring-1 ring-border hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </div>
      </section>

      {/* Panel Types */}
      <section id="panels" className="section-y scroll-mt-24">
        <div className="container-x">
          <div className="mb-12 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Sun className="h-3.5 w-3.5" /> Types of Solar Panels
            </div>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-navy md:text-4xl">
              Choosing the right panel technology
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground md:text-lg">
              Every site is different. Roof area, budget, ambient temperature and aesthetic preference all
              influence which panel technology delivers the best return.
            </p>
          </div>

          <div className="flex flex-col gap-16">
            {PANELS.map((p, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={p.id}
                  id={p.id}
                  className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-14"
                >
                  <div className={reverse ? "lg:order-2" : ""}>
                    <div className="overflow-hidden rounded-3xl shadow-elevated ring-1 ring-border">
                      <img
                        src={p.image}
                        alt={p.name}
                        loading="lazy"
                        width={1280}
                        height={960}
                        className="aspect-[4/3] h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className={reverse ? "lg:order-1" : ""}>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-navy px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
                      {p.tag}
                    </div>
                    <h3 className="text-balance text-2xl font-bold text-navy md:text-3xl">{p.name}</h3>
                    <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
                      {p.body.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Connection Systems */}
      <section id="systems" className="section-y scroll-mt-24 bg-surface">
        <div className="container-x">
          <div className="mb-12 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Zap className="h-3.5 w-3.5" /> Solar Electrical Connection Systems
            </div>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-navy md:text-4xl">
              Four ways to wire your solar system
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground md:text-lg">
              The right architecture depends on how reliable your grid is, whether you need backup, and how
              autonomous you want the site to be.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {SYSTEMS.map((s) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.id}
                  id={s.id}
                  className="flex scroll-mt-24 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-elevated"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.name}
                      loading="lazy"
                      width={1280}
                      height={800}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-xl font-bold text-navy">{s.name}</h3>
                    </div>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{s.body}</p>
                    <ul className="mt-5 grid gap-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-foreground">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solar Water */}
      <section id="water" className="section-y scroll-mt-24">
        <div className="container-x">
          <div className="mb-12 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Droplets className="h-3.5 w-3.5" /> Solar Water Solutions
            </div>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-navy md:text-4xl">
              Hot water and water pumping — powered by the sun
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="overflow-hidden rounded-3xl bg-white ring-1 ring-border">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={IMAGES.solarWaterHeater}
                  alt="Solar Water Heater"
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy">Solar Water Heaters</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Pressurised evacuated-tube and thermosiphon solar hot-water systems available in 120, 150
                  and 200 litre tank sizes — suitable for residential, hospitality and institutional use.
                </p>
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl bg-white ring-1 ring-border">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={IMAGES.solarWaterPump}
                  alt="Solar Water Pump"
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy">Solar Water Pumps</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Submersible borehole pumps, surface pumps and floating pumps for irrigation, livestock and
                  rural water supply — designed to run directly from PV without batteries.
                </p>
              </div>
            </article>
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:translate-y-[-1px] hover:shadow-elevated"
            >
              Request a Solar Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
