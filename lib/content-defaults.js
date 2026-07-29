// Default site content. The live site merges rows from the Supabase
// `site_content` table over this object, so anything the owner has not
// edited yet falls back to the copy below. Keys mirror the admin tabs.

export const contentDefaults = {
  general: {
    contact: {
      email: "contact@smartstartssolutions.com",
      phoneDisplay: "07088353212",
      whatsappNumber: "2347088353212",
      whatsappMessage:
        "Hello Smartstarts Solutions, I would like to book a free consultation.",
      instagramUrl: "https://www.instagram.com/smartstarts_solutions/",
      facebookUrl: "https://www.facebook.com/smartstarts_solutions/",
      linkedinUrl: "https://www.linkedin.com/company/smartstarts-solutions/",
    },
    nav: {
      items: [
        { label: "Process", href: "/how-it-works" },
        { label: "Services", href: "/services" },
        { label: "Resources", href: "/resources" },
        { label: "About", href: "/about" },
      ],
      ctaLabel: "Book a call",
    },
    footer: {
      blurb:
        "Structure, clarity, and control for businesses ready to outgrow their owner's expectations.",
      hoursLine: "Mon-Fri, 9am-5pm WAT",
      modeLine: "Online consultations",
      copyright: "Copyright 2026 Smartstarts Solutions LTD",
      tagline: "Built on structure. Made in Nigeria.",
    },
    cta: {
      label: "Let's begin",
      titleLead: "From",
      titleAccent: "disorder",
      titleEnd: "to structure.",
      text: "Free 30-minute consultation. We will show you exactly what's missing in your financial structure - no pressure, no pitch.",
      primaryLabel: "Pick a time",
      secondaryLabel: "Send enquiry",
    },
    images: {
      founder: "/images/founder.jpg",
      finance: "/images/finance.jpg",
      team: "/images/team.jpg",
      meeting: "/images/meeting.jpg",
      workspace: "/images/workspace.jpg",
      documents: "/images/documents.jpg",
    },
  },

  home: {
    hero: {
      metaLine: "Est. 2024 - Online - Pan-Africa",
      titleLead: "You're making money.",
      titleAccent: "Where is it?",
      text: "We don't hand you bookkeeping reports and disappear. We come into the business, sit with you, spread the spreadsheets, and build the financial systems that should have existed from day one.",
      primaryLabel: "Book a free consultation",
      whatsappLabel: "WhatsApp",
      imageCaption:
        "A field guide for founders who stopped trusting their guesswork.",
      statTopLabel: "Cash clarity",
      statTopValue: "7-day review",
      statBottomLabel: "Control status",
      statBottomValue: "Ready to scale",
      note: "Numbers should tell the owner what is true before pressure does.",
    },
    ticker: {
      items: [
        "Finance flows",
        "Compliance frameworks",
        "Asset protection",
        "Control systems",
        "Founder visibility",
        "Growth readiness",
      ],
    },
    problem: {
      label: "The problem",
      titleLead: "Most businesses don't fail from lack of revenue. They fail from",
      titleAccent: "lack of structure.",
      cards: [
        {
          quote: "Sales are up but I have no idea where the cash is going.",
          label: "The cashflow blur",
          featured: false,
        },
        {
          quote:
            "I'm running everything from my head. If I step away, things break.",
          label: "The founder bottleneck",
          featured: true,
        },
        {
          quote: "I want to scale but I'm scared of what an audit would find.",
          label: "The compliance dread",
          featured: false,
        },
      ],
    },
    processIntro: {
      label: "The process",
      titleLead: "Five steps.",
      titleAccent: "One outcome.",
      text: "From the first call to ongoing advisory, here's exactly how we move you from disorder to structure.",
    },
    difference: {
      label: "The difference",
      titleLead: "Before us,",
      titleAccent: "and",
      titleEnd: "after.",
      beforeTitle: "Before",
      beforeSubtitle: "Running on guesswork",
      beforeChartLabel: "Unstable financial visibility",
      beforePoints: [
        "No idea what the books actually say",
        "Losing money in places you can't see",
        "Decisions made on feeling, not data",
        "Compliance is a year-end panic",
      ],
      afterTitle: "After",
      afterSubtitle: "Running on real numbers",
      afterChartLabel: "Improving financial control",
      afterPoints: [
        "Clear view of every cedi, naira, rand",
        "Money you were losing is recovered",
        "Decisions backed by structured data",
        "Compliance-ready every single month",
      ],
    },
    testimonialFeature: {
      label: "What clients say",
      quoteLead:
        "I always thought my business wasn't making enough - turns out I just had",
      quoteAccent: "no structure to see the truth.",
      quoteEnd: "They found money I didn't even know I was losing.",
    },
    moreNotes: {
      label: "More client notes",
    },
    testimonials: {
      items: [
        {
          quote:
            "I always thought my business wasn't making enough - turns out I just had no structure to see the truth. They found money I didn't even know I was losing. Working with them was a turning point.",
          name: "Monica N.",
          role: "Business owner, Lagos",
        },
        {
          quote:
            "What I love is that they don't just hand you reports and leave. They build the systems with you and make sure you can actually run them. Professional, reliable, and genuinely invested in seeing you grow.",
          name: "Cynthia E.",
          role: "Creative entrepreneur",
        },
        {
          quote:
            "For the first time, I actually understand my own numbers. Before now, I was running on guesswork. They came in, set up a system I could follow, and suddenly everything made sense. My business finally feels like it's under control.",
          name: "Anonymous",
          role: "Growing service business",
        },
      ],
    },
    why: {
      label: "Why it matters",
      titleLead: "The owner should see the truth",
      titleAccent: "before",
      titleEnd: "the business forces it.",
      text: "Smartstarts turns scattered financial habits into visible flows, useful controls, and recurring review rhythms. The result is a business the founder can actually lead.",
      imageCaption: "Built with owners, not dropped as documents.",
      benefits: [
        {
          title: "Financial clarity",
          text: "See cash, profit, obligations, and weak points without chasing scraps.",
        },
        {
          title: "Stronger controls",
          text: "Put simple rules around spending, collections, approvals, and records.",
        },
        {
          title: "Compliance rhythm",
          text: "Keep policies, documents, and review habits ready before pressure arrives.",
        },
        {
          title: "Owner confidence",
          text: "Make hiring, funding, expansion, and pricing decisions with current numbers.",
        },
      ],
    },
    servicesIntro: {
      label: "Services",
      buttonLabel: "View all services",
      titleLead: "The finance backbone for founders ready to",
      titleAccent: "stop guessing.",
    },
  },

  services: {
    hero: {
      label: "Services",
      titleLead: "Financial systems for businesses ready to",
      titleAccent: "stop guessing.",
      text: "We build the structures that help founders see what is happening, prevent avoidable losses, stay compliant, and make better growth decisions.",
    },
    intro: {
      label: "The work",
      titleLead: "Every service is designed to make money movement",
      titleAccent: "visible.",
    },
    items: [
      {
        title: "Finance flow setup",
        kicker: "Money movement",
        text: "We map how money enters, moves, gets approved, gets recorded, and becomes visible to the owner.",
      },
      {
        title: "Compliance frameworks",
        kicker: "Rules that work",
        text: "We create practical policies, checklists, and documentation habits that a growing team can sustain.",
      },
      {
        title: "Control systems",
        kicker: "Leak prevention",
        text: "We design checks for spending, collections, approvals, records, and recurring financial decisions.",
      },
      {
        title: "Business process design",
        kicker: "Team clarity",
        text: "We turn informal founder-led routines into workflows your team can follow without constant supervision.",
      },
      {
        title: "Monitoring and advisory",
        kicker: "Ongoing review",
        text: "We stay close after setup, reviewing the system and tightening weak points as the business changes.",
      },
      {
        title: "Growth readiness",
        kicker: "Scale discipline",
        text: "We help founders understand what the numbers are saying before they hire, expand, borrow, or raise funding.",
      },
    ],
    bestFit: {
      label: "Best fit",
      titleLead: "Built for founders who have outgrown",
      titleAccent: "informal approvals.",
      text: "Smartstarts is best for revenue-generating businesses where the owner can feel the gap: numbers are unclear, decisions are too founder-dependent, records are scattered, or growth is creating risk faster than structure.",
      pills: [
        "Revenue-generating startups",
        "Growing small businesses",
        "Teams preparing for hiring",
        "Founders preparing for expansion",
      ],
      imageCaption: "The system should be simple enough to run every week.",
    },
  },

  process: {
    hero: {
      label: "The process",
      titleLead: "A clear path from disorder to",
      titleAccent: "control.",
      text: "Every engagement starts by finding where the business is leaking clarity, money, accountability, or compliance discipline.",
    },
    intro: {
      label: "Five steps",
      titleLead: "One system your business can",
      titleAccent: "actually run.",
      text: "The work is deliberately practical. We diagnose, build, install, prepare, and stay close enough to keep the structure useful.",
    },
    steps: [
      {
        title: "Assessment",
        short: "Look under the hood",
        text: "We review your current financial habits, tools, records, pain points, and decision flow.",
      },
      {
        title: "Structure",
        short: "Build the foundation",
        text: "We create the financial structure, policies, workflows, and reporting rhythm your business needs.",
      },
      {
        title: "Control",
        short: "Flows you can run",
        text: "We install spending, approval, documentation, and visibility controls your team can sustain.",
      },
      {
        title: "Compliance",
        short: "Year-round ready",
        text: "We organize the policies, records, and checks that reduce risk and prepare the business for growth.",
      },
      {
        title: "Advisory",
        short: "In your corner",
        text: "We keep reviewing the system with you so the structure remains useful as the business changes.",
      },
    ],
    outro: {
      label: "What you leave with",
      titleLead: "Routines, controls, and decision habits - not a report that",
      titleAccent: "sits idle.",
      text: "You leave with mapped finance flows, practical approvals, documentation rhythm, compliance checks, and a monitoring plan the business can keep using.",
      imageCaption: "A finance operating system should make decisions easier.",
    },
  },

  resources: {
    hero: {
      label: "Resources",
      titleLead: "Practical finance thinking for founders who want",
      titleAccent: "control.",
      text: "Starter resources for business owners who want to understand their numbers, prevent leakages, and make better decisions.",
    },
    intro: {
      label: "Field notes",
      titleLead: "Short guides for the moments when the numbers stop making",
      titleAccent: "sense.",
      buttonLabel: "Request resource",
    },
    items: [
      {
        title: "The founder's weekly finance control checklist",
        type: "Checklist",
        text: "A simple rhythm for reviewing cash, receivables, expenses, and decisions before problems compound.",
      },
      {
        title: "What to fix before your business starts hiring",
        type: "Guide",
        text: "The systems and controls that help founders stop carrying every operational decision alone.",
      },
      {
        title: "How money leaks hide inside small businesses",
        type: "Insight",
        text: "Common weak spots in pricing, approvals, collections, purchases, and informal reporting.",
      },
      {
        title: "Compliance without panic",
        type: "Field note",
        text: "How to keep records and routines clean enough that review season does not become a rescue mission.",
      },
    ],
    philosophy: {
      label: "Resource philosophy",
      titleLead: "Useful finance advice should create a rhythm, not another",
      titleAccent: "vague reminder.",
      text: "Every resource is designed to help a founder review one part of the business more clearly: cash, receivables, expenses, approvals, records, or decisions.",
      imageCaption: "Clarity starts when the weekly review becomes visible.",
    },
  },

  about: {
    hero: {
      label: "About Smartstarts",
      titleLead: "We help founders move from survival mode to",
      titleAccent: "structured growth.",
      text: "Smartstarts Solutions partners with revenue-generating startups and small businesses that need financial clarity, stronger controls, better compliance, and systems that can scale.",
    },
    belief: {
      label: "Our belief",
      titleLead: "A business that cannot track its numbers is not running. It is",
      titleAccent: "guessing.",
      paragraphs: [
        "Finance is not back-office paperwork. It is the control system founders need to make confident decisions. We come in close enough to understand how the business actually works, then build systems that owners and teams can keep using.",
        "The work is practical: finance flows, compliance habits, responsibilities, review rhythms, and simple controls that protect the business before it gets larger.",
      ],
    },
    different: {
      label: "What makes us different",
      titleLead: "We build systems,",
      titleAccent: "not just records.",
      text: "Many financial services stop at bookkeeping and reports. We provide hands-on implementation: coming into the business, setting up practical structures, and making sure the owner and team can keep using them.",
      pills: [
        "Standardized finance processes",
        "Practical compliance habits",
        "Clear owner visibility",
        "Controls the team can sustain",
      ],
      imageCaption: "Systems that match how the business really operates.",
    },
    values: [
      {
        title: "Who we serve",
        text: "Startups, small businesses, and growing founders who are making money but do not yet have the structures to protect growth.",
      },
      {
        title: "How we work",
        text: "We assess the current flow, create the missing structure, and help the team adopt it without turning finance into theater.",
      },
      {
        title: "What success looks like",
        text: "Clear numbers, fewer leaks, stronger compliance, reduced founder overwhelm, and a business that can grow beyond informal habits.",
      },
    ],
  },

  contact: {
    hero: {
      label: "Book consultation",
      titleLead: "Let's find the gaps in your",
      titleAccent: "financial system.",
      text: "Tell us what is happening in your business. We will review your current situation and help you understand the structures you need next.",
    },
    form: {
      buttonLabel: "Send enquiry",
    },
  },
};

export function buildWhatsappUrl(contact) {
  const number = (contact?.whatsappNumber || "").replace(/[^0-9]/g, "");
  const message = contact?.whatsappMessage || "";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
