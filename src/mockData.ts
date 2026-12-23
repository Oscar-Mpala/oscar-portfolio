export const initialSiteInfo = {
  email: "oscaranashempala@gmail.com",
  instagram: "https://www.instagram.com/oscarmpala.dev/", // Cleaned up key name!
  linkedin: "https://linkedin.com/in/oscar-mpala-59201528a",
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
    title: "Trade Axis Ecommerce Multi-Vendor Marketplace",
    thumbnailUrl: "/projects/tradeaxis/thumbnail.webp",
    gallery: [
      "/projects/tradeaxis/thumbnail.webp", 
      "/projects/tradeaxis/gallery1.webp", 
      "/projects/tradeaxis/gallery2.webp"  
    ],
    shortDesc: "A multi-vendor e-commerce marketplace featuring localized payment integrations and decentralized vendor management.",
    longDesc: "Trade Axis is a comprehensive multi-vendor e-commerce platform designed to host multiple independent storefronts under one unified brand. The system utilizes Dokan and WooCommerce to empower vendors with individual frontend dashboards for managing inventory, dynamic shipping rules, and order fulfillment. The user interface is fully responsive, built with Elementor and the WoodMart theme. It also features a custom API integration with Paynow to securely process local Zimbabwean payment methods like EcoCash and Zimswitch, complete with automated commission splitting.",
    techStack: ["WordPress", "WooCommerce", "Dokan", "Elementor", "Paynow API", "PHP"],
    briefDocUrl: "/projects/tradeaxis/tradeaxis-report.pdf", 
    githubUrl: "", 
    liveUrl: "https://tradeaxis.store"
  },
  {
  "id": "kova-solar",
  "title": "Kova Solar: Residential Solar Lead-Gen Platform",
  "thumbnailUrl": "/projects/kova-solar/thumbnail.webp",
  "gallery": [
    "/projects/kova-solar/thumbnail.webp",
    "/projects/kova-solar/estimator.webp",
    "/projects/kova-solar/installs-gallery.webp",
    "/projects/kova-solar/quote-handoff.webp"
  ],
  "shortDesc": "A lead-generating website and interactive USD solar sizing tool built to pre-qualify homeowners and turn browsers into ready-to-quote WhatsApp inquiries.",
  "longDesc": "Built to show how service and engineering businesses can turn website visitors into pre-qualified leads, Kova Solar goes beyond a static digital brochure. Instead of asking homeowners to guess technical specs, an interactive sizing engine lets them tap the appliances they want powered during load-shedding—such as borehole pumps, fridges, Starlink, or geysers—to see a realistic inverter, LiFePO4 battery, and solar array recommendation with an estimated USD budget. A transparent breakdown drawer explains the sizing assumptions to build buyer confidence, while a filterable project gallery lets prospects inspect past builds and hardware specs. With one click, the calculated setup attaches straight to the quote form, delivering structured, ready-to-action briefs via WhatsApp or phone. Built with React, TypeScript, and Tailwind CSS, the site features a sticky mobile estimator bar and optimized WebP assets for fast loading on mobile data.",
  "techStack": [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Vite",
    "Lucide Icons"
  ],
  "briefDocUrl": "/projects/kova-solar/kova-solar-brief.pdf",
  "githubUrl": "https://github.com/Oscar-Mpala/kova-solar.git",
  "liveUrl": "https://kovasolar.netlify.app"
},
{
  id: 'calder-motor-works',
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
  techStack: [
    'React',
    'TypeScript',
    'Vite',
    'Tailwind CSS',
    'Lucide React',
  ],
  briefDocUrl: '/docs/calder-motor-works-brief.pdf',
  githubUrl: 'https://github.com/oscaranashempala/calder-motor-works',
  liveUrl: 'https://caldermotorworks.vercel.app',
},

{
  id: 'nola-and-bloom',
  title: 'Nola & Bloom — Event Styling & Booking Studio',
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
    title: "Crest Commercial: Regional Real Estate Directory",
    thumbnailUrl: "/projects/crest-commercial/thumbnail.webp", 
    gallery: [
      "/projects/crest-commercial/thumbnail.webp",
      "/projects/crest-commercial/gallery-1.webp", 
      "/projects/crest-commercial/gallery-2.webp"      
    ],
    shortDesc: "A premium, high-performance commercial real estate and logistics directory built for the SADC regional market.",
    longDesc: "Crest Commercial is a bespoke frontend application designed for a luxury commercial property brokerage. Built entirely with React and Tailwind CSS, the UI embodies a 'Silent Authority' aesthetic—relying on crisp typography, custom 4:3 cinematic image ratios, and complex responsive margins rather than heavy colors. The architecture features full multi-page routing via React Router and a modular component structure. It was specifically engineered to showcase complex state management (filtering mock property data) while maintaining pixel-perfect mobile responsiveness and flawless z-index handling for overlapping UI elements.",
    techStack: ["React", "Tailwind CSS", "React Router", "Lucide Icons", "Vite"],
    briefDocUrl: "/projects/crest-commercial/crest-commercial-brief.pdf", 
    githubUrl: "https://github.com/Oscar-Mpala/crest-commercial.git", 
    liveUrl: "https://crestcommercial.netlify.app" 
  },
  {
  "id": "smart-closet-manager",
  "title": "Smart Closet Manager",
  "thumbnailUrl": "/projects/closet-app/thumbnail.webp",
  "gallery": [
    "/projects/closet-app/thumbnail.webp",
    "/projects/closet-app/dashboard.webp",
    "/projects/closet-app/canvas-builder.webp",
    "/projects/closet-app/calendar-sync.webp",
  ],
  "shortDesc": "An offline-first progressive web app for personal wardrobe management, featuring algorithmic outfit generation and seamless cloud synchronization.",
  "longDesc": "This is a custom-built, offline-first Progressive Web App designed to completely digitize personal wardrobe management. Engineered with React and Tailwind CSS, the UI embraces a highly responsive, minimalist 'glassmorphism' aesthetic that keeps clothing photography as the focal point through strict 1:1 aspect ratios. Under the hood, it leverages Dexie.js for lightning-fast local IndexedDB storage, paired with a custom Firebase syncing engine that utilizes 'tombstone' logic for flawless offline-to-online data resolution. Core features include a smart algorithmic outfit generator, interactive calendar logging, and automated laundry state tracking.",
  "techStack": [
    "React",
    "Tailwind CSS",
    "Dexie.js",
    "Firebase",
    "Vite",
    "Lucide Icons"
  ],
  "briefDocUrl": "/projects/closet-app/smart-closet-brief.pdf",
  "githubUrl": "https://github.com/Oscar-Mpala/closet-management-web-app.git",
  "liveUrl": "https://closetmanager.netlify.app"
  },
  {
    id: "harrison-vance",
    title: "Harrison & Vance Legal: Corporate Landing Page",
    thumbnailUrl: "/projects/hv-lawfirm/thumbnail.webp",
    gallery: [
      "/projects/hv-lawfirm/thumbnail.webp",
      "/projects/hv-lawfirm/gallery-1.webp",
      "/projects/hv-lawfirm/gallery-2.webp"
    ],
    shortDesc: "A high-converting, corporate lead-generation landing page built to establish immense trust and convert visitors into qualified legal clients.",
    longDesc: "Harrison & Vance is a premium, minimalist front-end web application engineered for elite corporate service providers. Built using Next.js and Tailwind CSS, the architecture prioritizes blazing-fast page load speeds, flawless mobile responsiveness, and high-impact SEO metrics. The design features a high-contrast dark navy header section, dynamic service grids, interactive floating trust metrics, and a strictly validated confidential case evaluation form designed to maximize lead conversion.",
    techStack: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Lucide React"],
    briefDocUrl: "", 
    githubUrl: "https://github.com/Oscar-Mpala/harrisonvance-law-landingpage.git", 
    liveUrl: "https://harrisonvance.netlify.app"
  },
  {
    id: "zenith",
    title: "ZENITH — Premium Mechanical Keyboard E-Commerce",
    thumbnailUrl: "/projects/zenith/thumbnail.webp",
    gallery: [
      "/projects/zenith/thumbnail.webp",
      "/projects/zenith/gallery-1.webp",
      "/projects/zenith/gallery-2.webp"
    ],
    shortDesc: "A premium, highly stylized niche e-commerce storefront for custom mechanical keyboards.",
    longDesc: "ZENITH is a sleek, dark-theme e-commerce frontend tailored for mechanical keyboard enthusiasts. It features a responsive product gallery showcasing curated hardware like the Portal-65 Gasket Kit and Cyberpunk Laser Keycaps. The application utilizes the React Context API for robust shopping cart state management, alongside Tailwind CSS for its premium grid and flexbox layouts. It includes simulated checkout processes, dynamic filtering, and strict form validation to ensure a seamless premium shopping experience.",
    techStack: ["React", "Tailwind CSS", "Context API", "Lucide React"],
    briefDocUrl: "/projects/zenith/zenith-brief.pdf",
    githubUrl: "https://github.com/Oscar-Mpala/zenith-mechanical-keyboards-ecommerce.git", 
    liveUrl: "" 
  },
  {
    id: "proflow",
    title: "ProFlow Enterprise (Project Management Tool)",
    thumbnailUrl: "/projects/proflow/thumbnail.webp",
    gallery: [
      "/projects/proflow/thumbnail.webp",
      "/projects/proflow/dashboard.webp"
    ],
    shortDesc: "A clean, enterprise-grade drag-and-drop Kanban board for project management.",
    longDesc: "ProFlow Enterprise is a robust project management tool built with a professional, highly accessible design language. It features a fully functional drag-and-drop interface utilizing React and @dnd-kit, allowing users to effortlessly move tasks between 'To Do', 'In Progress', and 'Done' states. The application strictly adheres to a clean enterprise aesthetic using Tailwind CSS utility classes, completely avoiding flashy trends in favor of functional clarity. It also includes custom hooks for localStorage state persistence to ensure task data remains intact across browser sessions.",
    techStack: ["React", "Tailwind CSS", "@dnd-kit", "localStorage"],
    briefDocUrl: "/projects/proflow/proflow-brief.pdf",
    githubUrl: "", 
    liveUrl: "" 
  }
];