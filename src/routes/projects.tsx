import { createFileRoute } from "@/lib/pages";
import { useMemo, useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { PROJECTS, PROJECT_CATEGORIES } from "@/lib/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Solar, Commercial & Rural Electrification | Eco-Nishati" },
      {
        name: "description",
        content:
          "Explore Eco-Nishati's portfolio of renewable energy projects: residential, commercial, industrial, institutional and rural electrification.",
      },
      { property: "og:title", content: "Project Portfolio — Eco-Nishati" },
      {
        property: "og:description",
        content:
          "Solar, electrical and renewable energy projects delivered across Tanzania and East Africa.",
      },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [cat, setCat] = useState<(typeof PROJECT_CATEGORIES)[number]>("All");

  const filtered = useMemo(
    () => (cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === cat)),
    [cat],
  );

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="A growing portfolio of delivered energy projects"
        description="From single-home rooftop installations to industrial PV plants and rural mini-grids — explore the breadth of our work across East Africa."
      />

      <section className="section-y">
        <div className="container-x">
          <div className="-mx-2 mb-10 flex flex-wrap gap-2 overflow-x-auto px-2">
            {PROJECT_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  cat === c
                    ? "bg-navy text-white"
                    : "bg-surface text-foreground/70 ring-1 ring-border hover:text-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="projects-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="group overflow-hidden rounded-2xl bg-white ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary shadow-soft backdrop-blur">
                    {p.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold leading-snug text-navy">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
