import { createFileRoute, Link } from "@/lib/pages";
import { ArrowRight, CheckCircle2, Flame } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { IMAGES } from "@/lib/images";

export const Route = createFileRoute("/solutions/geothermal")({
  head: () => ({
    meta: [
      { title: "Geothermal & Thermal Energy | Eco-Nishati" },
      {
        name: "description",
        content:
          "Binary cycle, dry steam, flash and double-flash geothermal power plants — engineered for the East African Rift's exceptional geothermal resource.",
      },
      { property: "og:title", content: "Geothermal & Thermal Energy — Eco-Nishati" },
      { property: "og:image", content: IMAGES.geoSite },
    ],
    links: [{ rel: "canonical", href: "/solutions/geothermal" }],
  }),
  component: GeoPage,
});

const PLANTS = [
  {
    id: "binary",
    tag: "BINARY",
    name: "Binary Cycle Systems",
    image: IMAGES.geoBinary,
    body: [
      "Most geothermal areas contain moderate-temperature water below 400 °F. Energy is extracted from these fluids in binary-cycle power plants.",
      "Hot geothermal fluid and a secondary (hence 'binary') fluid with a much lower boiling point than water pass through a heat exchanger. Heat from the geothermal fluid causes the secondary fluid to flash to vapor, which then drives the turbines.",
      "Because this is a closed-loop system, virtually nothing is emitted to the atmosphere. Moderate-temperature water is by far the most common geothermal resource — most geothermal power plants in the future will be binary-cycle plants.",
    ],
    bullets: ["Closed-loop, near-zero emissions", "Works with moderate-temperature resources", "Most common future design"],
  },
  {
    id: "dry-steam",
    tag: "DRY STEAM",
    name: "Direct Dry Steam Systems",
    image: IMAGES.geoDrySteam,
    body: [
      "Steam plants use hydrothermal fluids that are primarily steam. The steam goes directly to a turbine, which drives a generator that produces electricity — eliminating the need to burn fossil fuels (and eliminating the need to transport and store fuels).",
      "This is the oldest type of geothermal power plant, first used at Lardarello in Italy in 1904. The same technology is used today at The Geysers in northern California — the world's largest single source of geothermal electricity. These plants emit only excess steam and very minor amounts of gases.",
    ],
    bullets: ["Oldest, proven geothermal design", "No fuel transport or storage", "Minimal emissions"],
  },
  {
    id: "flash",
    tag: "FLASH",
    name: "Flash Cycle Systems",
    image: IMAGES.geoFlash,
    body: [
      "Hydrothermal fluids above 360 °F (182 °C) can be used in flash plants to make electricity.",
      "Fluid is sprayed into a tank held at much lower pressure than the fluid, causing some of the fluid to rapidly vaporize, or 'flash.' The vapor then drives a turbine, which drives a generator.",
    ],
    bullets: ["High-temperature resources (>182 °C)", "Efficient turbine output", "Mature commercial design"],
  },
  {
    id: "double-flash",
    tag: "DOUBLE FLASH",
    name: "Double Flash Cycle Systems",
    image: IMAGES.geoDoubleFlash,
    body: [
      "If any liquid remains in the first flash tank, it can be flashed again in a second tank — a 'double flash' — to extract even more energy from the same geothermal fluid.",
      "Double-flash plants deliver higher overall efficiency than single-flash designs while drawing on the same well field.",
    ],
    bullets: ["Higher efficiency than single flash", "Same well field, more output", "Best for hottest resources"],
  },
];

function GeoPage() {
  return (
    <>
      <PageHero
        eyebrow="Geothermal & Thermal Energy"
        title="Tapping the heat of the East African Rift"
        description="Heat from the earth can power large utility-scale stations and small pumping systems alike. Geothermal energy is available almost anywhere — from remote deep wells to the dirt in our backyards."
      />

      <section className="section-y">
        <div className="container-x">
          <div className="mb-12 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Flame className="h-3.5 w-3.5" /> Why geothermal
              </div>
              <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">
                Reliable baseload power, day and night
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground md:text-lg">
                More than 8,900 MW of utility-scale geothermal capacity now operates across 24 countries —
                meeting the annual electricity needs of nearly 12 million typical households. Tanzania sits on
                the geologically active East African Rift, one of the most promising geothermal regions in the
                world.
              </p>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-elevated ring-1 ring-border">
              <img
                src={IMAGES.geoSite}
                alt="Geothermal well field with steel pipes"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">
              Types of geothermal power plants
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
              All geothermal plants use steam to turn turbines that run electrical generators. The way that
              steam is produced — directly, by flashing, or via a secondary working fluid — defines the four
              main plant designs below.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PLANTS.map((p) => (
              <article
                key={p.id}
                id={p.id}
                className="flex scroll-mt-24 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="aspect-[16/10] overflow-hidden bg-white">
                  <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-navy px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
                    {p.tag}
                  </div>
                  <h3 className="text-xl font-bold text-navy">{p.name}</h3>
                  <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
                    {p.body.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                  <ul className="mt-5 grid gap-2">
                    {p.bullets.map((b) => (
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
              Talk to our Geothermal Team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
