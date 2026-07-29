import {
  BeforeAfter,
  ButtonLink,
  CTASection,
  ExternalButton,
  HeroVisual,
  ImageTile,
  ProcessList,
  SectionLabel,
  ServicesGrid,
  SiteFooter,
  SiteHeader,
  SplitTitle,
  TestimonialFeature,
  TestimonialsGrid,
  TickerStrip,
} from "./components";
import { getContent } from "../lib/content";
import { buildWhatsappUrl } from "../lib/content-defaults";

export default async function Home() {
  const { home, general } = await getContent();
  const whatsappUrl = buildWhatsappUrl(general.contact);
  const { hero, problem, processIntro, difference, why, servicesIntro, moreNotes } = home;

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero-section">
          <div className="shell hero-meta">
            <span>{hero.metaLine}</span>
          </div>
          <div className="shell hero-grid">
            <div className="hero-copy">
              <h1>
                {hero.titleLead} <em>{hero.titleAccent}</em>
              </h1>
              <p>{hero.text}</p>
              <div className="button-row">
                <ButtonLink href="/contact">{hero.primaryLabel}</ButtonLink>
                <ExternalButton href={whatsappUrl} tone="outline" icon="message">
                  {hero.whatsappLabel}
                </ExternalButton>
              </div>
            </div>
            <div className="hero-side">
              <HeroVisual />
            </div>
          </div>
        </section>

        <TickerStrip />

        <section className="section problem-section">
          <div className="shell problem-grid">
            <SectionLabel number="01">{problem.label}</SectionLabel>
            <SplitTitle accent={problem.titleAccent}>
              {problem.titleLead}
            </SplitTitle>
            <div className="problem-cards">
              {problem.cards.map((item) => (
                <article
                  className={`problem-card ${item.featured ? "featured" : ""}`}
                  key={item.label}
                >
                  <span>"</span>
                  <p>{item.quote}</p>
                  <small>{item.label}</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process-section">
          <div className="shell">
            <div className="process-heading">
              <div>
                <SectionLabel number="02">{processIntro.label}</SectionLabel>
                <h2>
                  {processIntro.titleLead} <em>{processIntro.titleAccent}</em>
                </h2>
              </div>
              <p>{processIntro.text}</p>
            </div>
            <ProcessList />
          </div>
        </section>

        <section className="section difference-section">
          <div className="shell">
            <SectionLabel number="03">{difference.label}</SectionLabel>
            <h2>
              {difference.titleLead} <em>{difference.titleAccent}</em>{" "}
              {difference.titleEnd}
            </h2>
            <BeforeAfter />
          </div>
        </section>

        <TestimonialFeature />

        <section className="section testimonial-deck-section">
          <div className="shell">
            <div className="section-topline">
              <SectionLabel number="04B">{moreNotes.label}</SectionLabel>
            </div>
            <TestimonialsGrid />
          </div>
        </section>

        <section className="section image-story">
          <div className="shell story-grid">
            <ImageTile
              src={general.images.team}
              alt="Team reviewing financial systems"
              label={why.imageCaption}
              tall
            />
            <div>
              <SectionLabel number="06">{why.label}</SectionLabel>
              <h2>
                {why.titleLead} <em>{why.titleAccent}</em> {why.titleEnd}
              </h2>
              <p>{why.text}</p>
              <div className="benefit-list">
                {why.benefits.map((item) => (
                  <article key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section services-section">
          <div className="shell">
            <div className="section-topline">
              <SectionLabel number="07">{servicesIntro.label}</SectionLabel>
              <ButtonLink href="/services" tone="outline">
                {servicesIntro.buttonLabel}
              </ButtonLink>
            </div>
            <h2>
              {servicesIntro.titleLead} <em>{servicesIntro.titleAccent}</em>
            </h2>
            <ServicesGrid limit={3} />
          </div>
        </section>

        <CTASection />
      </main>
      <SiteFooter />
    </>
  );
}
