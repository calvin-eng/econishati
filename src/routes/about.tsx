import { createFileRoute, Link } from "@/lib/pages";
import { ArrowRight, Compass, Target, Sparkles } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { IMAGES } from "@/lib/images";
import { SOLUTIONS, WHY_ITEMS } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Eco-Nishati International Tanzania Ltd" },
      {
        name: "description",
        content:
          "Learn about Eco-Nishati's mission, vision and approach to delivering renewable energy and electrical solutions across Tanzania and East Africa.",
      },
      { property: "og:title", content: "About Eco-Nishati Tanzania" },
      {
        property: "og:description",
        content:
          "Our mission is to promote clean, sustainable and reliable energy solutions for homes, businesses, institutions and industry.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A Tanzanian company powering Africa's clean energy future"
        description="Eco-Nishati International Tanzania Ltd is a renewable energy and electrical solutions company serving homes, businesses, institutions and industrial clients across Tanzania and East Africa."
      />

      {/* Overview */}
      <section className="section-y">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-elevated ring-1 ring-border">
              <img
                src={IMAGES.solarEnergy}
                alt="Solar installation"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-navy p-6 text-white shadow-elevated md:block">
              <div className="font-display text-lg font-bold">Clean energy focus</div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-white/70">Solar · Wind · Biomass · Geothermal</div>
            </div>
          </div>
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Who we are
            </div>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-navy md:text-4xl">
              Engineering trusted renewable energy systems for East Africa
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Eco-Nishati International Tanzania Ltd specialises in solar, wind, biomass and electrical
              solutions. We deliver complete projects — from site assessment and engineering design through
              equipment supply, installation, commissioning and long-term operations and maintenance.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Our work spans residential rooftops, commercial facilities, industrial plants, institutions
              and rural communities, helping clients reduce energy costs, improve reliability and accelerate
              the transition to clean power.
            </p>
          </div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="section-y bg-surface">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Compass,
              tag: "Our Vision",
              title: "A clean, electrified East Africa",
              body: "To be the region's most trusted partner for renewable energy and electrical infrastructure — accelerating universal access to clean, reliable power.",
            },
            {
              icon: Target,
              tag: "Our Mission",
              title: "Sustainable energy for every client",
              body: "To promote clean, sustainable and reliable energy solutions for homes, businesses, institutions and industry through quality engineering, premium equipment and dependable support.",
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.tag}
                className="relative overflow-hidden rounded-3xl bg-white p-8 ring-1 ring-border md:p-10"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {c.tag}
                </div>
                <h3 className="mt-1 text-2xl font-bold tracking-tight text-navy">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{c.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core services */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeader
            eyebrow="Core Services"
            title="Four practice areas, one integrated partner"
            description="An end-to-end engineering team covering renewable generation, storage and electrical distribution."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.slug} className="rounded-2xl bg-white p-6 ring-1 ring-border">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-base font-bold tracking-tight text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="section-y bg-surface">
        <div className="container-x">
          <SectionHeader
            eyebrow="Why Eco-Nishati"
            title="The advantages of working with us"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_ITEMS.map((w) => {
              const Icon = w.icon;
              return (
                <div
                  key={w.title}
                  className="rounded-2xl bg-white p-6 ring-1 ring-border"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-bold text-navy">{w.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{w.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-y">
        <div className="container-x">
          <div className="gradient-cta relative overflow-hidden rounded-3xl px-6 py-14 text-center text-white md:px-12">
            <Sparkles className="mx-auto h-8 w-8 text-brand-yellow" />
            <h2 className="mt-3 text-balance text-3xl font-bold sm:text-4xl">Let's build your energy project together</h2>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy shadow-elevated hover:translate-y-[-1px]"
            >
              Request Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
