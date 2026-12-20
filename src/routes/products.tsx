import { createFileRoute } from "@/lib/pages";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/lib/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Solar Panels, Inverters & Batteries | Eco-Nishati" },
      {
        name: "description",
        content:
          "Browse Eco-Nishati's catalogue: solar panels, inverters, batteries, MPPT charge controllers and electrical accessories.",
      },
      { property: "og:title", content: "Renewable Energy Products — Eco-Nishati" },
      {
        property: "og:description",
        content:
          "Premium solar panels, inverters, batteries, charge controllers and electrical accessories.",
      },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<(typeof PRODUCT_CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat = cat === "All" || p.category === cat;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, cat]);

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Premium renewable energy equipment"
        description="Tier-1 solar panels, inverters, batteries and electrical accessories — supplied with technical support and full warranty backing."
      />

      <section className="section-y">
        <div className="container-x">
          {/* Search + categories */}
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products…"
                className="h-12 w-full rounded-full bg-surface pl-10 pr-4 text-sm ring-1 ring-border placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="-mx-2 flex flex-wrap gap-2 overflow-x-auto px-2">
              {PRODUCT_CATEGORIES.map((c) => (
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
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-surface p-12 text-center ring-1 ring-border">
              <p className="text-muted-foreground">No products match your search.</p>
            </div>
          ) : (
            <div className="catalogue-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <article
                  key={p.id}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-border transition-all hover:-translate-y-1 hover:shadow-elevated"
                >
                  <div className="aspect-square overflow-hidden bg-surface">
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                      {p.category}
                    </div>
                    <h3 className="mt-1 text-base font-bold leading-snug text-navy">{p.name}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {p.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
