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
import { benefits, problemCards, visualImages, whatsappUrl } from "./site-data";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero-section">
          <div className="shell hero-meta">
            <span>Est. 2024 - Online - Pan-Africa</span>
          </div>
          <div className="shell hero-grid">
            <div className="hero-copy">
              <h1>
                You're making money. <em>Where is it?</em>
              </h1>
              <p>
                We don't hand you bookkeeping reports and disappear. We come
                into the business, sit with you, spread the spreadsheets, and
                build the financial systems that should have existed from day one.
              </p>
              <div className="button-row">
                <ButtonLink href="/contact">Book a free consultation</ButtonLink>
                <ExternalButton href={whatsappUrl} tone="outline" icon="message">
                  WhatsApp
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
            <SectionLabel number="01">The problem</SectionLabel>
            <SplitTitle accent="lack of structure.">
              Most businesses don't fail from lack of revenue. They fail from
            </SplitTitle>
            <div className="problem-cards">
              {problemCards.map((item) => (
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
                <SectionLabel number="02">The process</SectionLabel>
                <h2>
                  Five steps. <em>One outcome.</em>
                </h2>
              </div>
              <p>
                From the first call to ongoing advisory, here's exactly how we
                move you from disorder to structure.
              </p>
            </div>
            <ProcessList />
          </div>
        </section>

        <section className="section difference-section">
          <div className="shell">
            <SectionLabel number="03">The difference</SectionLabel>
            <h2>
              Before us, <em>and</em> after.
            </h2>
            <BeforeAfter />
          </div>
        </section>

        <TestimonialFeature />

        <section className="section testimonial-deck-section">
          <div className="shell">
            <div className="section-topline">
              <SectionLabel number="04B">More client notes</SectionLabel>
            </div>
            <TestimonialsGrid />
          </div>
        </section>

        <section className="section image-story">
          <div className="shell story-grid">
            <ImageTile
              src={visualImages.team}
              alt="Team reviewing financial systems"
              label="Built with owners, not dropped as documents."
              tall
            />
            <div>
              <SectionLabel number="06">Why it matters</SectionLabel>
              <h2>
                The owner should see the truth <em>before</em> the business forces it.
              </h2>
              <p>
                Smartstarts turns scattered financial habits into visible flows,
                useful controls, and recurring review rhythms. The result is a
                business the founder can actually lead.
              </p>
              <div className="benefit-list">
                {benefits.map((item) => (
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
              <SectionLabel number="07">Services</SectionLabel>
              <ButtonLink href="/services" tone="outline">
                View all services
              </ButtonLink>
            </div>
            <h2>
              The finance backbone for founders ready to <em>stop guessing.</em>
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
