import userImage from "@/assets/user-image.jpeg";
import profileImg from "@/assets/profile-img.png";

export const profile = {
  name: "Syaiful Anwar",
  shortName: "Syaiful",
  role: "Senior Frontend Engineer",
  headline: "Building resilient, high-craft web & mobile interfaces.",
  subheadline:
    "7+ years engineering production frontend systems — from mission-critical payment flows at DANA Indonesia to agile full-stack products for enterprise and startups.",
  location: "Jakarta, Indonesia",
  timezone: "WIB (UTC+7)",
  availability: "Available for Senior/Lead roles & select freelance projects",
  email: "ipung.anwar1@gmail.com",
  resumeUrl: "/syaiful-anwar.pdf",
  avatar: profileImg,
  portrait: userImage,
  socials: {
    github: "https://github.com/ipunganwar",
    linkedin: "https://www.linkedin.com/in/syaiful-anwar-06a5aba7/",
  },
};

export const highlights = [
  { value: "7+", label: "Years Experience" },
  { value: "4 yrs", label: "At DANA Indonesia" },
  { value: "15+", label: "Production Apps Shipped" },
  { value: "Web & Mobile", label: "React · Next · Vue · RN" },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend Core",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "React Native",
    ],
  },
  {
    category: "Styling & UI Craft",
    items: [
      "Tailwind CSS",
      "shadcn/ui",
      "Motion / Framer",
      "Styled Components",
      "Figma",
      "Design Systems",
    ],
  },
  {
    category: "State, Data & Backend",
    items: [
      "Redux",
      "Pinia / Vuex",
      "Zod",
      "Node.js",
      "Express.js",
      "GraphQL",
      "REST APIs",
    ],
  },
  {
    category: "Infrastructure & Tooling",
    items: [
      "Vite & Webpack",
      "Docker",
      "Jenkins CI/CD",
      "Git",
      "Firebase",
      "MongoDB",
      "PostgreSQL",
    ],
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  clientOrDivision?: string;
  period: string;
  type: "Full-time" | "Contract / Project";
  summary: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
}

export const experienceData: ExperienceItem[] = [
  {
    id: "hermes-sinarmas",
    role: "Senior Frontend Developer",
    company: "PT Hermes Solusi Integrasi",
    clientOrDivision: "Sinarmas MSIG Insurance",
    period: "Sep 2024 — Mar 2025",
    type: "Contract / Project",
    summary:
      "Engineered modern insurance web portals with strict form validation, accessible UI components, and modular Next.js architecture.",
    highlights: [
      "Built type-safe policy and customer workflows using Next.js, shadcn/ui, and Zod schema validation.",
      "Standardized reusable Tailwind UI primitives to accelerate feature delivery across enterprise modules.",
    ],
    stack: ["Next.js", "Tailwind CSS", "shadcn/ui", "Zod", "JavaScript"],
  },
  {
    id: "multi-integra-lrt",
    role: "Full-Stack Developer",
    company: "PT Multi Integra Digital",
    clientOrDivision: "LRT Jakarta (KAI) — People Counting",
    period: "Jan 2024 — Aug 2024",
    type: "Contract / Project",
    summary:
      "Delivered an end-to-end passenger analytics and people-counting dashboard for LRT Jakarta operations.",
    highlights: [
      "Architected both the Next.js operational dashboard and Node.js/Express backend APIs.",
      "Implemented validated reporting interfaces with shadcn/ui and Zod for reliable transit monitoring.",
    ],
    stack: ["Next.js", "Node.js", "Express.js", "Tailwind CSS", "shadcn/ui", "Zod"],
  },
  {
    id: "multi-integra-lms",
    role: "Senior Frontend Developer",
    company: "PT Multi Integra Digital",
    clientOrDivision: "Kementerian Pedesaan — LMS",
    period: "Nov 2023 — Nov 2024",
    type: "Contract / Project",
    summary:
      "Built a national Learning Management System (LMS) web platform serving Ministry of Villages training programs.",
    highlights: [
      "Developed course, assessment, and administration views with Vue.js, Pinia state management, and Tailwind CSS.",
      "Integrated automated CI/CD pipelines with Jenkins and strict client-side validation using Zod.",
    ],
    stack: ["Vue.js", "Pinia", "Tailwind CSS", "Zod", "Jenkins"],
  },
  {
    id: "dana-indonesia",
    role: "Senior Frontend Engineer",
    company: "DANA Indonesia (PT Espay Debit Indonesia Koe)",
    clientOrDivision: "Payment Division",
    period: "Nov 2019 — Nov 2023",
    type: "Full-time",
    featured: true,
    summary:
      "Core senior frontend engineer in the Payment Division at one of Indonesia's largest digital wallets, shipping secure, high-traffic web and mobile web payment experiences.",
    highlights: [
      "Integrated frontend payment flows across multiple payment gateways with high reliability and security standards.",
      "Collaborated across product, UX/UI, and backend squads to translate complex fintech specs into responsive, cross-browser interfaces.",
      "Drove frontend performance optimization, code reviews, and agile delivery across React and Vue codebases.",
    ],
    stack: ["React", "Vue.js", "Tailwind CSS", "Styled Components", "Jenkins", "REST APIs"],
  },
  {
    id: "volantis",
    role: "Frontend Engineer",
    company: "Volantis Technology",
    clientOrDivision: "AI & Data Platform",
    period: "Jan 2019 — Jul 2019",
    type: "Full-time",
    summary:
      "Built data-driven web interfaces for an enterprise AI and machine learning analytics startup.",
    highlights: [
      "Implemented responsive dashboards and asynchronous REST API integrations with React and Redux.",
      "Partnered with designers to establish consistent component styling via Styled Components.",
    ],
    stack: ["React", "Redux", "Styled Components", "JavaScript"],
  },
  {
    id: "kotakmakan",
    role: "Full-Stack Engineer",
    company: "KotakMakan",
    period: "Feb 2018 — Jan 2019",
    type: "Full-time",
    summary:
      "Owned end-to-end mobile and backend features in a 5-person product engineering team.",
    highlights: [
      "Built cross-platform mobile features with React Native and GraphQL.",
      "Developed scalable Node.js, Express, and MongoDB backend services with third-party API integrations.",
    ],
    stack: ["React Native", "GraphQL", "Node.js", "Express", "MongoDB"],
  },
];

export const educationData = [
  {
    program: "Full-Stack Web Development Bootcamp",
    institution: "Hacktiv8 — Jakarta, Indonesia",
    year: "2018",
  },
  {
    program: "Diploma in Informatics Management",
    institution: "Bina Sarana Informatika — Jakarta, Indonesia",
    year: "2015",
  },
];

export type ProjectCategory = "All" | "Web App" | "Mobile" | "UI / Motion";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  liveUrl?: string;
  featured?: boolean;
  year: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "ai-interviewer",
    title: "AI Mock Interviewer",
    category: "Web App",
    tagline: "Real-time voice AI technical interview coach powered by Gemini & Vapi.",
    description:
      "An interactive mock interview platform that conducts live voice-based technical interviews, evaluates candidate answers with Gemini, and generates structured feedback reports.",
    highlights: [
      "Real-time conversational voice agent integration via Vapi SDK",
      "Automated interview question generation & scoring powered by Gemini AI",
      "Authentication, session persistence, and feedback history stored in Firebase",
    ],
    stack: ["Next.js", "Gemini AI", "Vapi", "Firebase", "Tailwind CSS"],
    image: "/robot.png",
    liveUrl: "https://ai-mock-interview-virid.vercel.app/",
    featured: true,
    year: "2025",
  },
  {
    id: "banking-dashboard",
    title: "Horizon Banking Dashboard",
    category: "Web App",
    tagline: "Multi-bank fintech dashboard with real-time accounts & transfers.",
    description:
      "A modern financial management platform enabling users to connect multiple bank accounts, monitor live transaction histories, analyze spending categories, and initiate peer-to-peer transfers.",
    highlights: [
      "Secure bank account linking and balance aggregation via Plaid",
      "Simulated ACH funds transfer workflows powered by Dwolla",
      "Session auth and database persistence backed by Appwrite",
    ],
    stack: ["Next.js", "Tailwind CSS", "Plaid", "Dwolla", "Appwrite"],
    image: "/work-3.png",
    liveUrl: "https://bank-dashboard-plum.vercel.app/",
    featured: true,
    year: "2024",
  },
  {
    id: "yoom-video",
    title: "Yoom — Video Conferencing",
    category: "Web App",
    tagline: "Full-featured real-time video meetings, scheduling & recordings.",
    description:
      "A Zoom-inspired web conferencing application supporting instant rooms, scheduled meetings, screen sharing, participant controls, and cloud recording playback.",
    highlights: [
      "Low-latency video rooms with mute, layout switching, and screen share",
      "Personal meeting rooms and upcoming/previous meeting management",
      "Responsive layout engineered with Next.js and Tailwind CSS",
    ],
    stack: ["Next.js", "Tailwind CSS", "TypeScript", "Stream"],
    image: "/work-yoom.png",
    liveUrl: "https://nextjs-stream-example.vercel.app/",
    year: "2024",
  },
  {
    id: "game-awards",
    title: "Awwwards Gaming Showcase",
    category: "UI / Motion",
    tagline: "High-impact interactive landing experience with scroll choreography.",
    description:
      "An expressive gaming showcase inspired by Awwwards-winning studio sites, featuring fluid video transitions, bent-card hover physics, and scroll-synchronized typography.",
    highlights: [
      "60fps interactive clip-path and perspective hover animations",
      "Seamless video hero transitions and ambient audio toggle",
      "Built with React, Vite, and Tailwind CSS",
    ],
    stack: ["React", "Tailwind CSS", "Vite", "Motion"],
    image: "/awward.png",
    liveUrl: "https://awwardss-eta.vercel.app/",
    year: "2024",
  },
  {
    id: "movie-app",
    title: "CinePulse Mobile App",
    category: "Mobile",
    tagline: "Cross-platform React Native movie discovery and watchlist experience.",
    description:
      "A sleek mobile application for browsing trending films, searching titles in real time, viewing cast & ratings, and bookmarking favorites on iOS and Android.",
    highlights: [
      "Native-feel navigation and smooth list virtualization in React Native",
      "Debounced search with dynamic trending rankings",
      "Consistent mobile design system styled with NativeWind / Tailwind",
    ],
    stack: ["React Native", "Tailwind CSS", "REST API"],
    image: "/movie_app.png",
    year: "2024",
  },
  {
    id: "parallax-design",
    title: "Parallax Editorial Experience",
    category: "UI / Motion",
    tagline: "Layered depth-scrolling web experiment focused on visual storytelling.",
    description:
      "A lightweight parallax web showcase exploring multi-layer scroll depth, clean visual pacing, and pure CSS/HTML layout performance without heavy runtime overhead.",
    highlights: [
      "Multi-plane depth scrolling with smooth visual transitions",
      "Minimal bundle footprint with crisp responsive typography",
    ],
    stack: ["React", "HTML", "CSS"],
    image: "/work-0.png",
    liveUrl: "https://react-parallax-example.vercel.app/",
    year: "2023",
  },
  {
    id: "uiux-design-system",
    title: "Product UI/UX Explorations",
    category: "UI / Motion",
    tagline: "Component libraries, wireframes, and interface prototypes in Figma.",
    description:
      "A curated set of interface explorations, mobile flows, and reusable design tokens created to bridge design intent and production frontend engineering.",
    highlights: [
      "Tokenized color, spacing, and typography scales for light/dark themes",
      "Interactive clickable prototypes ready for developer handoff",
    ],
    stack: ["Figma", "Design Systems", "Prototyping"],
    image: "/work-4.png",
    year: "2023",
  },
];

export interface CapabilityItem {
  id: string;
  icon: "code" | "smartphone" | "layers" | "gauge";
  title: string;
  description: string;
  deliverables: string[];
}

export const capabilitiesData: CapabilityItem[] = [
  {
    id: "frontend-architecture",
    icon: "code",
    title: "Frontend Engineering & Architecture",
    description:
      "Scalable React, Next.js, and Vue.js applications engineered for maintainability, type safety, and clean API integration.",
    deliverables: [
      "Next.js / React / Vue SPAs & SSR apps",
      "Payment & enterprise dashboard workflows",
      "Type-safe forms, state & API architecture",
    ],
  },
  {
    id: "design-systems",
    icon: "layers",
    title: "Design Systems & UI Craft",
    description:
      "Translating Figma concepts into pixel-accurate, accessible component libraries with fluid micro-interactions and dark/light parity.",
    deliverables: [
      "Reusable Tailwind & shadcn/ui component kits",
      "Responsive, WCAG-conscious interfaces",
      "Purposeful motion & interactive polish",
    ],
  },
  {
    id: "mobile-apps",
    icon: "smartphone",
    title: "Cross-Platform Mobile Apps",
    description:
      "Production-ready iOS and Android apps built with React Native, sharing patterns and speed with modern web engineering.",
    deliverables: [
      "React Native apps from MVP to production",
      "REST & GraphQL backend integrations",
      "Smooth navigation & native UX patterns",
    ],
  },
  {
    id: "performance-consulting",
    icon: "gauge",
    title: "Performance, Audits & Full-Stack Delivery",
    description:
      "Auditing slow frontends, tightening Core Web Vitals, and shipping end-to-end features with Node.js, Express, and modern databases.",
    deliverables: [
      "Core Web Vitals & bundle optimization",
      "Node.js / Express / Firebase integrations",
      "Technical consulting & code reviews",
    ],
  },
];
