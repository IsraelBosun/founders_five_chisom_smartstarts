import {
  CTASection,
  ImageTile,
  PageHero,
  SectionLabel,
  SiteFooter,
  SiteHeader,
  SplitTitle,
} from "../components";
import { getContent } from "../../lib/content";

export const metadata = {
  title: "About Smartstarts Solutions",
  description:
    "Learn how Smartstarts Solutions helps startups and small businesses build practical financial systems.",
};

export default async function AboutPage() {
  const { about, general } = await getContent();
  const { hero, belief, different, values } = about;

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label={hero.label}
          title={hero.titleLead}
          accent={hero.titleAccent}
          text={hero.text}
          image={general.images.founder}
          imageAlt="Founder reviewing business documents"
        />

        <section className="section editorial-section">
          <div className="shell editorial-grid">
            <div>
              <SectionLabel number="01">{belief.label}</SectionLabel>
              <SplitTitle accent={belief.titleAccent}>
                {belief.titleLead}
              </SplitTitle>
            </div>
            <div className="editorial-copy">
              {belief.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="section dark-editorial">
          <div className="shell story-grid">
            <ImageTile
              src={general.images.meeting}
              alt="Business owners in a planning meeting"
              label={different.imageCaption}
              tall
            />
            <div>
              <SectionLabel number="02">{different.label}</SectionLabel>
              <h2>
                {different.titleLead} <em>{different.titleAccent}</em>
              </h2>
              <p>{different.text}</p>
              <div className="pill-list">
                {different.pills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section values-section">
          <div className="shell values-grid">
            {values.map((item, index) => (
              <article key={item.title}>
                <span>0{index + 1}</span>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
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
