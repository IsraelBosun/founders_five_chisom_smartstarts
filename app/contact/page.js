import { Mail } from "lucide-react";
import {
  BookingCard,
  BrandIcon,
  ExternalButton,
  SectionLabel,
  SiteFooter,
  SiteHeader,
} from "../components";
import { emailAddress, phoneDisplay, whatsappUrl } from "../site-data";

export const metadata = {
  title: "Book a Free Consultation | Smartstarts Solutions",
  description:
    "Book a consultation with Smartstarts Solutions to discuss finance systems, compliance, controls, and growth structure.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="contact-hero">
          <div className="shell contact-grid">
            <div>
              <SectionLabel number="00">Book consultation</SectionLabel>
              <h1>
                Let's find the gaps in your <em>financial system.</em>
              </h1>
              <p>
                Tell us what is happening in your business. We will review your
                current situation and help you understand the structures you need
                next.
              </p>
              <div className="contact-methods">
                <a href={`mailto:${emailAddress}`}>
                  <Mail size={17} />
                  {emailAddress}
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
                  Send enquiry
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
