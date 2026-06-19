import {
  CTASection,
  ImageTile,
  PageHero,
  SectionLabel,
  ServicesGrid,
  SiteFooter,
  SiteHeader,
} from "../components";
import { visualImages } from "../site-data";

export const metadata = {
  title: "Services | Smartstarts Solutions",
  description:
    "Finance flows, compliance frameworks, control systems, process design, and advisory for growing businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label="Services"
          title="Financial systems for businesses ready to"
          accent="stop guessing."
          text="We build the structures that help founders see what is happening, prevent avoidable losses, stay compliant, and make better growth decisions."
          image={visualImages.documents}
          imageAlt="Financial documents on a work desk"
        />

        <section className="section services-section">
          <div className="shell">
            <SectionLabel number="01">The work</SectionLabel>
            <h2>
              Every service is designed to make money movement <em>visible.</em>
            </h2>
            <ServicesGrid />
          </div>
        </section>

        <section className="section dark-editorial">
          <div className="shell story-grid reverse">
            <div>
              <SectionLabel number="02">Best fit</SectionLabel>
              <h2>
                Built for founders who have outgrown <em>informal approvals.</em>
              </h2>
              <p>
                Smartstarts is best for revenue-generating businesses where the
                owner can feel the gap: numbers are unclear, decisions are too
                founder-dependent, records are scattered, or growth is creating
                risk faster than structure.
              </p>
              <div className="pill-list">
                <span>Revenue-generating startups</span>
                <span>Growing small businesses</span>
                <span>Teams preparing for hiring</span>
                <span>Founders preparing for expansion</span>
              </div>
            </div>
            <ImageTile
              src={visualImages.workspace}
              alt="Quiet professional workspace"
              label="The system should be simple enough to run every week."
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
