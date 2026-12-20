import { createFileRoute, Link } from "@/lib/pages";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SOLUTIONS } from "@/lib/content";

export const Route = createFileRoute("/solutions/")({
  head: () => ({
    meta: [
      { title: "Solutions — Solar, Wind, Biomass & Electrical | Eco-Nishati" },
      {
        name: "description",
        content:
          "Explore Eco-Nishati's renewable energy and electrical solutions: solar PV, wind, biomass & biogas, and full-spectrum electrical engineering.",
      },
      { property: "og:title", content: "Renewable Energy Solutions — Eco-Nishati" },
      {
        property: "og:description",
        content:
          "Solar, wind, biomass and electrical solutions engineered for Tanzania and East Africa.",
      },
      { property: "og:url", content: "/solutions" },
    ],
    links: [{ rel: "canonical", href: "/solutions" }],
  }),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="End-to-end renewable energy & electrical engineering"
        description="From feasibility studies and design through supply, installation and long-term support — every solution is engineered to deliver reliable performance for decades."
      />

      <section className="section-y">
        <div className="container-x flex flex-col gap-20">
          {SOLUTIONS.map((s, idx) => {
            const Icon = s.icon;
            const reverse = idx % 2 === 1;
            return (
              <article
                id={s.slug}
                key={s.slug}
                className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div className={reverse ? "lg:order-2" : ""}>
                  <div className="relative overflow-hidden rounded-3xl shadow-elevated ring-1 ring-border">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="aspect-[4/3] h-full w-full object-cover"
                    />
                    <div className="absolute left-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-primary shadow-soft backdrop-blur">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                </div>

                <div className={reverse ? "lg:order-1" : ""}>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {s.title}
                  </div>
                  <h2 className="text-balance text-3xl font-bold tracking-tight text-navy md:text-4xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground md:text-lg">{s.description}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      to={`/solutions/${s.slug}` as never}
                      className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-soft hover:translate-y-[-1px] hover:shadow-elevated"
                    >
                      Explore {s.title.split(" ")[0]} in Detail
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:translate-y-[-1px] hover:shadow-elevated"
                    >
                      Request Consultation
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
