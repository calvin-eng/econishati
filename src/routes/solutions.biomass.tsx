import { createFileRoute, Link } from "@/lib/pages";
import { ArrowRight, CheckCircle2, Leaf } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { IMAGES } from "@/lib/images";

export const Route = createFileRoute("/solutions/biomass")({
  head: () => ({
    meta: [
      { title: "Biomass & Biogas — Boilers, Stoves & Digesters | Eco-Nishati" },
      {
        name: "description",
        content:
          "Biomass boilers, clean cookstoves, anaerobic digesters and household biogas systems engineered for Tanzanian farms, homes and institutions.",
      },
      { property: "og:title", content: "Biomass & Biogas — Eco-Nishati" },
      { property: "og:image", content: IMAGES.biomassDigester },
    ],
    links: [{ rel: "canonical", href: "/solutions/biomass" }],
  }),
  component: BiomassPage,
});

const SYSTEMS = [
  {
    id: "boilers",
    tag: "BOILER",
    name: "Biomass Boilers",
    image: IMAGES.biomassBoiler,
    body: [
      "Combustion boilers heat water (or another fluid) using biomass fuels — pellets, chips or briquettes — and can range from simple domestic units of a few kW up to highly sophisticated boilers capable of heating an entire housing development via a district heating scheme, with outputs of a megawatt or more.",
      "Modern biomass boilers achieve high efficiencies with low particulate emissions and integrate cleanly with solar thermal and hot-water storage systems.",
    ],
    bullets: ["From a few kW to MW output", "Industrial & district heating", "Pellet, chip or briquette fuels"],
  },
  {
    id: "stoves",
    tag: "STOVE",
    name: "Biomass Stoves",
    image: IMAGES.biomassStove,
    body: [
      "Combustion stoves provide heat directly to the room — anything from very simple box stoves of a few kW output to higher-efficiency rocket stoves and pellet cookers designed to dramatically reduce indoor smoke and fuel use.",
      "Clean cookstoves are a high-impact way to cut household firewood use, reduce indoor air pollution and protect Tanzanian forests.",
    ],
    bullets: ["High thermal efficiency", "Reduced indoor smoke", "Lower wood/charcoal consumption"],
  },
  {
    id: "anaerobic",
    tag: "DIGESTER",
    name: "Anaerobic Digestion Systems",
    image: IMAGES.biomassDigester,
    body: [
      "Forms of biomass with a high moisture content — like animal slurry, food waste and crop residues — are less well suited to combustion but ideal for anaerobic digestion. This biological process produces a biogas of predominantly methane (CH₄) and CO₂.",
      "The biogas can be burned for heat, used to power an internal combustion engine for combined heat and power (CHP), or purified (upgraded), compressed and used for conventional natural gas applications including transport. The digestate left behind is an excellent organic fertilizer.",
    ],
    bullets: ["Fixed-dome and floating-drum designs", "CHP-ready biogas output", "Organic fertilizer co-product"],
  },
  {
    id: "biogas",
    tag: "HOUSEHOLD",
    name: "Household Biogas Systems",
    image: IMAGES.biomassBiogas,
    body: [
      "Prefabricated household biogas systems convert kitchen waste, cattle dung and other organic material into clean cooking gas — replacing firewood and charcoal at the family level. Units are quick to install and operate without electricity.",
      "Maintaining a closed carbon cycle: biomass takes CO₂ out of the atmosphere as it grows and returns it as it is burned, so well-managed biogas adds no net CO₂ to the atmosphere.",
    ],
    bullets: ["Replaces firewood & charcoal", "Cuts cooking costs", "Fast installation, low maintenance"],
  },
];

function BiomassPage() {
  return (
    <>
      <PageHero
        eyebrow="Biomass & Biogas"
        title="Turning organic waste into clean, reliable energy"
        description="Biomass is biological material from living or recently living organisms. Properly managed, it gives a closed carbon cycle with no net increase in atmospheric CO₂ — and powers boilers, stoves, digesters and household biogas systems."
      />

      <section className="section-y">
        <div className="container-x">
          <div className="mb-12 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Leaf className="h-3.5 w-3.5" /> Categories of biomass
            </div>
            <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">
              Five sources of feedstock
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground md:text-lg">
              Virgin wood from forestry and arboriculture; energy crops grown specifically for fuel;
              agricultural residues from harvesting and processing; food waste from manufacture, preparation
              and post-consumer streams; and industrial waste and co-products from manufacturing.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {SYSTEMS.map((s) => (
              <article
                key={s.id}
                id={s.id}
                className="flex scroll-mt-24 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={s.image} alt={s.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-navy px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
                    {s.tag}
                  </div>
                  <h3 className="text-xl font-bold text-navy">{s.name}</h3>
                  <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
                    {s.body.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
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
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:translate-y-[-1px] hover:shadow-elevated"
            >
              Request a Biomass Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
