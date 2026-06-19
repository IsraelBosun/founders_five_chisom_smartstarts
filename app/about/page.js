import {
  CTASection,
  ImageTile,
  PageHero,
  SectionLabel,
  SiteFooter,
  SiteHeader,
  SplitTitle,
} from "../components";
import { visualImages } from "../site-data";

export const metadata = {
  title: "About Smartstarts Solutions",
  description:
    "Learn how Smartstarts Solutions helps startups and small businesses build practical financial systems.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label="About Smartstarts"
          title="We help founders move from survival mode to"
          accent="structured growth."
          text="Smartstarts Solutions partners with revenue-generating startups and small businesses that need financial clarity, stronger controls, better compliance, and systems that can scale."
          image={visualImages.founder}
          imageAlt="Founder reviewing business documents"
        />

        <section className="section editorial-section">
          <div className="shell editorial-grid">
            <div>
              <SectionLabel number="01">Our belief</SectionLabel>
              <SplitTitle accent="guessing.">
                A business that cannot track its numbers is not running. It is
              </SplitTitle>
            </div>
            <div className="editorial-copy">
              <p>
                Finance is not back-office paperwork. It is the control system
                founders need to make confident decisions. We come in close
                enough to understand how the business actually works, then build
                systems that owners and teams can keep using.
              </p>
              <p>
                The work is practical: finance flows, compliance habits,
                responsibilities, review rhythms, and simple controls that
                protect the business before it gets larger.
              </p>
            </div>
          </div>
        </section>

        <section className="section dark-editorial">
          <div className="shell story-grid">
            <ImageTile
              src={visualImages.meeting}
              alt="Business owners in a planning meeting"
              label="Systems that match how the business really operates."
              tall
            />
            <div>
              <SectionLabel number="02">What makes us different</SectionLabel>
              <h2>
                We build systems, <em>not just records.</em>
              </h2>
              <p>
                Many financial services stop at bookkeeping and reports. We
                provide hands-on implementation: coming into the business,
                setting up practical structures, and making sure the owner and
                team can keep using them.
              </p>
              <div className="pill-list">
                <span>Standardized finance processes</span>
                <span>Practical compliance habits</span>
                <span>Clear owner visibility</span>
                <span>Controls the team can sustain</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section values-section">
          <div className="shell values-grid">
            {[
              ["Who we serve", "Startups, small businesses, and growing founders who are making money but do not yet have the structures to protect growth."],
              ["How we work", "We assess the current flow, create the missing structure, and help the team adopt it without turning finance into theater."],
              ["What success looks like", "Clear numbers, fewer leaks, stronger compliance, reduced founder overwhelm, and a business that can grow beyond informal habits."],
            ].map(([title, text], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h2>{title}</h2>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <CTASection />
      </main>
      <SiteFooter />
    </>
  );
}
