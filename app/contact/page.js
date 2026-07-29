import { Mail } from "lucide-react";
import {
  BookingCard,
  BrandIcon,
  ExternalButton,
  SectionLabel,
  SiteFooter,
  SiteHeader,
} from "../components";
import { getContent } from "../../lib/content";
import { buildWhatsappUrl } from "../../lib/content-defaults";

export const metadata = {
  title: "Book a Free Consultation | Smartstarts Solutions",
  description:
    "Book a consultation with Smartstarts Solutions to discuss finance systems, compliance, controls, and growth structure.",
};

export default async function ContactPage() {
  const { contact, general } = await getContent();
  const { hero, form } = contact;
  const { email, phoneDisplay } = general.contact;
  const whatsappUrl = buildWhatsappUrl(general.contact);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="contact-hero">
          <div className="shell contact-grid">
            <div>
              <SectionLabel number="00">{hero.label}</SectionLabel>
              <h1>
                {hero.titleLead} <em>{hero.titleAccent}</em>
              </h1>
              <p>{hero.text}</p>
              <div className="contact-methods">
                <a href={`mailto:${email}`}>
                  <Mail size={17} />
                  {email}
                </a>
                <a href={whatsappUrl}>
                  <BrandIcon name="whatsapp" />
                  WhatsApp: {phoneDisplay}
                </a>
              </div>
            </div>

            <div className="contact-panel">
              <BookingCard />
              <form className="booking-form">
                <div className="form-row">
                  <label>
                    Full name
                    <input type="text" name="name" placeholder="Your name" />
                  </label>
                  <label>
                    Business name
                    <input type="text" name="business" placeholder="Company or brand" />
                  </label>
                </div>
                <div className="form-row">
                  <label>
                    Email
                    <input type="email" name="email" placeholder="you@example.com" />
                  </label>
                  <label>
                    WhatsApp
                    <input type="tel" name="phone" placeholder="+234..." />
                  </label>
                </div>
                <label>
                  Business stage
                  <select name="stage" defaultValue="">
                    <option value="" disabled>
                      Select one
                    </option>
                    <option>Startup making sales</option>
                    <option>Growing small business</option>
                    <option>Team expanding operations</option>
                    <option>Preparing for funding or expansion</option>
                  </select>
                </label>
                <label>
                  What do you need help with?
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Tell us about your finance, compliance, control, or process challenge."
                  />
                </label>
                <ExternalButton href={whatsappUrl} tone="gold">
                  {form.buttonLabel}
                </ExternalButton>
              </form>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
