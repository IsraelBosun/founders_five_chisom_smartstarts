import {
  CTASection,
  ImageTile,
  PageHero,
  SectionLabel,
  ServicesGrid,
  SiteFooter,
  SiteHeader,
} from "../components";
import { getContent } from "../../lib/content";

export const metadata = {
  title: "Services | Smartstarts Solutions",
  description:
    "Finance flows, compliance frameworks, control systems, process design, and advisory for growing businesses.",
};

export default async function ServicesPage() {
  const { services, general } = await getContent();
  const { hero, intro, bestFit } = services;

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label={hero.label}
          title={hero.titleLead}
          accent={hero.titleAccent}
          text={hero.text}
          image={general.images.documents}
          imageAlt="Financial documents on a work desk"
        />

        <section className="section services-section">
          <div className="shell">
            <SectionLabel number="01">{intro.label}</SectionLabel>
            <h2>
              {intro.titleLead} <em>{intro.titleAccent}</em>
            </h2>
            <ServicesGrid />
          </div>
        </section>

        <section className="section dark-editorial">
          <div className="shell story-grid reverse">
            <div>
              <SectionLabel number="02">{bestFit.label}</SectionLabel>
              <h2>
                {bestFit.titleLead} <em>{bestFit.titleAccent}</em>
              </h2>
              <p>{bestFit.text}</p>
              <div className="pill-list">
                {bestFit.pills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
            </div>
            <ImageTile
              src={general.images.workspace}
              alt="Quiet professional workspace"
              label={bestFit.imageCaption}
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
