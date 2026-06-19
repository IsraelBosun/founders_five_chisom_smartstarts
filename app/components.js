import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Circle,
  X,
} from "lucide-react";
import {
  emailAddress,
  navItems,
  phoneDisplay,
  processSteps,
  services,
  socialLinks,
  testimonials,
  tickerItems,
  visualImages,
  whatsappUrl,
} from "./site-data";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Smartstarts home">
      <span className="logo-mark">
        <strong>SS</strong>
      </span>
      <span className="logo-word">smartstarts</span>
    </Link>
  );
}

export function BrandIcon({ name }) {
  const common = {
    width: 17,
    height: 17,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
  };

  if (name === "instagram") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
      </svg>
    );
  }

  if (name === "facebook") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M14.1 8.2V6.7c0-.8.2-1.2 1.3-1.2h1.7V2.6c-.8-.1-1.6-.2-2.4-.2-2.4 0-4.1 1.5-4.1 4.1v1.7H8v3.3h2.6v10h3.5v-10H17l.5-3.3h-3.4Z" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M6.7 8.9H3.5v10.3h3.2V8.9ZM5.1 4a1.9 1.9 0 1 0 0 3.8A1.9 1.9 0 0 0 5.1 4Zm13.8 9.5c0-3.1-1.6-4.8-4.1-4.8-1.9 0-2.7 1-3.2 1.8V8.9H8.5v10.3h3.2v-5.1c0-1.4.3-2.7 2-2.7 1.6 0 1.7 1.5 1.7 2.8v5h3.2v-5.7h.3Z" />
      </svg>
    );
  }

  return (
    <svg {...common} fill="currentColor">
      <path d="M12 2.3A9.4 9.4 0 0 0 4 16.6L3 21.7l5.2-1a9.4 9.4 0 1 0 3.8-18.4Zm0 17.1c-1.4 0-2.8-.4-4-1.1l-.3-.2-3 .6.6-2.9-.2-.3a7.7 7.7 0 1 1 6.9 3.9Zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1-.2.2-.7.8-.8 1-.2.2-.3.2-.6.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.1s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.1 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

export function SocialIcons({ compact = false, className = "" }) {
  return (
    <div
      className={`social-icons ${compact ? "compact" : ""} ${className}`}
      aria-label="Social links"
    >
      {socialLinks.map((item) => (
        <a href={item.href} key={item.label} aria-label={item.label}>
          <BrandIcon name={item.icon} />
        </a>
      ))}
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <input id="nav-toggle" className="nav-toggle" type="checkbox" />
      <div className="shell nav-shell">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="nav-cta" href="/contact">
          Book a call
        </Link>
        <label className="menu-button" htmlFor="nav-toggle" aria-label="Open navigation">
          <span />
          <span />
        </label>
      </div>
      <aside className="mobile-drawer" aria-label="Mobile navigation">
        <div className="mobile-nav-head">
          <Logo />
          <label htmlFor="nav-toggle" aria-label="Close navigation">
            <X size={18} />
          </label>
        </div>
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
        <div className="mobile-nav-actions">
          <Link className="btn btn-gold" href="/contact">
            Book a call
            <ArrowRight size={16} />
            </Link>
            <a className="btn btn-ghost mobile-whatsapp-btn" href={whatsappUrl}>
              WhatsApp
              <BrandIcon name="whatsapp" />
            </a>
            <SocialIcons compact className="mobile-social-row" />
        </div>
      </aside>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Logo />
          <p>
            Structure, clarity, and control for businesses ready to outgrow
            their owner's expectations.
          </p>
          <SocialIcons />
        </div>
        <div>
          <h3>Services</h3>
          {services.slice(0, 5).map((item) => (
            <Link href="/services" key={item.title}>
              {item.title}
            </Link>
          ))}
        </div>
        <div>
          <h3>Company</h3>
          <Link href="/about">About</Link>
          <Link href="/how-it-works">Process</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/contact">Book a call</Link>
        </div>
        <div>
          <h3>Get in touch</h3>
          <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
          <a href={whatsappUrl}>WhatsApp: {phoneDisplay}</a>
          <span>Mon-Fri, 9am-5pm WAT</span>
          <span>Online consultations</span>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>Copyright 2026 Smartstarts Solutions LTD</span>
        <span>Built on structure. Made in Nigeria.</span>
      </div>
    </footer>
  );
}

export function ButtonLink({ href, children, tone = "gold", icon = "arrow" }) {
  const Icon = icon === "message" || icon === "whatsapp" ? null : ArrowRight;
  return (
    <Link className={`btn btn-${tone}`} href={href}>
      <span>{children}</span>
      {icon === "message" || icon === "whatsapp" ? <BrandIcon name="whatsapp" /> : <Icon size={16} />}
    </Link>
  );
}

export function ExternalButton({ href, children, tone = "outline", icon = "arrow" }) {
  const Icon = icon === "message" || icon === "whatsapp" ? null : ArrowUpRight;
  return (
    <a className={`btn btn-${tone}`} href={href}>
      <span>{children}</span>
      {icon === "message" || icon === "whatsapp" ? <BrandIcon name="whatsapp" /> : <Icon size={16} />}
    </a>
  );
}

export function SectionLabel({ number = "01", children }) {
  return (
    <div className="section-label">
      <span>No. {number}</span>
      <i />
      <strong>{children}</strong>
    </div>
  );
}

export function SplitTitle({ children, accent }) {
  return (
    <h2 className="split-title">
      {children} {accent ? <em>{accent}</em> : null}
    </h2>
  );
}

export function TickerStrip() {
  return (
    <div className="ticker-strip" aria-label="Smartstarts focus areas">
      <div>
        {[...tickerItems, ...tickerItems].map((item, index) => (
          <span key={`${item}-${index}`}>
            {item}
            <Circle size={9} />
          </span>
        ))}
      </div>
    </div>
  );
}

export function ImageTile({ src, alt, label, tall = false }) {
  return (
    <figure className={`image-tile ${tall ? "tall" : ""}`}>
      <img src={src} alt={alt} />
      {label ? <figcaption>{label}</figcaption> : null}
    </figure>
  );
}

export function HeroVisual() {
  return (
    <div className="hero-visual">
      <ImageTile
        src={visualImages.finance}
        alt="Finance documents and business planning"
        label="A field guide for founders who stopped trusting their guesswork."
      />
      <div className="hero-stat hero-stat-top">
        <small>Cash clarity</small>
        <strong>7-day review</strong>
      </div>
      <div className="hero-stat hero-stat-bottom">
        <small>Control status</small>
        <strong>Ready to scale</strong>
      </div>
      <div className="hero-note">
        <span>"</span>
        <p>Numbers should tell the owner what is true before pressure does.</p>
      </div>
    </div>
  );
}

export function ServicesGrid({ limit }) {
  const items = limit ? services.slice(0, limit) : services;
  return (
    <div className="services-grid">
      {items.map((item, index) => (
        <article className="service-card" key={item.title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <small>{item.kicker}</small>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

export function ProcessList({ compact = false }) {
  return (
    <div className={`process-list ${compact ? "compact" : ""}`}>
      {processSteps.map((step, index) => (
        <article className="process-item" key={step.title}>
          <span>{["i", "ii", "iii", "iv", "v"][index]}</span>
          <div>
            <small>
              {String(index + 1).padStart(2, "0")} - {step.title}
            </small>
            <h3>{compact ? step.short : step.title}</h3>
            {!compact ? <p>{step.text}</p> : null}
          </div>
          <Check size={15} />
        </article>
      ))}
    </div>
  );
}

export function BeforeAfter() {
  const beforeData = [42, 58, 39, 64, 46, 53, 37, 61, 44, 50, 35, 56];
  const afterData = [28, 34, 39, 45, 51, 56, 63, 68, 74, 80, 87, 93];
  const before = [
    "No idea what the books actually say",
    "Losing money in places you can't see",
    "Decisions made on feeling, not data",
    "Compliance is a year-end panic",
  ];
  const after = [
    "Clear view of every cedi, naira, rand",
    "Money you were losing is recovered",
    "Decisions backed by structured data",
    "Compliance-ready every single month",
  ];

  return (
    <div className="before-after">
      <article className="compare-card before">
        <div className="compare-head">
          <span>Before</span>
          <small>Running on guesswork</small>
        </div>
        <MiniLineChart
          data={beforeData}
          tone="before"
          label="Unstable financial visibility"
        />
        {before.map((item) => (
          <p key={item}>
            <span className="compare-marker bad">x</span>
            {item}
          </p>
        ))}
      </article>
      <article className="compare-card after">
        <div className="compare-head">
          <span>After</span>
          <small>Running on real numbers</small>
        </div>
        <MiniLineChart
          data={afterData}
          tone="after"
          label="Improving financial control"
        />
        {after.map((item) => (
          <p key={item}>
            <span className="compare-marker good">✓</span>
            {item}
          </p>
        ))}
      </article>
    </div>
  );
}

function MiniLineChart({ data, tone, label }) {
  const width = 320;
  const height = 122;
  const padding = 14;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data
    .map((value, index) => {
      const x = padding + (index / (data.length - 1)) * (width - padding * 2);
      const y = height - padding - ((value - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");
  const areaPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;

  return (
    <div className={`mini-chart ${tone}`} role="img" aria-label={label}>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={`chart-fill-${tone}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <g className="chart-grid" aria-hidden="true">
          <line x1={padding} y1="30" x2={width - padding} y2="30" />
          <line x1={padding} y1="62" x2={width - padding} y2="62" />
          <line x1={padding} y1="94" x2={width - padding} y2="94" />
        </g>
        <polygon className="chart-area" points={areaPoints} fill={`url(#chart-fill-${tone})`} />
        <polyline className="chart-line" points={points} />
        {data.map((value, index) => {
          if (tone === "before") {
            return null;
          }
          if (index !== data.length - 1 && index !== data.length - 2) {
            return null;
          }
          const x = padding + (index / (data.length - 1)) * (width - padding * 2);
          const y = height - padding - ((value - min) / range) * (height - padding * 2);
          return <circle className="chart-dot" cx={x} cy={y} r="4" key={`${tone}-${index}`} />;
        })}
      </svg>
    </div>
  );
}

export function TestimonialFeature() {
  const item = testimonials[0];
  return (
    <section className="testimonial-feature">
      <div className="shell">
        <SectionLabel number="04">What clients say</SectionLabel>
        <blockquote>
          I always thought my business wasn't making enough - turns out I just had
          <em> no structure to see the truth.</em> They found money I didn't even
          know I was losing.
        </blockquote>
        <div className="testimonial-meta">
          <span>{item.name.slice(0, 2)}</span>
          <div>
            <strong>{item.name}</strong>
            <small>{item.role}</small>
          </div>
          <p>01 / {String(testimonials.length).padStart(2, "0")}</p>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsGrid() {
  return (
    <div className="testimonial-grid">
      {testimonials.map((item, index) => (
        <article className="quote-card" key={item.name}>
          <span>"</span>
          <p>{item.quote}</p>
          <strong>{item.name}</strong>
          <small>{item.role}</small>
          <i>{String(index + 1).padStart(2, "0")}</i>
        </article>
      ))}
    </div>
  );
}

export function BookingCard() {
  const calUrl = process.env.NEXT_PUBLIC_CAL_URL;

  return (
    <div className="booking-card">
      {calUrl ? (
        <>
          <div className="booking-head">
            <div>
              <small>Cal.com booking</small>
              <strong>Pick a time</strong>
            </div>
            <a href={calUrl} target="_blank" rel="noreferrer">
              Open
              <ArrowUpRight size={15} />
            </a>
          </div>
          <iframe
            className="cal-embed"
            src={calUrl}
            title="Book a Smartstarts consultation"
            loading="lazy"
          />
        </>
      ) : (
        <div className="cal-pending">
          <small>Cal.com setup pending</small>
          <strong>Booking calendar connects here.</strong>
          <p>
            Add your Cal.com event link to <code>NEXT_PUBLIC_CAL_URL</code> and
            this panel will become a live booking embed.
          </p>
          <a className="btn btn-gold" href={whatsappUrl}>
            Book on WhatsApp
            <BrandIcon name="whatsapp" />
          </a>
        </div>
      )}
    </div>
  );
}

export function CTASection() {
  return (
    <section className="cta-section">
      <div className="shell cta-grid">
        <div>
          <SectionLabel number="05">Let's begin</SectionLabel>
          <h2>
            From <em>disorder</em> to <strong>structure.</strong>
          </h2>
          <p>
            Free 30-minute consultation. We will show you exactly what's
            missing in your financial structure - no pressure, no pitch.
          </p>
          <div className="button-row">
            <ButtonLink href="/contact">Pick a time</ButtonLink>
            <ExternalButton href={whatsappUrl} tone="ghost" icon="message">
              Send enquiry
            </ExternalButton>
          </div>
        </div>
        <BookingCard />
      </div>
    </section>
  );
}

export function PageHero({ label, title, accent, text, image, imageAlt }) {
  return (
    <section className="page-hero">
      <div className="shell page-hero-grid">
        <div>
          <SectionLabel number="00">{label}</SectionLabel>
          <h1>
            {title} {accent ? <em>{accent}</em> : null}
          </h1>
          <p>{text}</p>
        </div>
        <ImageTile src={image || visualImages.meeting} alt={imageAlt || label} tall />
      </div>
    </section>
  );
}
