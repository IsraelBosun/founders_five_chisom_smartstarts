import {
  CTASection,
  ImageTile,
  PageHero,
  ProcessList,
  SectionLabel,
  SiteFooter,
  SiteHeader,
} from "../components";
import { getContent } from "../../lib/content";

export const metadata = {
  title: "How It Works | Smartstarts Solutions",
  description:
    "See the Smartstarts process from assessment to structure setup, control systems, compliance, and advisory.",
};

export default async function HowItWorksPage() {
  const { process, general } = await getContent();
  const { hero, intro, steps, outro } = process;

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label={hero.label}
          title={hero.titleLead}
          accent={hero.titleAccent}
          text={hero.text}
          image={general.images.team}
          imageAlt="Team planning a business process"
        />

        <section className="section process-section process-page-section">
          <div className="shell">
            <div className="process-heading">
              <div>
                <SectionLabel number="01">{intro.label}</SectionLabel>
                <h2>
                  {intro.titleLead} <em>{intro.titleAccent}</em>
                </h2>
              </div>
              <p>{intro.text}</p>
            </div>
            <ProcessList />
          </div>
        </section>

        <section className="section timeline-section">
          <div className="shell timeline-grid">
            {steps.map((step, index) => (
              <article key={step.title}>
                <span>0{index + 1}</span>
                <div>
                  <h2>{step.title}</h2>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section image-story">
          <div className="shell story-grid">
            <ImageTile
              src={general.images.finance}
              alt="Financial reporting and analysis"
              label={outro.imageCaption}
              tall
            />
            <div>
              <SectionLabel number="02">{outro.label}</SectionLabel>
              <h2>
                {outro.titleLead} <em>{outro.titleAccent}</em>
              </h2>
              <p>{outro.text}</p>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <SiteFooter />
    </>
  );
}
