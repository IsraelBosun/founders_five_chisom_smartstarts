import {
  ButtonLink,
  CTASection,
  ImageTile,
  PageHero,
  SectionLabel,
  SiteFooter,
  SiteHeader,
} from "../components";
import { getContent } from "../../lib/content";

export const metadata = {
  title: "Resources | Smartstarts Solutions",
  description:
    "Finance systems, compliance, and growth resources for founders and small businesses.",
};

export default async function ResourcesPage() {
  const { resources, general } = await getContent();
  const { hero, intro, items, philosophy } = resources;

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label={hero.label}
          title={hero.titleLead}
          accent={hero.titleAccent}
          text={hero.text}
          image={general.images.workspace}
          imageAlt="Business workspace with notebooks"
        />

        <section className="section resources-section">
          <div className="shell">
            <SectionLabel number="01">{intro.label}</SectionLabel>
            <h2>
              {intro.titleLead} <em>{intro.titleAccent}</em>
            </h2>
            <div className="resource-grid">
              {items.map((item, index) => (
                <article className="resource-card" key={item.title}>
                  <span>No. {String(index + 1).padStart(2, "0")}</span>
                  <small>{item.type}</small>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <ButtonLink href="/contact" tone="outline">
                    {intro.buttonLabel}
                  </ButtonLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section image-story dark-editorial">
          <div className="shell story-grid reverse">
            <div>
              <SectionLabel number="02">{philosophy.label}</SectionLabel>
              <h2>
                {philosophy.titleLead} <em>{philosophy.titleAccent}</em>
              </h2>
              <p>{philosophy.text}</p>
            </div>
            <ImageTile
              src={general.images.documents}
              alt="Documents and calculator"
              label={philosophy.imageCaption}
              tall
            />
          </div>
        </section>

        <CTASection />
      </main>
      <SiteFooter />
    </>
  );
}
