export type Project = {
  id: string; slug: string; index: string; title: string; kind: string;
  stack: string; stackList: string[]; role: string; year: string;
  note: string; overview: string; built: string[];
  image?: string; liveUrl?: string; liveLabel?: string; monogram?: string;
};

export const projects: Project[] = [
  {
    id: "kairo", slug: "kairo", index: "001", title: "KAIRO",
    kind: "Premium Framer template", stack: "Framer · CMS · Motion",
    stackList: ["Framer", "CMS", "Reusable components", "Motion"],
    role: "Template build — components, CMS, motion", year: "2026",
    note: "A dark, editorial template system built to sell — components, CMS and buyer-editable sections.",
    overview: "KAIRO is a premium agency template for the Framer Marketplace: a dark, editorial system where the craft is the pitch. Every repeated card, row and section is a reusable component with controls, work lives in CMS collections, and a buyer can restyle the whole site without touching code.",
    built: [
      "Full multi-page template — home, studio, work, project detail, services and contact",
      "Reusable components with controls for cards, rows, headings and footer",
      "CMS collections for projects so buyers add work without rebuilding layouts",
      "Motion system with scroll reveals and hover states, kept buyer-editable",
    ],
    image: "/images/kairo.jpg",
    liveUrl: "https://getkairo.framer.website/", liveLabel: "Open live site",
  },
  {
    id: "vino", slug: "vino", index: "002", title: "VINO",
    kind: "Fashion e-commerce template", stack: "Framer · CMS · Commerce",
    stackList: ["Framer", "CMS", "Commerce", "Hover motion"],
    role: "Template build — storefront, CMS, motion", year: "2026",
    note: "A fashion storefront with a quiet luxury rhythm — big type, calm grids, product-first cards.",
    overview: "VINO is a fashion direct-to-consumer template built around one idea: the product is the hero. A muse-reveal hero, calm editorial grids and hover-led browsing carry the store, while collections, arrivals and journal content stay editable through CMS.",
    built: [
      "Cursor-reveal hero as the single signature code moment",
      "Collections, new arrivals, journal and shop sections with hover previews",
      "Product pages with calm, product-first layout and clear buy actions",
      "CMS-driven catalogue so products and stories update without layout work",
    ],
    image: "/images/vino.jpg",
    liveUrl: "https://only-oval-804305.framer.app/", liveLabel: "Open live site",
  },
  {
    id: "velora", slug: "velora-smile", index: "003", title: "VELORA SMILE",
    kind: "Dental clinic template · Free on Marketplace", stack: "Framer · CMS · Booking flow",
    stackList: ["Framer", "CMS", "Booking flow", "Forms"],
    role: "Template build — clinic site, booking flow", year: "2026",
    note: "A warm clinic site that turns nervous visitors into booked appointments.",
    overview: "VELORA Smile is a dental clinic template published free on the Framer Marketplace. It is built for one conversion: a nervous visitor becoming a booked appointment — clear services, calm trust-building sections and a short booking path with no dead ends.",
    built: [
      "Service and treatment sections written for quick scanning",
      "Booking flow with a short form and clear next step",
      "CMS-ready content for doctors, services and clinic updates",
      "Published on the Framer Marketplace as a free remix",
    ],
    image: "/images/velora.jpg",
    liveUrl: "https://www.framer.com/marketplace/templates/velora-smile/",
    liveLabel: "View on Framer Marketplace",
  },
  {
    id: "bonbon", slug: "bon-bon-shop", index: "004", title: "BON BON SHOP",
    kind: "Tea storefront · Client build", stack: "Next.js · TypeScript · Firebase",
    stackList: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase / Firestore"],
    role: "Frontend build — storefront, auth, admin", year: "2026",
    note: "A real storefront with sign-in, admin price editing and live data sync.",
    overview: "Bon Bon Shop is a client storefront for a Dhaka tea and botanicals business, built as a real Next.js and TypeScript project. Customers browse blends and order, the owner signs in to an admin area, edits prices, and changes sync live through Firebase. The link below is the current preview build.",
    built: [
      "Storefront with product listing, categories and blend discovery",
      "Professional sign-in and sign-up with password visibility toggle",
      "Admin area with price editing synced live through Firestore",
      "Typed, component-based codebase the client can grow later",
    ],
    liveUrl: "https://bon-bon-shop-v2.vercel.app", liveLabel: "Open preview build",
    monogram: "B·B",
  },
  {
    id: "bazaar", slug: "agentic-bazaar", index: "005", title: "AGENTIC BAZAAR",
    kind: "Concept build · Not client work", stack: "Next.js · TypeScript · NestJS",
    stackList: ["Next.js", "TypeScript", "NestJS", "Design system"],
    role: "Concept build — frontend and system design", year: "2026",
    note: "An agentic e-commerce concept — 60 products, voice and photo search, buyer and seller flows.",
    overview: "Agentic Bazaar is a concept build, labelled honestly: not client work. It explores what an agent-assisted store feels like — the agent proposes, the human confirms — across a 60-product catalogue with voice and photo search, buyer flows and a seller/admin side. Checkout is mocked; nothing here pretends to be a live business.",
    built: [
      "60-product catalogue with a shared design system",
      "Voice search and photo search entry points",
      "Buyer flows plus seller and admin features",
      "Agent that proposes actions and waits for human confirmation, mock checkout",
    ],
    monogram: "A/B",
  },
];

export const services = [
  { index: "01", title: "Frontend — React / Next.js / TypeScript", body: "Product interfaces and marketing sites written as typed, component-based code. Fast, accessible, and easy for your team to extend.", tags: ["React", "Next.js", "TypeScript", "Tailwind"] },
  { index: "02", title: "Figma to Framer", body: "Your Figma file, rebuilt in Framer pixel-faithful — reusable components, CMS collections and responsive breakpoints done properly.", tags: ["Framer", "CMS", "Components", "SEO"] },
  { index: "03", title: "Motion & 3D sections", body: "One signature moment per page: a WebGL object, a curved work conveyor, scroll choreography. Craft you can feel, without slowing the page down.", tags: ["Three.js", "GSAP", "Lenis", "WebGL"] },
  { index: "04", title: "Start small — one free fix", body: "Not sure yet? Send one broken section. I fix it first, you judge the quality, then we talk about the bigger build.", tags: ["Free fix", "Audit", "Quick win"] },
];

export const experience = [
  { period: "Feb 2024 — Apr 2026", role: "Frontend & Framer Developer", place: "CodeShaper · Dhaka" },
  { period: "Feb 2026 — Nov 2026", role: "Framer Developer", place: "Basecom · Dhaka" },
  { period: "2026 — Now", role: "Independent — templates & client builds", place: "Remote · Worldwide" },
];
