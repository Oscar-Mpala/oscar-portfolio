export type ProjectCategory = 'website' | 'webapp' | 'hardware';

export type ProjectBuildType = 'Client Build' | 'Interactive Showcase' | 'Web App';

export type PackageTier = 'starter' | 'professional' | 'premium';

export interface PackageTierMeta {
  id: PackageTier;
  label: string;
  priceRange: string;
  description: string;
}

export const PACKAGE_TIERS: PackageTierMeta[] = [
  {
    id: 'starter',
    label: 'Starter Tier',
    priceRange: '$100',
    description: 'Focused business landing pages and lead-capture sites built to establish credibility fast.'
  },
  {
    id: 'professional',
    label: 'Professional Tier',
    priceRange: '$250',
    description: 'Interactive service platforms with live USD quote estimators, booking workflows, and WhatsApp handoffs.'
  },
  {
    id: 'premium',
    label: 'Premium & Custom Tier',
    priceRange: '$500+',
    description: 'Multi-vendor marketplaces, searchable directories, and custom offline-first web applications.'
  }
];

export interface ProjectCaseStudy {
  bottleneck: string;
  solution: string[];
  localIntegration: string;
  ctaLabel: string;
  whatsappPrompt: string;
}

export interface ProjectCategoryMeta {
  id: ProjectCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export const PROJECT_CATEGORIES: ProjectCategoryMeta[] = [
  {
    id: 'website',
    label: 'Client Websites',
    shortLabel: 'Websites',
    description: 'High-converting commercial websites, e-commerce builds, and landing pages.'
  },
  {
    id: 'webapp',
    label: 'Web Apps & Tools',
    shortLabel: 'Web Apps',
    description: 'Interactive frontend applications, offline-first PWAs, and productivity tools.'
  },
  {
    id: 'hardware',
    label: 'Engineering & Hardware',
    shortLabel: 'Engineering',
    description: 'Embedded systems, circuit schematics, and technical documentation.'
  }
];

export interface HardwareEquation {
  label: string;
  latex: string;
  note?: string;
}

export interface HardwareFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface HardwareTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface HardwareCallout {
  title: string;
  body: string;
  tone?: 'info' | 'warning' | 'success';
}

export interface HardwareArticleSection {
  id: string;
  navLabel?: string;
  kicker?: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  equations?: HardwareEquation[];
  figures?: HardwareFigure[];
  tables?: HardwareTable[];
  callouts?: HardwareCallout[];
}

export interface HardwareArticleData {
  domain?: string;
  subtitle: string;
  role?: string;
  supervision?: string;
  credits?: string;
  reportCoverUrl?: string;
  author?: string;
  context?: string;
  date: string;
  topics: string[];
  specs: { label: string; value: string }[];
  sections: HardwareArticleSection[];
}

export const initialSiteInfo = {
  email: "oscaranashempala@gmail.com",
  instagram: "https://www.instagram.com/oscarmpala.dev/",
  linkedin: "https://linkedin.com/in/oscarmpala05",
  whatsapp: "https://wa.me/263790912255?text=Hi%20Oscar%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
};

export const initialHeroData = {
  title: "Turning Business Ideas Into Working Web Apps.",
  subtitle: "I build marketplaces, dashboards, and business tools from the database up to the interface."
};

export const initialAboutData = {
  bio: "I’m a full-stack web developer and Electronic Engineering student at NUST in Zimbabwe. I build websites and web apps for businesses and individuals, either custom-built or on WordPress depending on what the job needs. Each one comes with a clean, professional interface and security built into the backend all at affordable rates. It all starts with a conversation about what you need, by call, message, or in person if you’re nearby. From there, I’ll tell you plainly what it will take and what it will cost."
};

export const initialSkillsData = [
  "HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript",
  "React.js", "Next.js", "Tailwind CSS",
  "Node.js", "PostgreSQL", "MongoDB", "REST APIs", "WordPress", "WooCommerce", "Dokan", "Elementor",
];

export const initialProjectsData = [
  {
    id: "tradeaxis",
    category: "website" as ProjectCategory,
    packageTier: "premium" as PackageTier,
    buildType: "Client Build" as ProjectBuildType,
    title: "Trade Axis: Multi-Vendor E-Commerce Marketplace",
    thumbnailUrl: "/projects/tradeaxis/thumbnail.webp",
    gallery: [
      "/projects/tradeaxis/thumbnail.webp",
      "/projects/tradeaxis/gallery1.webp",
      "/projects/tradeaxis/gallery2.webp"
    ],
    shortDesc: "A multi-vendor marketplace with independent seller dashboards and Paynow checkout supporting EcoCash, Zimswitch, and automated commission splits.",
    longDesc: "Trade Axis lets multiple independent sellers run their own storefronts under one marketplace. Built on WordPress, WooCommerce, and Dokan, each vendor gets a dedicated frontend dashboard to manage stock, shipping rules, and order fulfillment without touching the main admin panel. A custom Paynow API integration processes local Zimbabwean payment methods—including EcoCash and Zimswitch—and handles commission splitting automatically at checkout.",
    caseStudy: {
      bottleneck: "Multi-seller retail brands struggle to onboard independent vendors, split payouts accurately, and accept local Zimbabwean payments on one unified storefront.",
      solution: [
        "Built independent frontend vendor dashboards via Dokan so sellers manage stock, shipping rules, and orders without admin access.",
        "Configured automated commission splitting at checkout across multiple storefronts.",
        "Delivered a responsive multi-vendor catalog structured for mobile browsing."
      ],
      localIntegration: "Custom Paynow API integration processes EcoCash and Zimswitch natively alongside standard checkout.",
      ctaLabel: "Explore Live Marketplace",
      whatsappPrompt: "Hi Oscar, I saw Trade Axis on oscarmpala.co.zw and want to discuss a custom e-commerce or marketplace build."
    } satisfies ProjectCaseStudy,
    techStack: ["WordPress", "WooCommerce", "Dokan", "Elementor", "Paynow API", "PHP"],
    briefDocUrl: "/projects/tradeaxis/tradeaxis-report.pdf",
    githubUrl: "",
    liveUrl: "https://tradeaxis.store"
  },
  {
    id: "kova-solar",
    category: "website" as ProjectCategory,
    packageTier: "professional" as PackageTier,
    buildType: "Interactive Showcase" as ProjectBuildType,
    title: "Kova Solar: Residential Solar Lead-Gen Platform",
    thumbnailUrl: "/projects/kova-solar/thumbnail.webp",
    gallery: [
      "/projects/kova-solar/thumbnail.webp",
      "/projects/kova-solar/estimator.webp",
      "/projects/kova-solar/installs-gallery.webp",
      "/projects/kova-solar/quote-handoff.webp"
    ],
    shortDesc: "A lead-generating website and interactive USD solar sizing tool built to pre-qualify homeowners and turn browsers into ready-to-quote WhatsApp inquiries.",
    longDesc: "Built to show how service and engineering businesses can turn website visitors into pre-qualified leads, Kova Solar goes beyond a static digital brochure. Instead of asking homeowners to guess technical specs, an interactive sizing engine lets them tap the appliances they want powered during load-shedding—such as borehole pumps, fridges, Starlink, or geysers—to see a realistic inverter, LiFePO4 battery, and solar array recommendation with an estimated USD budget. A transparent breakdown drawer explains the sizing assumptions to build buyer confidence, while a filterable project gallery lets prospects inspect past builds and hardware specs. With one click, the calculated setup attaches straight to the quote form, delivering structured, ready-to-action briefs via WhatsApp or phone. Built with React, TypeScript, and Tailwind CSS, the site features a sticky mobile estimator bar and optimized WebP assets for fast loading on mobile data.",
    caseStudy: {
      bottleneck: "Homeowners shopping for backup power rarely know what inverter kVA or battery bank they need, leading to slow, unqualified sales inquiries.",
      solution: [
        "Built an interactive appliance selector covering fridges, borehole pumps, Starlink, and geysers.",
        "Outputs a realistic inverter, LiFePO4 battery, and panel recommendation with a live USD budget and sizing assumptions drawer.",
        "Added a filterable installations gallery and sticky mobile estimator bar."
      ],
      localIntegration: "Sized for Zimbabwean load-shedding profiles and attaches the calculated setup directly into a formatted +263 WhatsApp quote brief.",
      ctaLabel: "Test the Live Solar Estimator",
      whatsappPrompt: "Hi Oscar, I saw the Kova Solar demo on oscarmpala.co.zw and want to discuss a lead-gen site with a live USD estimator."
    } satisfies ProjectCaseStudy,
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Lucide Icons"
    ],
    briefDocUrl: "/projects/kova-solar/kova-solar-brief.pdf",
    githubUrl: "https://github.com/Oscar-Mpala/kova-solar.git",
    liveUrl: "https://kovasolar.netlify.app"
  },
  {
    id: 'calder-motor-works',
    category: 'website' as ProjectCategory,
    packageTier: 'professional' as PackageTier,
    buildType: 'Interactive Showcase' as ProjectBuildType,
    title: 'Calder Motor Works: Auto Repair & Service Booking Platform',
    thumbnailUrl: '/projects/calder/hero.webp',
    gallery: [
      '/projects/calder/hero.webp',
      '/projects/calder/services.webp',
      '/projects/calder/booking.webp',
      '/projects/calder/assurance.webp',
      '/projects/calder/testimonials.webp',
      '/projects/calder/contact.webp',
      '/projects/calder/footer.webp',
    ],
    shortDesc:
      'A clean, conversion-focused website for an independent auto repair workshop in Msasa, Harare—featuring upfront USD service menus, a live repair estimator, and structured WhatsApp bay booking.',
    longDesc:
      'Built to show local workshops, mechanics, and service businesses how a clear, modern website turns hesitant browsers into confirmed bookings. Instead of forcing drivers into endless WhatsApp back-and-forth just to ask for basic pricing, Calder Motor Works pairs a fixed-menu Bento service grid with an interactive Repair Estimator that adjusts realistic USD ranges by vehicle class (Compact, Sedan/SUV, 4x4/Bakkie) and parts preference (Aftermarket vs. OEM/Genuine) while automatically preventing Minor/Major service double-billing. Once a driver locks their estimate, the Bay Booking form pre-fills their entire job sheet and generates a ready-to-send WhatsApp booking message with a reference number. Engineered with strict mobile ergonomics—including capped service cards, compact 2-column job chips, swipeable driver reviews, and a scroll-gated sticky mobile summary bar.',
    caseStudy: {
      bottleneck: 'Auto workshops lose hours answering routine pricing calls and WhatsApp messages while drivers hesitate to book without transparent estimates.',
      solution: [
        'Built a live Repair Estimator scaling USD ranges by vehicle class (Compact, Sedan/SUV, 4x4/Bakkie) and parts grade (Aftermarket vs. OEM).',
        'Automatically prevents Minor and Major service double-billing inside the interactive job selector.',
        'Pre-fills a Bay Booking job sheet with a generated reference number and scroll-gated mobile summary bar.'
      ],
      localIntegration: 'Tailored to Msasa, Harare workshop operations with upfront USD service menus and a one-tap +263 WhatsApp bay booking handoff.',
      ctaLabel: 'Test the Live Repair Estimator',
      whatsappPrompt: 'Hi Oscar, I saw the Calder Motor Works demo on oscarmpala.co.zw and want to discuss a service booking site for my business.'
    } satisfies ProjectCaseStudy,
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Lucide React',
    ],
    briefDocUrl: '/docs/calder-motor-works-brief.pdf',
    githubUrl: 'https://github.com/oscaranashempala/calder-motor-works',
    liveUrl: 'https://calder-motor-works.vercel.app',
  },
  {
    id: 'nola-and-bloom',
    category: 'website' as ProjectCategory,
    packageTier: 'professional' as PackageTier,
    buildType: 'Interactive Showcase' as ProjectBuildType,
    title: 'Nola & Bloom: Event Styling & Booking Studio',
    thumbnailUrl: '/projects/nola-and-bloom/thumbnail.webp',
    gallery: [
      '/projects/nola-and-bloom/thumbnail.webp',
      '/projects/nola-and-bloom/quote-builder.webp',
      '/projects/nola-and-bloom/dark-showcase.webp',
      '/projects/nola-and-bloom/steps.webp',
      '/projects/nola-and-bloom/reviews.webp',
    ],
    shortDesc:
      'A service booking and instant USD quote web app built for a Bulawayo luxury picnic, room decor, and curated gifting studio—turning messy WhatsApp catalogue inquiries into pre-priced booking briefs.',
    longDesc:
      'Many local hospitality and event styling businesses lose bookings inside cluttered WhatsApp Business catalogues where flat-rate packages, per-guest minimums, delivery zones, and review screenshots are forced into a basic shopping cart. Nola & Bloom reimagines that workflow as a dedicated, conversion-focused service site.\n\nClients browse four clear service pillars—Intimate Tables for Two, Group Socials, Suite Styling & Sleepovers, and Curated Gifting—inspect exact package inclusions in a slide-over drawer, and build a live USD quote. The pricing engine automatically enforces per-guest minimums (4+, 5+, or 6+ guests), swaps event add-ons and delivery fees dynamically when switching to gift hampers, previews colour palettes live, flags short-notice bookings under 72 hours, and calculates the 50% booking deposit.\n\nInstead of forcing an unfamiliar checkout, one click generates a clean, itemized WhatsApp booking brief (or a custom inspo quote) ready to send directly to the studio—cutting out repetitive pricing DMs while keeping the WhatsApp closing workflow local businesses already rely on.',
    caseStudy: {
      bottleneck: 'Event stylists spend hours answering repetitive pricing, guest-minimum, and delivery-zone DMs before confirming a date.',
      solution: [
        'Built a live USD package builder across four service pillars with slide-over inclusion drawers and live colour-palette previews.',
        'Automatically enforces per-guest minimums (4+, 5+, 6+), flags short-notice dates under 72 hours, and calculates the 50% deposit.',
        'Dynamically calculates Bulawayo suburb setup and gift-hamper delivery zone fees.'
      ],
      localIntegration: 'Outputs a clean, itemized USD quote directly into +263 WhatsApp so clients lock in dates and 50% deposits without manual DM back-and-forth.',
      ctaLabel: 'Test the Live Quote Builder',
      whatsappPrompt: 'Hi Oscar, I saw the Nola & Bloom demo on oscarmpala.co.zw and want to discuss a booking and quote site for my studio.'
    } satisfies ProjectCaseStudy,
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Lucide React',
      'Netlify',
    ],
    briefDocUrl: '',
    githubUrl: 'https://github.com/Oscar-Mpala/nolabloom',
    liveUrl: 'https://nolabloom.netlify.app',
  },
  {
    id: 'maren-dental-clinic',
    category: 'website' as ProjectCategory,
    packageTier: 'professional' as PackageTier,
    buildType: 'Interactive Showcase' as ProjectBuildType,
    title: 'Maren Dental: Private Clinic & Appointment Booking Platform',
    thumbnailUrl: '/projects/maren-dental/maren-dental-thumb.webp',
    gallery: [
      '/projects/maren-dental/maren-dental-thumb.webp',
      '/projects/maren-dental/maren-dental-fan.webp',
      '/projects/maren-dental/maren-dental-service.webp',
      '/projects/maren-dental/maren-dental-booking1.webp',
      '/projects/maren-dental/maren-dental-booking2.webp',
      '/projects/maren-dental/maren-dental-testimonial.webp',
      '/projects/maren-dental/maren-dental-footer.webp',
    ],
    shortDesc:
      'A conversion-focused private dental practice platform for Harare patients featuring an interactive 5-card treatment deck, specialist bios, and a live USD/Medical Aid appointment scheduler with WhatsApp handoff.',
    longDesc:
      'Built to help private dental and medical clinics replace slow brochure sites with an immediate patient-booking engine. Maren Dental Clinic combines warm architectural photography and frosted-glass UI controls with practical local billing workflows: patients explore five core treatments through an interactive arched card fan (flattening into a swipeable carousel on mobile), inspect transparent USD starting fees, and pre-fill a live scheduler directly from any treatment or doctor card. The booking engine includes a same-day toothache emergency triage mode, Zimbabwean medical aid shortfall guidance (CIMAS, First Mutual, Generation Health, Alliance, PSMAS), a floating mobile booking dock, and a one-tap WhatsApp confirmation handoff with generated reference codes.',
    caseStudy: {
      bottleneck: 'Private clinics lose patients to static brochure websites that hide consultation fees and require phone calls just to request an appointment.',
      solution: [
        'Built an interactive 5-card treatment deck with transparent USD starting fees and specialist clinician profiles.',
        'Pre-fills a live appointment scheduler from any treatment or doctor card, including a same-day emergency triage toggle.',
        'Added a floating mobile booking dock for effortless scheduling on phones.'
      ],
      localIntegration: 'Built for Harare patients with Zimbabwean medical aid shortfall guidance (CIMAS, First Mutual, Generation Health, Alliance, PSMAS) and +263 WhatsApp booking confirmations.',
      ctaLabel: 'Test the Live Appointment Scheduler',
      whatsappPrompt: 'Hi Oscar, I saw the Maren Dental demo on oscarmpala.co.zw and want to discuss an appointment booking website.'
    } satisfies ProjectCaseStudy,
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Lucide React',
    ],
    briefDocUrl: '/briefs/maren-dental-clinic-brief.pdf',
    githubUrl: 'https://github.com/oscaranashempala/maren-dental-clinic',
    liveUrl: 'https://maren-dental.netlify.app',
  },
  {
    id: "crest-commercial",
    category: "website" as ProjectCategory,
    packageTier: "premium" as PackageTier,
    buildType: "Interactive Showcase" as ProjectBuildType,
    title: "Crest Commercial: Regional Real Estate Directory",
    thumbnailUrl: "/projects/crest-commercial/thumbnail.webp",
    gallery: [
      "/projects/crest-commercial/thumbnail.webp",
      "/projects/crest-commercial/gallery-1.webp",
      "/projects/crest-commercial/gallery-2.webp"
    ],
    shortDesc: "A commercial property and logistics directory for SADC brokerages, featuring live multi-criteria listing filters and dedicated site specification pages.",
    longDesc: "Built for commercial real estate and logistics brokerages whose buyers and corporate tenants need to shortlist warehouses, office parks, and industrial land without calling an agent for every spec sheet. Visitors filter listings in real time by property type, location, and scale, then open structured detail pages with full site specs and direct inquiry paths. Clean typography and 4:3 photography keep high-value listings easy to scan on both desktop monitors and mobile screens.",
    caseStudy: {
      bottleneck: "Commercial property brokerages force corporate tenants and investors to request static PDFs just to compare warehouse specs, floor areas, and locations.",
      solution: [
        "Built instant multi-criteria client-side filtering by property category, location, and scale.",
        "Structured dedicated property specification pages with 4:3 architectural imagery and clear metric layouts.",
        "Paired every listing with direct brokerage inquiry paths."
      ],
      localIntegration: "Designed around SADC commercial real estate and logistics corridors with lightweight routing for fast browsing on mobile data.",
      ctaLabel: "Test the Live Property Filters",
      whatsappPrompt: "Hi Oscar, I saw the Crest Commercial directory on oscarmpala.co.zw and want to discuss a searchable directory or listing platform."
    } satisfies ProjectCaseStudy,
    techStack: ["React", "Tailwind CSS", "React Router", "Lucide Icons", "Vite"],
    briefDocUrl: "/projects/crest-commercial/crest-commercial-brief.pdf",
    githubUrl: "https://github.com/Oscar-Mpala/crest-commercial.git",
    liveUrl: "https://crestcommercial.netlify.app"
  },
  {
    id: "smart-closet-manager",
    category: "webapp" as ProjectCategory,
    packageTier: "premium" as PackageTier,
    buildType: "Web App" as ProjectBuildType,
    title: "Smart Closet Manager: Offline-First Wardrobe PWA",
    thumbnailUrl: "/projects/closet-app/thumbnail.webp",
    gallery: [
      "/projects/closet-app/thumbnail.webp",
      "/projects/closet-app/dashboard.webp",
      "/projects/closet-app/canvas-builder.webp",
      "/projects/closet-app/calendar-sync.webp",
    ],
    shortDesc: "An installable offline-first wardrobe PWA with a drag-and-drop outfit canvas, algorithmic outfit suggestions, calendar wear-logging, and automatic laundry tracking.",
    longDesc: "An installable Progressive Web App that turns a physical wardrobe into a searchable daily planner—and keeps working without mobile data or Wi-Fi. Users catalogue items in a 1:1 photo grid, assemble looks on an interactive outfit canvas, generate outfit suggestions, log daily wear to a calendar, and track what needs washing. Local IndexedDB storage (Dexie.js) keeps every screen instant offline, while a custom Firebase sync layer reconciles edits and deletions cleanly once the device reconnects.",
    caseStudy: {
      bottleneck: "Most inventory and daily-planning web apps stall or lose user edits the moment mobile data drops.",
      solution: [
        "Built an installable offline-first PWA backed by local IndexedDB storage (Dexie.js) for instant reads and writes.",
        "Added a drag-and-drop outfit canvas, algorithmic outfit suggestions, calendar logging, and automatic laundry tracking.",
        "Engineered a custom Firebase cloud sync engine that reconciles edits and deletions cleanly on reconnect."
      ],
      localIntegration: "Offline-first persistence keeps the app fully usable during intermittent Zimbabwean mobile data or power outages, syncing automatically once signal returns.",
      ctaLabel: "Try the Offline Wardrobe App",
      whatsappPrompt: "Hi Oscar, I saw Smart Closet Manager on oscarmpala.co.zw and want to discuss building a custom web app or offline-first PWA."
    } satisfies ProjectCaseStudy,
    techStack: [
      "React",
      "Tailwind CSS",
      "Dexie.js",
      "Firebase",
      "Vite",
      "Lucide Icons"
    ],
    briefDocUrl: "/projects/closet-app/smart-closet-brief.pdf",
    githubUrl: "https://github.com/Oscar-Mpala/closet-management-web-app.git",
    liveUrl: "https://closetmanager.netlify.app"
  },
  {
    id: "harrison-vance",
    category: "website" as ProjectCategory,
    packageTier: "starter" as PackageTier,
    buildType: "Interactive Showcase" as ProjectBuildType,
    title: "Harrison & Vance Legal: Corporate Landing Page",
    thumbnailUrl: "/projects/hv-lawfirm/thumbnail.webp",
    gallery: [
      "/projects/hv-lawfirm/thumbnail.webp",
      "/projects/hv-lawfirm/gallery-1.webp",
      "/projects/hv-lawfirm/gallery-2.webp"
    ],
    shortDesc: "A lead-generation site for corporate law firms featuring structured practice-area breakdowns and a validated confidential case evaluation form.",
    longDesc: "Designed for corporate law firms and B2B advisory practices that lose qualified inquiries to cluttered brochure sites. The page walks prospective clients through practice areas, firm track-record metrics, and clear consultation steps before leading into a validated confidential case evaluation form that captures structured inquiry details upfront. Built with Next.js and TypeScript for fast mobile loading and clean search indexing.",
    caseStudy: {
      bottleneck: "B2B advisory and law firms lose high-value inquiries when generic brochure sites fail to communicate practice focus or capture structured case details upfront.",
      solution: [
        "Organized corporate practice areas, firm credentials, and consultation steps into a clear executive landing page.",
        "Built a validated confidential case evaluation form to pre-qualify leads before the first call.",
        "Engineered with Next.js and TypeScript for fast mobile loading and clean search indexing."
      ],
      localIntegration: "Built for regional corporate retainers and B2B advisory practices with direct email and WhatsApp consultation follow-up.",
      ctaLabel: "Test the Case Evaluation Flow",
      whatsappPrompt: "Hi Oscar, I saw the Harrison & Vance demo on oscarmpala.co.zw and want to discuss a Starter-tier business landing page."
    } satisfies ProjectCaseStudy,
    techStack: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Lucide React"],
    briefDocUrl: "",
    githubUrl: "https://github.com/Oscar-Mpala/harrisonvance-law-landingpage.git",
    liveUrl: "https://harrisonvance.netlify.app"
  },
  {
    id: "zenith",
    category: "website" as ProjectCategory,
    packageTier: "professional" as PackageTier,
    buildType: "Interactive Showcase" as ProjectBuildType,
    title: "ZENITH: Mechanical Keyboard E-Commerce Storefront",
    thumbnailUrl: "/projects/zenith/thumbnail.webp",
    gallery: [
      "/projects/zenith/thumbnail.webp",
      "/projects/zenith/gallery-1.webp",
      "/projects/zenith/gallery-2.webp"
    ],
    shortDesc: "A direct-to-consumer storefront for custom mechanical keyboards, featuring live catalog filtering, a working shopping cart, and a validated checkout flow.",
    longDesc: "A dark-theme online storefront built for specialty hardware brands selling configurable kits and accessories such as the Portal-65 Gasket Kit and keycap sets. Shoppers filter products dynamically by category, manage quantities in a persistent shopping cart, and step through a validated checkout flow—demonstrating how niche retail brands can present technical product specs cleanly without heavy e-commerce templates.",
    caseStudy: {
      bottleneck: "Specialty retail and hardware brands often get stuck in bloated store templates that hide technical specs and slow down product browsing.",
      solution: [
        "Built a dark-theme product storefront with live category filtering for configurable kits and accessories.",
        "Implemented a persistent React Context shopping cart with instant quantity and total calculations.",
        "Added a validated checkout flow tailored to niche direct-to-consumer retail."
      ],
      localIntegration: "Lightweight storefront architecture ready to connect to Paynow, EcoCash, or WhatsApp order confirmation for local retailers.",
      ctaLabel: "View Storefront Specs",
      whatsappPrompt: "Hi Oscar, I saw the ZENITH storefront on oscarmpala.co.zw and want to discuss an online shop for my products."
    } satisfies ProjectCaseStudy,
    techStack: ["React", "Tailwind CSS", "Context API", "Lucide React"],
    briefDocUrl: "/projects/zenith/zenith-brief.pdf",
    githubUrl: "https://github.com/Oscar-Mpala/zenith-mechanical-keyboards-ecommerce.git",
    liveUrl: ""
  },
  {
    id: "proflow",
    category: "webapp" as ProjectCategory,
    packageTier: "professional" as PackageTier,
    buildType: "Web App" as ProjectBuildType,
    title: "ProFlow Enterprise: Drag-and-Drop Kanban Board",
    thumbnailUrl: "/projects/proflow/thumbnail.webp",
    gallery: [
      "/projects/proflow/thumbnail.webp",
      "/projects/proflow/dashboard.webp"
    ],
    shortDesc: "A lightweight team task board with drag-and-drop workflow columns (To Do, In Progress, Done) and automatic browser persistence.",
    longDesc: "A focused Kanban workspace built for teams that want clear task visibility without paying for bloated project management suites. Users create, organize, and drag tasks smoothly across To Do, In Progress, and Done columns via @dnd-kit, with every board state saved automatically to localStorage so work stays intact across browser sessions.",
    caseStudy: {
      bottleneck: "Small teams often pay for complex project management suites when they only need a fast, clear board to track active deliverables.",
      solution: [
        "Built a drag-and-drop Kanban board using @dnd-kit across To Do, In Progress, and Done columns.",
        "Added automatic localStorage persistence so boards stay intact across refreshes without login friction.",
        "Kept the interface distraction-free for rapid daily task updates."
      ],
      localIntegration: "Zero-latency client-side workflow that stays responsive on low-bandwidth connections and can extend into a multi-user backend.",
      ctaLabel: "View Board Architecture",
      whatsappPrompt: "Hi Oscar, I saw ProFlow Enterprise on oscarmpala.co.zw and want to discuss a custom internal tool or dashboard."
    } satisfies ProjectCaseStudy,
    techStack: ["React", "Tailwind CSS", "@dnd-kit", "localStorage"],
    briefDocUrl: "/projects/proflow/proflow-brief.pdf",
    githubUrl: "",
    liveUrl: ""
  },
  {
    id: "eee3106-central-pivot",
    category: "hardware" as ProjectCategory,
    title: "Microcontroller-Controlled 3-Sector Central Pivot Irrigation System",
    thumbnailUrl: "/projects/eee3106/oled-states.jpg",
    gallery: ["/projects/eee3106/oled-states.jpg"],
    shortDesc:
      "A non-blocking ATmega328P finite state machine supervising a 400 V three-phase reversing DOL motor starter with three-zone soil moisture hysteresis, 10 s spin-down protection, and live OLED telemetry.",
    longDesc: "",
    techStack: [
      "ATmega328P",
      "C++ FSM",
      "3-Phase DOL",
      "Opto-Isolation",
      "SSD1306 OLED",
      "Proteus",
    ],
    briefDocUrl: "/docs/EEE3106_Project_Report.pdf",
    githubUrl: "",
    liveUrl: "",
    article: {
      domain: "Embedded Systems & Motor Control",
      date: "December 2026",
      role: "Team Lead · Embedded Firmware & Control Integration",
      supervision: "Supervised by Mr. B. Dlodlo · NUST Electronics Lab",
      credits: "Built with T. Mugabe, T. Mpofu & T. Mudyanadzo · NUST Electronic Engineering (EEE3106)",
      reportCoverUrl: "/projects/eee3106/report-cover.webp",
      subtitle:
        "Bridging low-voltage embedded control with 400 V three-phase industrial switchgear—automating sector-by-sector irrigation with hardware contactor interlocks, calibrated moisture hysteresis, and non-blocking motor coasting.",
      topics: [
        "Embedded Systems",
        "Industrial Motor Control",
        "Finite State Machines",
        "Sensor Calibration",
        "Circuit Isolation",
      ],
      specs: [
        { label: "Controller", value: "Arduino Uno R3 (ATmega328P)" },
        { label: "Power Stage", value: "400 V 3-Phase Fwd/Rev DOL" },
        { label: "Safety Lockout", value: "10 s Coast + NC Interlocks" },
        { label: "Moisture Span", value: "1022 (Air) → 318 (Water) ADC" },
      ],
      sections: [
        {
          id: "problem",
          navLabel: "Problem & Context",
          kicker: "01 · Problem & Existing Systems",
          title: "Why Affordable Precision Pivot Control Remains Hard",
          paragraphs: [
            "Standard central pivot systems irrigate an entire 360° field uniformly using fixed mechanical timers or manual switchgear. Because soil texture, slope, and drainage vary across a circular field, uniform watering over-saturates low-lying sectors while leaving dry zones under-irrigated. Commercial variable-rate irrigation (VRI) panels solve this with proprietary PLCs, GPS receivers, and individual nozzle solenoid banks, but their capital cost puts them out of reach for small- and medium-scale farms.",
            "On the other end of the spectrum, low-cost academic microcontroller prototypes usually drive small 12 V DC pumps and skip the industrial motor protection needed for real three-phase squirrel-cage induction motors. Energizing Forward and Reverse contactors simultaneously causes a direct phase-to-phase short circuit, and reversing a spinning rotor before standstill subjects windings and gearboxes to severe plugging torque and inrush current.",
          ],
          callouts: [
            {
              title: "Design Goal",
              body: "Build a low-cost, microcontroller-supervised three-sector (120°) controller supporting Automatic and Manual modes that enforces industrial electrical interlocking, calibrated DRY/OPT/WET soil classification, and a non-blocking 10 s spin-down lockout.",
              tone: "info",
            },
          ],
        },
        {
          id: "architecture",
          navLabel: "System Architecture",
          kicker: "02 · Chosen Architecture & Trade-Offs",
          title: "Three Electrically Separated Control Stages",
          paragraphs: [
            "Rather than connecting microcontroller logic directly to mains switchgear, the system is split into three isolated domains: a 5 V DC sensing and control stage (ATmega328P, operator panel, soil moisture probe, and 0.96\" I2C OLED), an opto-isolated 230 V AC contactor control stage with hardware interlocks, and a 400 V three-phase power stage.",
          ],
          figures: [
            {
              src: "/projects/eee3106/block-diagram.webp",
              alt: "Three-stage central pivot irrigation system architecture block diagram",
              caption:
                "Fig 1. Three-stage system architecture separating 5 V DC logic, opto-isolated 230 V AC contactor control, and 400 V three-phase power.",
            },
          ],
          tables: [
            {
              title: "Starter Topology Evaluation: Why Forward/Reverse DOL Was Built",
              headers: ["Criterion", "Forward/Reverse DOL (Built)", "Star-Delta (Reference Schematic)"],
              rows: [
                ["Starting Current", "5–8 × I_FLC (safe for low-power lab motor)", "≈ 1/3 of DOL inrush (for >7.5 kW pumps)"],
                ["Starting Torque", "100% rated torque", "33% rated torque"],
                ["Switchgear Complexity", "2 contactors (K1/K2) + Thermal Overload Relay", "3 contactors + timer (4+ if reversing)"],
                ["Motor Leads", "Standard 3-lead stator connection", "Requires 6-lead stator access"],
              ],
            },
          ],
          equations: [
            {
              label: "Direct-Drive Shaft Overshoot Analysis (Why Sector Buttons Were Latched)",
              latex:
                "N_s = \\frac{120f}{p} = 1500\\text{ RPM}, \\quad N = N_s(1-s) = 1440\\text{ RPM} = 24\\text{ rev/s} \\implies \\omega = 8640^\\circ/\\text{s}",
              note: "For a 4-pole, 50 Hz laboratory induction motor running at ~4% full-load slip.",
            },
            {
              label: "Minimum Angular Travel During Contactor Dropout",
              latex: "\\Delta\\theta = \\omega \\cdot t_{\\text{drop}} = 8640^\\circ/\\text{s} \\times 0.050\\text{ s} = 432^\\circ",
              note: "Even ignoring rotor inertia, 50 ms of contactor dropout carries an un-geared shaft past more than three 120° sectors—ruling out direct shaft switches without a gearbox or VFD. Edge-triggered push buttons emulate the exact boundary pulses a field Hall-effect sensor produces.",
            },
          ],
        },
        {
          id: "hardware",
          navLabel: "Hardware & Interlocks",
          kicker: "03 · Electrical Hardware & Isolation",
          title: "Dual-Layer Motor Safety & Lab Rig Pulse Adaptation",
          paragraphs: [
            "The 400 V AC three-phase supply feeds Forward contactor K1 and Reverse contactor K2 through a 3-pole MCB and a Thermal Overload Relay (TOR), with K2 transposing phases L1 and L3 to reverse stator field rotation. In the 230 V AC control loop, a fuse, latching NC Emergency Stop, and TOR trip contact (95–96 NC) sit upstream of all coils, while cross-wired K1 (21–22 NC) and K2 (21–22 NC) auxiliary contacts guarantee that both contactors can never close together even if firmware hangs or a relay welds shut.",
            "When integrating with the laboratory's pre-wired, hardware-latched DOL bench (which retained 13–14 holding contacts), continuous relay holding would fight the panel's latching circuit. Instead, the 4-channel SRD-05VDC-SL-C opto-isolated relay board was configured to issue sequential 150 ms start/stop pulses across pins D9, A1, D10, and A2, while D8 holds a dedicated opto-isolated pump relay channel. All Active-LOW relay outputs are pre-loaded HIGH before setting OUTPUT mode in setup() to guarantee a silent, fail-safe boot.",
          ],
          figures: [
            {
              src: "/projects/eee3106/dol-power-control.webp",
              alt: "400 V three-phase Forward/Reverse DOL power and 230 V AC latched control schematic",
              caption:
                "Fig 2. 400 V three-phase Forward/Reverse DOL power circuit and 230 V AC cross-interlocked control loop.",
            },
            {
              src: "/projects/eee3106/mcu-schematic.webp",
              alt: "Arduino Uno 5 V DC control and relay interface Proteus schematic",
              caption:
                "Fig 3. 5 V DC Arduino Uno interface showing INPUT_PULLUP panel buttons, 100 µF || 100 nF rail decoupling, OLED bus, and relay headers.",
            },
          ],
          tables: [
            {
              title: "ATmega328P Pin Allocation Summary",
              headers: ["Pin(s)", "Signal", "Mode", "Function"],
              rows: [
                ["D2", "SPDT Mode Switch", "INPUT_PULLUP", "HIGH = Automatic Mode, LOW = Manual Mode"],
                ["D3, D4, D12", "Manual Controls", "INPUT_PULLUP", "Latched FWD, REV, and independent Pump toggles"],
                ["D5, D6, D7", "Sector A / B / C", "INPUT_PULLUP", "Edge-triggered 120° boundary pulses (250 ms debounce)"],
                ["D9, D10, A1, A2", "DOL Pulse Relays", "OUTPUT (Act-LOW)", "150 ms FWD/REV Start & Stop pulses into latched bench"],
                ["D8", "Pump Relay", "OUTPUT (Act-LOW)", "Dedicated irrigation pump channel (paused during coast)"],
                ["D11", "Warning LED", "OUTPUT (Act-HIGH)", "Flashes at 150 ms interval during 10 s spin-down (220 Ω)"],
                ["A0 / A4, A5", "Soil ADC / I2C", "Analog / Hardware I2C", "LM393 moisture probe (0–1023) & SSD1306 OLED (0x3C)"],
              ],
            },
          ],
        },
        {
          id: "firmware",
          navLabel: "Firmware & Sensing",
          kicker: "04 · Embedded Firmware & Moisture Calibration",
          title: "Non-Blocking Finite State Machine & Three-Zone Hysteresis",
          paragraphs: [
            "Blocking delay() calls would freeze operator inputs and telemetry during motor deceleration. Instead, the firmware executes a non-blocking millis()-driven finite state machine across four states (STOPPED, FORWARD, REVERSE, COASTING). Every active stop, reversal, or live mode switch drops both directional relays and the pump immediately, triggers a 10 s COASTING lockout with a live OLED progress bar, and lets the operator cancel or update targetState mid-coast without shortening the deceleration window.",
            "Because the Adafruit_SSD1306 display buffer consumes 1 kB of the ATmega328P's 2 kB SRAM, all static telemetry strings were moved to Flash using the F() macro, and Wire.setWireTimeout(3000, true) was enabled so a loose I2C jumper cannot stall the control loop.",
            "Bench calibration of the resistive moisture probe yielded 1022 ADC counts (~5.00 V) in open air and 318 counts (~1.55 V) halfway submerged in tap water—a 704-count operating span. Nominal DRY/OPT (750) and OPT/WET (500) thresholds were wrapped in a symmetric ±25-count (~±122 mV) software hysteresis deadband to eliminate relay chatter near boundaries. In Automatic Mode, a DRY sector turns the pump ON and oscillates between sector boundaries until moisture reaches OPT; OPT and WET zones turn the pump OFF and advance clockwise.",
          ],
          figures: [
            {
              src: "/projects/eee3106/fsm-flowchart.webp",
              alt: "Non-blocking finite state machine flowchart",
              caption:
                "Fig 4. Non-blocking FSM flow covering mode-transition coasting, DRY sector oscillation, OPT/WET dry-run advance, and Manual override.",
            },
            {
              src: "/projects/eee3106/calibration-curve.webp",
              alt: "Soil moisture probe 10-bit ADC calibration curve with hysteresis bands",
              caption:
                "Fig 5. Empirical ADC response (1022 air → 318 tap water) with DRY, OPT, and WET classification thresholds and ±25-count hysteresis bands.",
            },
          ],
        },
        {
          id: "results",
          navLabel: "Testing & Debugging",
          kicker: "05 · Verification, Debugging & Engineering Findings",
          title: "Bench Telemetry, Real-World Bugs & EMI Root-Cause Analysis",
          paragraphs: [
            "The prototype underwent four verification stages: moisture hysteresis sweeps, cold 5 V FSM logic trials, multimeter NC interlock continuity checks, and live 230 V AC CHINT contactor trials. Eight of nine formal test cases passed in full, with zero overlap between Forward and Reverse drive signals across every reversal and mode transition.",
          ],
          figures: [
            {
              src: "/projects/eee3106/oled-states.jpg",
              alt: "Benchtop hardware showing OLED telemetry across DRY, COAST, WET, and OPT states",
              caption:
                "Fig 6. Live 0.96\" SSD1306 OLED telemetry across active DRY watering, 10 s coasting countdown with warning LED, WET recovery, and OPT sector advance.",
            },
            {
              src: "/projects/eee3106/timing-diagram.webp",
              alt: "Multi-channel digital timing diagram showing zero overlap and 10 s coasting",
              caption:
                "Fig 7. Multi-channel timing trace confirming mutually exclusive K1/K2 pulses, pump pause during coasting, and 150 ms warning LED strobe.",
            },
          ],
          callouts: [
            {
              title: "Bug Caught: 32-Bit Unsigned millis() Underflow on Mode Switch",
              body: "In an early revision, flipping from Manual REVERSE to AUTO bypassed the 10 s lockout and fired K1 immediately. Capturing now = millis() before a 50 ms debounce delay caused coastStartTime to be stamped 50 ms newer than now; unsigned subtraction (now - coastStartTime) wrapped to ~4.29 × 10⁹ ms, instantly satisfying the >= 10000 check. Refreshing now = millis() post-debounce and guarding with now >= coastStartTime permanently resolved the fault.",
              tone: "success",
            },
            {
              title: "Lab Challenge: High-Voltage Radiated EMI Under Loaded Motor Switching",
              body: "Unloaded 230 V AC contactor sequences executed cleanly, but breaking inductive load current on the connected three-phase motor froze the ATmega328P mid-stop-pulse. Adding 100 µF || 100 nF rail decoupling, moving relays to an isolated 5 V power bank, and staggering 150 ms stop pulses eliminated conducted noise, isolating the remaining lockup to radiated EMI coupling into exposed breadboard jumpers and unshielded I2C leads. Next revision: physical controller separation, shielded twisted-pair I2C, RC snubbers across contactor coils/contacts, and a soldered PCB inside a grounded enclosure.",
              tone: "warning",
            },
          ],
        },
      ],
    } satisfies HardwareArticleData,
  },
  {
    id: "eee2206-lm35-monitor",
    category: "hardware" as ProjectCategory,
    title: "Hospital Lab Precision Temperature Monitor",
    thumbnailUrl: "/projects/eee2206/thumbnail.webp",
    gallery: ["/projects/eee2206/thumbnail.webp"],
    shortDesc:
      "Gain-5 non-inverting analog front-end conditioning for an LM35 sensor expanding ATmega328P ADC resolution from ~0.5°C to ~0.097°C with a 45.1°C alarm threshold.",
    longDesc: "",
    techStack: ["LM35", "μA741 Op-Amp", "ATmega328P", "10-Bit ADC", "C++", "Proteus"],
    briefDocUrl: "/docs/EEE2206 Project Group B Final.pdf",
    githubUrl: "",
    liveUrl: "",
    article: {
      domain: "Analog Signal Conditioning",
      date: "May 2026",
      role: "Analog Front-End & Embedded Firmware",
      supervision: "Supervised by Mr. F. Mavunila · NUST Electronics Lab",
      credits: "Built with T. Mugabe, T. Mpofu, T. Mudyanadzo & S. Mlauzi · NUST Electronic Engineering (EEE2206)",
      reportCoverUrl: "/projects/eee2206/report-cover.webp",
      subtitle:
        "Maximizing a 10-bit microcontroller ADC through precision analog signal conditioning to achieve ~0.1°C resolution for medical cold-chain storage monitoring.",
      topics: [
        "Signal Conditioning",
        "Analog Front-End",
        "Embedded Systems",
        "ADC Quantization",
        "Calibration",
      ],
      specs: [
        { label: "Sensor", value: "LM35 (10 mV/°C)" },
        { label: "Amplifier", value: "μA741 (Gain 5, ±9 V)" },
        { label: "Effective Step", value: "0.097°C / ADC Count" },
        { label: "Critical Alarm", value: "≥ 45.1°C (LED + Buzzer)" },
      ],
      sections: [
        {
          id: "problem",
          navLabel: "Problem",
          kicker: "01 · Clinical Problem & ADC Bottleneck",
          title: "Why Raw LM35-to-Arduino Readings Stall at 0.5°C Granularity",
          paragraphs: [
            "Hospital laboratories store pharmaceuticals, reagents, and biological samples inside tightly regulated thermal bands where drifts of a few tenths of a degree signal early compressor failure or poor door seals. Feeding an LM35 (10 mV/°C, spanning only 0–1.0 V across 0–100°C) directly into an Arduino's 5 V 10-bit ADC wastes 80% of the converter's dynamic range.",
            "With a 4.88 mV LSB, any temperature shift smaller than ~0.5°C falls below a single quantization step—hiding gradual excursions around the critical 45.1°C laboratory limit.",
          ],
        },
        {
          id: "conditioning",
          navLabel: "Analog Front-End",
          kicker: "02 · Signal Conditioning Design",
          title: "Linear 0–1 V to 0–5 V Mapping Without Rail Clipping",
          paragraphs: [
            "A non-inverting μA741 amplifier scales the LM35's 0–1.0 V output across the full 0–5.0 V ADC span using a fixed 10 kΩ input resistor and a tuned 40 kΩ feedback network (realized with a 50 kΩ potentiometer). This amplifies sensor sensitivity from 10 mV/°C to 50 mV/°C, stretching every 1°C across 10.24 discrete ADC counts.",
          ],
          equations: [
            {
              label: "Non-Inverting Voltage Gain",
              latex: "A_v = 1 + \\frac{R_f}{R_{in}} = 1 + \\frac{40\\text{ k}\\Omega}{10\\text{ k}\\Omega} = 5",
            },
            {
              label: "Quantization Step & Effective Resolution",
              latex:
                "\\text{LSB} = \\frac{5\\text{ V}}{1024} \\approx 4.88\\text{ mV}, \\quad \\Delta T_{\\text{eff}} = \\frac{4.88\\text{ mV}}{50\\text{ mV}/^\\circ\\text{C}} \\approx 0.097^\\circ\\text{C}",
              note: "Delivers a ~5× resolution improvement over an unconditioned LM35 without upgrading the sensor or MCU.",
            },
          ],
          figures: [
            {
              src: "/projects/eee2206/proteus-gain5.webp",
              alt: "Proteus simulation of gain-5 LM35 signal conditioning stage",
              caption:
                "Fig 1. Proteus validation showing 0.25 V LM35 output at 25°C scaled cleanly through the gain-5 non-inverting stage.",
            },
            {
              src: "/projects/eee2206/full-schematic.webp",
              alt: "Complete hospital temperature monitor Proteus schematic",
              caption:
                "Fig 2. Integrated system schematic combining dual-rail μA741 conditioning, ATmega328P ADC, alert outputs, and direct-driven 7-segment display.",
            },
          ],
        },
        {
          id: "firmware-display",
          navLabel: "Firmware & Display",
          kicker: "03 · Embedded Processing & Output Stage",
          title: "Threshold Alarm Logic & Single-Digit Ticker-Tape Readout",
          paragraphs: [
            "The ATmega328P samples pin A0, converts the 10-bit integer to conditioned voltage, divides out the gain of 5, and subtracts the characterized analog DC offset. Whenever computed temperature reaches or exceeds 45.1°C (≈2.255 V / ADC 462), pins D8 and D9 immediately drive the alert LED and 5 V active buzzer HIGH.",
            "Constrained to a 1-digit common-anode 7-segment display, firmware extracts the units, tenths, and hundredths digits via modulo arithmetic and flashes them sequentially (800 ms per digit with the decimal point lit on the whole number) so technicians can inspect the live conditioned voltage without a serial laptop.",
          ],
          figures: [
            {
              src: "/projects/eee2206/breadboard-alert.webp",
              alt: "Physical breadboard prototype showing active alert state",
              caption:
                "Fig 3. Breadboard prototype triggering visual and audible alerts during a 45.1°C threshold breach test.",
            },
            {
              src: "/projects/eee2206/ticker-display.webp",
              alt: "Sequential 1-digit 7-segment display showing 2.82 V",
              caption:
                "Fig 4. Sequential single-digit 'ticker-tape' voltage visualization displaying 2.82 V across three timed frames.",
            },
          ],
        },
        {
          id: "calibration",
          navLabel: "Calibration & Results",
          kicker: "04 · Hardware Calibration & Engineering Findings",
          title: "Fixing Single-Supply Op-Amp Saturation & DC Offset Drift",
          paragraphs: [
            "Benchmarking the physical breadboard against a reference thermometer and digital multimeter confirmed linear gain across the test range and crisp alarm switching between 45.0°C and 45.1°C.",
          ],
          tables: [
            {
              title: "Physical Hardware Calibration Against Reference Thermometer",
              headers: ["Reference Temp (°C)", "Theoretical Vout (V)", "Measured Vout (V)", "Observed Offset (°C)"],
              rows: [
                ["25.0", "1.250", "1.275", "+0.5"],
                ["30.0", "1.500", "1.520", "+0.4"],
                ["40.0", "2.000", "2.025", "+0.5"],
              ],
            },
          ],
          callouts: [
            {
              title: "Key Hardware Lesson: μA741 Headroom & Offset Trimming",
              body: "Powering the legacy μA741 from a single 5 V USB rail pushed it into output saturation (~2.5–3.0 V error state). Migrating to ±9 V dual bench rails restored full 0–5 V linearity, while subtracting the measured +0.5°C input offset in firmware aligned readings to the reference thermometer. Future revision: swap μA741 for a single-supply rail-to-rail op-amp (e.g. MCP6002) and move to an I2C LCD.",
              tone: "warning",
            },
          ],
        },
      ],
    } satisfies HardwareArticleData,
  },
  {
    id: "eee2256-fm-transmitter",
    category: "hardware" as ProjectCategory,
    title: "Discrete 88–108 MHz FM Transmitter & Dipole Match",
    thumbnailUrl: "/projects/eee2256/thumbnail.webp",
    gallery: ["/projects/eee2256/thumbnail.webp"],
    shortDesc:
      "A 5 V discrete 2N2222 Colpitts-style RF oscillator paired with a Smith-chart L-network matching 50 Ω to a custom 1.5 m half-wave dipole, verified across 20 m.",
    longDesc: "",
    techStack: ["2N2222 BJT", "RF Design", "Smith Chart", "LC Tank", "λ/2 Dipole"],
    briefDocUrl: "/docs/EEE2256 Group L Project.pdf",
    githubUrl: "",
    liveUrl: "",
    article: {
      domain: "RF Electronics & Antennas",
      date: "May 2026",
      role: "RF Oscillator Design & Impedance Matching",
      supervision: "Supervised by Mr. Manganda · NUST Electromagnetics Lab",
      credits: "Built with T. Mugabe, T. Mpofu, T. Mudyanadzo & S. Mlauzi · NUST Electronic Engineering (EEE2256)",
      reportCoverUrl: "/projects/eee2256/report-cover.webp",
      subtitle:
        "Designing, matching, and troubleshooting a discrete VHF FM broadcast stage from DC biasing and LC tank resonance through Smith-chart impedance transformation.",
      topics: [
        "RF Electronics",
        "Electromagnetics",
        "Impedance Matching",
        "Antenna Design",
        "Analog Circuits",
      ],
      specs: [
        { label: "Active Core", value: "2N2222 NPN (fT ≈ 300 MHz)" },
        { label: "Measured Bias", value: "VBE 0.66 V · IC 6.7 mA" },
        { label: "Radiator", value: "1.5 m λ/2 Dipole (~73 Ω)" },
        { label: "Verified Range", value: "20 m Corridor Broadcast" },
      ],
      sections: [
        {
          id: "overview",
          navLabel: "Overview & Biasing",
          kicker: "01 · RF Objective & Oscillator Core",
          title: "Modulating Baseband Audio onto an Unamplified 5 V VHF Carrier",
          paragraphs: [
            "The goal was to design and build a discrete-component FM transmitter operating inside the commercial 87.5–108.0 MHz band and achieving at least 20 m of clear audio transmission into a standard FM receiver using a custom half-wave dipole.",
            "A 2N2222 NPN transistor (fT ≈ 300 MHz) operates in a common-emitter configuration biased by a 39 kΩ / 22 kΩ voltage divider with 100 Ω emitter degeneration. Baseband audio enters through a 50 kΩ volume potentiometer and 47 μF AC coupling capacitor, modulating the transistor's base-emitter junction capacitance to shift carrier frequency while two series 22 pF capacitors (11 pF equivalent) provide Colpitts-style collector-to-emitter feedback.",
          ],
          figures: [
            {
              src: "/projects/eee2256/full-schematic.webp",
              alt: "Full FM radio transmitter circuit schematic",
              caption:
                "Fig 1. Complete discrete FM transmitter schematic from audio input stage through 2N2222 oscillator, LC tank, and low-pass L-match.",
            },
          ],
        },
        {
          id: "rf-design",
          navLabel: "Tank & Smith Chart",
          kicker: "02 · Resonance, Dipole & Smith-Chart Matching",
          title: "Matching a 50 Ω Oscillator Output to a 73 Ω Half-Wave Dipole",
          paragraphs: [
            "Connecting a nominal 50 Ω RF source directly to a 73 Ω resonant half-wave dipole introduces mismatch reflections (elevated VSWR) that waste forward power in an unamplified 5 V circuit. Traversing the normalized load point (1.46 + j0) along constant-conductance and r = 1 circles on a Smith Chart produced a low-pass L-network (series 54 nH air-core coil and parallel 15 pF ceramic capacitor).",
          ],
          equations: [
            {
              label: "Parallel LC Tank Resonance",
              latex:
                "f_r = \\frac{1}{2\\pi\\sqrt{L_1 C_{\\text{tank}}}} = \\frac{1}{2\\pi\\sqrt{100\\text{ nH} \\times 30\\text{ pF}}} \\approx 91.88\\text{ MHz}",
            },
            {
              label: "Half-Wave Dipole Geometry at 100 MHz",
              latex:
                "\\lambda = \\frac{c}{f} = \\frac{3\\times 10^8}{100\\times 10^6} = 3.0\\text{ m} \\implies L_{\\text{dipole}} = \\frac{\\lambda}{2} = 1.5\\text{ m}\\;(2 \\times 0.75\\text{ m})",
            },
            {
              label: "Low-Pass L-Network Matching Equations",
              latex:
                "Q = \\sqrt{\\frac{73}{50}-1} = 0.678, \\quad L_2 = \\frac{Q R_S}{2\\pi f} \\approx 54\\text{ nH}, \\quad C_8 = \\frac{Q}{2\\pi f R_L} \\approx 15\\text{ pF}",
            },
          ],
        },
        {
          id: "rf-results",
          navLabel: "Testing & Troubleshooting",
          kicker: "03 · Benchtop Verification & RF Debugging",
          title: "Compensating for Breadboard Parasitics & Missing Trimmer Caps",
          paragraphs: [
            "DC multimeter verification confirmed active conduction (VC = 5.1 V, VB = 1.33 V, VE = 0.67 V, VBE = 0.66 V, IC = 6.7 mA). Corridor range tests achieved full quieting at 5 m, strong intelligible lock with minor human Line-of-Sight multipath fading at 10 m, polarization-sensitive reception at 15 m, and confirmed target audio reception at 20 m.",
          ],
          figures: [
            {
              src: "/projects/eee2256/breadboard-coil.webp",
              alt: "Close-up of hand-wound AWG 20 air-core coils on breadboard",
              caption:
                "Fig 2. Hand-wound AWG 20 copper air-core inductors (5-turn tank coil and 3-turn matching coil) assembled on the breadboard.",
            },
            {
              src: "/projects/eee2256/dipole-rig.webp",
              alt: "1.5 m copper wire dipole mounted on rigid PVC spine",
              caption:
                "Fig 3. Benchtop test setup with the horizontally polarized 1.5 m copper dipole mounted along a rigid PVC spine.",
            },
          ],
          callouts: [
            {
              title: "Three Real-World VHF Hurdles Solved on the Bench",
              body: "1) With no 2–22 pF trimmer capacitors in stock, frequency locking onto dead air was achieved by mechanically stretching and compressing the hand-wound L1 coil. 2) Hidden capacitance between parallel breadboard strips pulled oscillation below 88 MHz—solved by removing one parallel 15 pF tank capacitor to offset parasitics. 3) Enamel insulation on AWG 20 magnet wire initially yielded 0 V at the collector until terminals were mechanically scraped bare.",
              tone: "success",
            },
          ],
        },
      ],
    } satisfies HardwareArticleData,
  },
  {
    id: "eee2106-traffic-controller",
    category: "hardware" as ProjectCategory,
    title: "Bulawayo 4-Way Multi-Mode Digital Traffic Controller",
    thumbnailUrl: "/projects/eee2106/thumbnail.webp",
    gallery: ["/projects/eee2106/thumbnail.webp"],
    shortDesc:
      "A pure discrete-logic intersection controller (no microcontroller) supporting Normal, Rush Hour, and Emergency priority modes with pedestrian buffers and boundary-gated safe switching.",
    longDesc: "",
    techStack: ["NE555", "74HC163/161", "74HC154", "CMOS Logic", "Proteus"],
    briefDocUrl: "/docs/EEE2106 Group B Project Report.pdf",
    githubUrl: "",
    liveUrl: "",
    article: {
      domain: "Digital Logic Design",
      date: "December 2025",
      role: "Sequential Logic & Safe-Transition Architecture",
      supervision: "Supervised by Mr. F. Mavunila · NUST Digital Electronics Lab",
      credits: "Built with T. Mugabe, T. Mpofu, T. Mudyanadzo & S. Mlauzi · NUST Electronic Engineering (EEE2106)",
      reportCoverUrl: "/projects/eee2106/report-cover.webp",
      subtitle:
        "Designing a standalone, microcontroller-free digital traffic controller with three 4-to-16 decoders, coordinated pedestrian crossing offsets, and XOR-gated safe mode transitions.",
      topics: [
        "Digital Logic Design",
        "Sequential Circuits",
        "Timing Analysis",
        "Hardware Safety",
        "Breadboard Prototyping",
      ],
      specs: [
        { label: "Clock Source", value: "NE555 Astable (5 s Tick)" },
        { label: "Sequencer", value: "4-Bit Synchronous Counter" },
        { label: "Mode Matrix", value: "3× 74HC154 Decoders" },
        { label: "Control Input", value: "2-Bit Remote Code (A1, A0)" },
      ],
      sections: [
        {
          id: "problem",
          navLabel: "Problem & Scope",
          kicker: "01 · Problem & Three-Level Design Brief",
          title: "Standalone Fail-Safe Intersection Control Using Pure Digital Logic",
          paragraphs: [
            "Motivated by a 45-minute rush-hour signal outage at a major Bulawayo intersection, this project engineered a deterministic, microcontroller-free emergency backup controller across three progressive levels: basic 4-way North-South / East-West vehicle sequencing (Level 1), coordinated pedestrian WALK / DON'T WALK crossing phases with 5 s clearance buffers (Level 2), and a 2-bit remote control interface for Normal, Rush Hour, and Emergency overrides (Level 3).",
          ],
        },
        {
          id: "logic-architecture",
          navLabel: "Logic Architecture",
          kicker: "02 · Multi-Decoder Sequential Architecture",
          title: "Timer, Synchronous Counter & Safe-Transition Mode Gating",
          paragraphs: [
            "An astable NE555 timer drives a 4-bit synchronous binary counter whose outputs fan out to three dedicated 74HC154 4-to-16 line decoders—one per operating profile. Combinational enable logic ensures only one decoder drives the intersection at any instant based on inputs A1 and A0.",
            "To prevent hazardous instant Green-to-Red jumps when an operator switches modes mid-cycle, an XOR mode-change detector latches a transition flag and holds the synchronous counter reset until an amber or cycle-end boundary is reached.",
          ],
          equations: [
            {
              label: "NE555 Astable Timing Relationship",
              latex:
                "T_h = 0.693(R_1 + R_2)C_1, \\quad T_l = 0.693 R_2 C_1, \\quad f = \\frac{1}{T_h + T_l}",
              note: "Configured to step the synchronous counter through fixed 5-second timing states.",
            },
          ],
          tables: [
            {
              title: "2-Bit Remote Mode Encoding & Timing Allocations",
              headers: ["A1 A0", "Operating Mode", "Green / Amber / Red", "Safety Behavior"],
              rows: [
                ["00", "Normal Mode", "25 s / 5 s / 30 s", "Default fail-safe mode with 5 s pedestrian buffer"],
                ["01", "Rush Hour Mode", "15 s / 5 s / 20 s", "Shorter cycle reduces queuing without skipping amber"],
                ["10", "N–S Emergency", "45 s priority (N–S)", "Holds E–W red; waits for safe boundary before override"],
                ["11", "E–W Emergency", "45 s priority (E–W)", "Directional inversion logic grants E–W priority"],
              ],
            },
          ],
          figures: [
            {
              src: "/projects/eee2106/proteus-schematic.png",
              alt: "Full Proteus schematic of 4-way multi-mode traffic controller",
              caption:
                "Fig 1. Complete Proteus schematic integrating the 555 clock, synchronous counter, triple 74HC154 decoders, and XOR safe-transition logic.",
            },
            {
              src: "/projects/eee2106/breadboard-ns-green.webp",
              alt: "Multi-breadboard discrete logic hardware prototype",
              caption:
                "Fig 2. Full discrete CMOS logic prototype verified across Normal, Rush Hour, and Emergency transitions on breadboard.",
            },
          ],
        },
        {
          id: "verification",
          navLabel: "Verification",
          kicker: "03 · Simulation & Breadboard Verification",
          title: "Zero Signal Overlap & Verified Safe Mode Transitions",
          paragraphs: [
            "Both Proteus simulation and multi-breadboard hardware assembly verified strict mutual exclusion between North-South and East-West greens, clean 5 s amber transitions, synchronized pedestrian red buffers before and after every vehicular green phase, and boundary-gated resets across every mode switch.",
          ],
        },
      ],
    } satisfies HardwareArticleData,
  }
];
