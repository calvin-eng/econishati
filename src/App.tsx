import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { PagePath } from "@/lib/pages";
import { Route as home } from "@/routes/index";
import { Route as about } from "@/routes/about";
import { Route as contact } from "@/routes/contact";
import { Route as products } from "@/routes/products";
import { Route as projects } from "@/routes/projects";
import { Route as solutions } from "@/routes/solutions.index";
import { Route as solar } from "@/routes/solutions.solar";
import { Route as wind } from "@/routes/solutions.wind";
import { Route as biomass } from "@/routes/solutions.biomass";
import { Route as geothermal } from "@/routes/solutions.geothermal";
import { Route as electrical } from "@/routes/solutions.electrical";

export const pages = {
  "/": home, "/about": about, "/contact": contact, "/products": products,
  "/projects": projects, "/solutions": solutions, "/solutions/solar": solar,
  "/solutions/wind": wind, "/solutions/biomass": biomass,
  "/solutions/geothermal": geothermal, "/solutions/electrical": electrical,
};
export function normalizePath(path: string) { return path.replace(/\/$/, "") || "/"; }

export function App({ path }: { path: string }) {
  const page = pages[normalizePath(path) as keyof typeof pages];
  const Page = page?.component;
  return <PagePath.Provider value={normalizePath(path)}>
    <a href="#main" className="skip-link">Skip to content</a>
    <Header />
    <main id="main" className="min-h-screen">
      {Page ? <Page /> : <div className="container-x section-y"><h1 className="text-4xl font-bold">Page not found</h1><a href="/" className="mt-4 inline-block text-primary">Go home</a></div>}
    </main>
    <Footer /><WhatsAppFloat />
  </PagePath.Provider>;
}
