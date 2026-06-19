import {
  CTASection,
  ImageTile,
  PageHero,
  ProcessList,
  SectionLabel,
  SiteFooter,
  SiteHeader,
} from "../components";
import { processSteps, visualImages } from "../site-data";

export const metadata = {
  title: "How It Works | Smartstarts Solutions",
  description:
    "See the Smartstarts process from assessment to structure setup, control systems, compliance, and advisory.",
};

export default function HowItWorksPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label="The process"
          title="A clear path from disorder to"
          accent="control."
          text="Every engagement starts by finding where the business is leaking clarity, money, accountability, or compliance discipline."
          image={visualImages.team}
          imageAlt="Team planning a business process"
        />

        <section className="section process-section process-page-section">
          <div className="shell">
            <div className="process-heading">
              <div>
                <SectionLabel number="01">Five steps</SectionLabel>
                <h2>
                  One system your business can <em>actually run.</em>
                </h2>
              </div>
              <p>
                The work is deliberately practical. We diagnose, build, install,
                prepare, and stay close enough to keep the structure useful.
              </p>
            </div>
            <ProcessList />
          </div>
        </section>

        <section className="section timeline-section">
          <div className="shell timeline-grid">
            {processSteps.map((step, index) => (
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
              src={visualImages.finance}
              alt="Financial reporting and analysis"
              label="A finance operating system should make decisions easier."
              tall
            />
            <div>
              <SectionLabel number="02">What you leave with</SectionLabel>
              <h2>
                Routines, controls, and decision habits - not a report that
                <em> sits idle.</em>
              </h2>
              <p>
                You leave with mapped finance flows, practical approvals,
                documentation rhythm, compliance checks, and a monitoring plan
                the business can keep using.
              </p>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <SiteFooter />
    </>
  );
}
