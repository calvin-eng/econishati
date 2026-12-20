import { HeroPanel } from "./HeroPanel";
interface Props { eyebrow?: string; title: string; description?: string }
export function PageHero({ eyebrow, title, description }: Props) {
  const kind = ["About Us", "Contact", "Products", "Projects", "Solutions"].includes(eyebrow ?? "") ? eyebrow! : "Energy";
  return <section className="inner-hero">
    <div className="container-x inner-hero-grid">
      <div className="inner-hero-copy">
        {eyebrow && <div className="inner-eyebrow"><i /> {eyebrow}</div>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      <div className="inner-hero-visual"><HeroPanel kind={kind} /></div>
    </div>
  </section>;
}
