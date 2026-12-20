import { createFileRoute, Link } from "@/lib/pages";
import { ArrowRight, CheckCircle2, Wind } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { IMAGES } from "@/lib/images";

export const Route = createFileRoute("/solutions/wind")({
  head: () => ({
    meta: [
      { title: "Wind Energy — HAWT & VAWT Turbines | Eco-Nishati" },
      {
        name: "description",
        content:
          "Horizontal Axis (HAWT) and Vertical Axis (VAWT) wind turbines for residential, commercial and off-grid hybrid systems across Tanzania.",
      },
      { property: "og:title", content: "Wind Energy Solutions — Eco-Nishati" },
      { property: "og:image", content: IMAGES.windInstaller },
    ],
    links: [{ rel: "canonical", href: "/solutions/wind" }],
  }),
  component: WindPage,
});

const TURBINES = [
  {
    id: "hawt",
    tag: "HAWT",
    name: "Horizontal Axis Wind Turbines (HAWT)",
    image: IMAGES.windHawt,
    body: [
      "Horizontal axis wind turbines — often called HAWT — are the most common style most people picture when they think of a wind turbine. A HAWT has a similar design to a traditional windmill, with blades that look like a propeller spinning on a horizontal axis.",
      "Horizontal axis wind turbines have the main rotor shaft and electrical generator at the top of a tower, and they must be pointed into the wind. Small turbines are pointed by a simple wind vane placed square with the rotor blades, while large turbines use a wind sensor coupled with a servo motor that turns the turbine into the wind.",
      "Most large wind turbines have a gearbox which turns the slow rotation of the rotor into a faster rotation that is more suitable to drive an electrical generator.",
    ],
    bullets: [
      "Best output for a given rotor size",
      "Proven, mature technology",
      "Ideal for open sites with steady wind",
      "Available from rooftop kW to utility-scale MW",
    ],
  },
  {
    id: "vawt",
    tag: "VAWT",
    name: "Vertical Axis Wind Turbines (VAWT)",
    image: IMAGES.windVawt,
    body: [
      "Vertical axis wind turbines — shortened to VAWT — have the main rotor shaft arranged vertically. The main advantage is that the wind turbine does not need to be pointed into the wind. This is a major benefit on sites where wind direction is highly variable or has turbulent winds.",
      "With a vertical axis, the generator and other primary components can be placed near the ground, so the tower does not need to support them — this also makes maintenance easier. The main drawback of a VAWT is that it generally creates drag when rotating into the wind.",
      "It is difficult to mount vertical-axis turbines on towers, so they are often installed nearer to the base on which they rest — such as the ground or a building rooftop. The wind speed is slower at a lower altitude, so less wind energy is available for a given size turbine. Air flow near the ground can also create turbulent flow.",
      "When a turbine is mounted on a rooftop, the building generally redirects wind over the roof and this can double the wind speed at the turbine. If the rooftop turbine tower is approximately 50% of the building height, this is near the optimum for maximum wind energy and minimum wind turbulence.",
    ],
    bullets: [
      "Works in turbulent, multi-directional wind",
      "Generator at ground level — easier service",
      "Quiet operation, lower vibration",
      "Excellent for rooftops and urban sites",
    ],
  },
];

function WindPage() {
  return (
    <>
      <PageHero
        eyebrow="Wind Energy"
        title="Wind turbines for homes, businesses and hybrid systems"
        description="Wind is a form of solar energy created by the uneven heating of the atmosphere. We design and install both Horizontal Axis (HAWT) and Vertical Axis (VAWT) wind turbines tailored to Tanzanian wind regimes."
      />

      <section className="section-y">
        <div className="container-x">
          <div className="mb-12 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Wind className="h-3.5 w-3.5" /> Why Wind
              </div>
              <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">
                Clean, abundant and complementary to solar
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground md:text-lg">
                Wind energy is a green renewable source that produces no pollution and pairs perfectly with
                solar PV — often producing power when the sun is not shining. Prices have fallen more than
                80% since 1980, and a single domestic turbine can offset a significant share of household
                consumption while providing back-up during grid outages.
              </p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {[
                  "Zero-emission renewable source",
                  "Pairs naturally with solar PV",
                  "Low operational costs",
                  "Domestic and commercial scale",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-elevated ring-1 ring-border">
              <img
                src={IMAGES.windInstaller}
                alt="Eco-Nishati engineer installing a small wind turbine"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-16">
            {TURBINES.map((t, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={t.id}
                  id={t.id}
                  className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-14"
                >
                  <div className={reverse ? "lg:order-2" : ""}>
                    <div className="overflow-hidden rounded-3xl shadow-elevated ring-1 ring-border">
                      <img src={t.image} alt={t.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                    </div>
                  </div>
                  <div className={reverse ? "lg:order-1" : ""}>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-navy px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
                      {t.tag}
                    </div>
                    <h3 className="text-balance text-2xl font-bold text-navy md:text-3xl">{t.name}</h3>
                    <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
                      {t.body.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {t.bullets.map((b) => (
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

          <div className="mt-16 flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:translate-y-[-1px] hover:shadow-elevated"
            >
              Request a Wind Site Assessment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
