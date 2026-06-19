import {
  ButtonLink,
  CTASection,
  ImageTile,
  PageHero,
  SectionLabel,
  SiteFooter,
  SiteHeader,
} from "../components";
import { resources, visualImages } from "../site-data";

export const metadata = {
  title: "Resources | Smartstarts Solutions",
  description:
    "Finance systems, compliance, and growth resources for founders and small businesses.",
};

export default function ResourcesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label="Resources"
          title="Practical finance thinking for founders who want"
          accent="control."
          text="Starter resources for business owners who want to understand their numbers, prevent leakages, and make better decisions."
          image={visualImages.workspace}
          imageAlt="Business workspace with notebooks"
        />

        <section className="section resources-section">
          <div className="shell">
            <SectionLabel number="01">Field notes</SectionLabel>
            <h2>
              Short guides for the moments when the numbers stop making
              <em> sense.</em>
            </h2>
            <div className="resource-grid">
              {resources.map((item, index) => (
                <article className="resource-card" key={item.title}>
                  <span>No. {String(index + 1).padStart(2, "0")}</span>
                  <small>{item.type}</small>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <ButtonLink href="/contact" tone="outline">
                    Request resource
                  </ButtonLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section image-story dark-editorial">
          <div className="shell story-grid reverse">
            <div>
              <SectionLabel number="02">Resource philosophy</SectionLabel>
              <h2>
                Useful finance advice should create a rhythm, not another
                <em> vague reminder.</em>
              </h2>
              <p>
                Every resource is designed to help a founder review one part of
                the business more clearly: cash, receivables, expenses,
                approvals, records, or decisions.
              </p>
            </div>
            <ImageTile
              src={visualImages.documents}
              alt="Documents and calculator"
              label="Clarity starts when the weekly review becomes visible."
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
