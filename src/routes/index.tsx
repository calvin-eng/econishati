import { createFileRoute, Link } from "@/lib/pages";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { SOLUTIONS, WHY_ITEMS, PROJECTS, PRODUCTS } from "@/lib/content";
import { SectionHeader } from "@/components/site/SectionHeader";
import { LiveEnergyPoster } from "@/components/site/LiveEnergyPoster";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eco-Nishati Tanzania — Powering Tanzania Through Sustainable Energy" },
      {
        name: "description",
        content:
          "Solar, wind, biomass and electrical solutions delivered by Eco-Nishati International Tanzania Ltd for homes, businesses and institutions across East Africa.",
      },
      { property: "og:title", content: "Eco-Nishati Tanzania — Sustainable Energy Solutions" },
      {
        property: "og:description",
        content:
          "Solar, wind, biomass and electrical solutions for homes, businesses and institutions across East Africa.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 4);
  const featuredProducts = PRODUCTS.filter((_, i) => [0, 2, 4, 6, 8].includes(i));

  return (
    <>
      {/* HERO */}
      <section className="home-hero relative isolate flex min-h-[100svh] items-center overflow-hidden text-white">
        <img
          src={IMAGES.heroBanner}
          alt="Vast solar farm at sunset in East Africa"
          width={1920}
          height={1080}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy/90 via-navy/70 to-primary/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />

        <div className="home-hero-grid container-x relative grid items-center gap-12 pt-28 pb-20 md:pt-32 md:pb-28 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <div className="reveal inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow ring-1 ring-white/15 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
              Renewable Energy · Tanzania & East Africa
            </div>
            <h1 className="reveal hero-h1 mt-5 max-w-4xl text-balance">
              Powering Tanzania Through{" "}
              <span className="bg-gradient-to-r from-brand-yellow to-white bg-clip-text text-transparent">
                Sustainable Energy
              </span>{" "}
              Solutions
            </h1>
            <p className="reveal-slow mt-6 max-w-2xl text-balance text-base leading-relaxed text-white/85 md:text-lg">
              Delivering innovative solar, wind, biomass and electrical solutions for homes,
              businesses and institutions across East Africa.
            </p>
            <div className="reveal-slow mt-8 flex flex-wrap gap-3">
              <Link
                to="/solutions"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:translate-y-[-1px]"
              >
                Explore Solutions
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/contact" hash="contact-form"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition-colors hover:bg-white/15"
              >
                Contact Us
              </Link>
            </div>

            {/* Stat strip */}
            <div className="reveal-slow mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15 sm:grid-cols-4">
              {[
                { v: "Solar", l: "PV Systems" },
                { v: "Wind", l: "Turbines" },
                { v: "Biogas", l: "Plants" },
                { v: "Electrical", l: "Infrastructure" },
              ].map((s) => (
                <div key={s.v} className="bg-navy/40 p-4 backdrop-blur md:p-5">
                  <div className="font-display text-lg font-bold text-white md:text-xl">{s.v}</div>
                  <div className="text-xs text-white/65">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-slow flex justify-center lg:justify-end">
            <LiveEnergyPoster />
          </div>
        </div>
      </section>

      {/* SOLUTIONS OVERVIEW */}
      <section className="section-y bg-surface">
        <div className="container-x">
          <SectionHeader
            eyebrow="Our Solutions"
            title="Complete Renewable Energy Services"
            description="Engineered, installed and supported end-to-end — from concept through commissioning and long-term operations."
          />
          <div className="home-solutions-grid mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map((s, idx) => {
              const Icon = s.icon;
              const isLastOdd = idx === SOLUTIONS.length - 1 && SOLUTIONS.length % 4 === 1;
              return (
                <Link
                  key={s.slug}
                  to="/solutions"
                  hash={s.slug}
                  className={`group relative flex h-full overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-border transition-all hover:shadow-elevated ${
                    isLastOdd
                      ? "flex-col md:col-span-2 md:flex-row lg:col-span-4"
                      : "flex-col"
                  }`}
                >
                  <div className={`relative overflow-hidden ${isLastOdd ? "aspect-[4/3] md:aspect-auto md:w-1/2 lg:w-2/5" : "aspect-[4/3]"}`}>
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
                    <div className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 shadow-soft backdrop-blur">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div className={`flex flex-1 flex-col p-6 ${isLastOdd ? "md:items-center md:justify-center md:p-8 md:text-center lg:p-10" : ""}`}>
                    <h3 className="text-lg font-bold tracking-tight text-navy">{s.title}</h3>
                    <p className={`mt-2 text-sm leading-relaxed text-muted-foreground ${isLastOdd ? "md:max-w-md md:text-base" : "line-clamp-3"}`}>{s.short}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary">
                      Learn More
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                </Link>
              );
            })}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeader
            eyebrow="Why Eco-Nishati"
            title="Built on quality, expertise and trust"
            description="We combine international-standard engineering with a deep understanding of the East African energy landscape."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_ITEMS.map((w) => {
              const Icon = w.icon;
              return (
                <div
                  key={w.title}
                  className="group rounded-2xl bg-white p-6 ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-elevated"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 text-base font-bold tracking-tight text-navy">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{w.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="section-y bg-navy text-white">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow ring-1 ring-white/15">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" /> Featured Projects
              </div>
              <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Energy projects delivered across East Africa
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold ring-1 ring-white/20 hover:bg-white/15"
            >
              View all projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="home-projects-grid mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featuredProjects.map((p) => (
              <Link
                key={p.id}
                to="/projects"
                className="group relative block overflow-hidden rounded-2xl ring-1 ring-white/10"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-yellow">
                    {p.category}
                  </div>
                  <h3 className="mt-1 text-base font-bold leading-snug text-white">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT HIGHLIGHTS */}
      <section className="section-y bg-surface">
        <div className="container-x">
          <SectionHeader
            eyebrow="Product Highlights"
            title="Premium renewable energy equipment"
            description="Sourced from leading global manufacturers, supplied with full technical and after-sales support."
          />
          <div className="home-products-grid mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {featuredProducts.map((p) => (
              <Link
                key={p.id}
                to="/products"
                className="group rounded-2xl bg-white p-5 ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                    {p.category}
                  </div>
                  <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-navy">{p.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 md:py-24">
        <div className="container-x">
          <div className="gradient-cta relative overflow-hidden rounded-3xl px-6 py-14 text-center text-white md:px-12 md:py-20">
            <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Ready to Start Your Clean Energy Journey?
              </h2>
              <p className="mt-4 text-balance text-base text-white/80 md:text-lg">
                Talk to our engineers about a system designed for your home, business or institution.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  to="/contact" hash="contact-form"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy shadow-elevated hover:translate-y-[-1px]"
                >
                  Request Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/15"
                >
                  Browse Solutions
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/75">
                {["Free initial assessment", "Tier-1 equipment", "Nationwide support"].map((x) => (
                  <span key={x} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-yellow" />
                    {x}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
