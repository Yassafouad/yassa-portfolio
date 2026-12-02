import type { Service } from "./types";

export const services: Service[] = [
  {
    title: "Landing pages & marketing sites",
    icon: "browser",
    blurb: "Fast, bilingual-ready pages built to turn visits into bookings, calls and WhatsApp chats.",
    audiences: ["clients", "partners"],
  },
  {
    title: "E-commerce",
    icon: "cart",
    blurb: "Storefronts with real checkout, inventory and order flows, using Next.js, Supabase and Stripe.",
    audiences: ["clients", "companies"],
  },
  {
    title: "Dashboards & internal tools",
    icon: "chart",
    blurb: "Admin panels, reports and back-office tools your team actually enjoys using.",
    audiences: ["clients", "companies", "partners"],
  },
  {
    title: "Desktop apps",
    icon: "desktop",
    blurb: "Offline-first Windows apps with Electron and SQLite, from POS to inventory and reporting.",
    audiences: ["clients", "companies"],
  },
  {
    title: "3D & interactive web",
    icon: "cube",
    blurb: "Product configurators, digital twins and immersive experiences with Three.js and GSAP.",
    audiences: ["companies", "partners"],
  },
  {
    title: "Full-stack MVPs",
    icon: "rocket",
    blurb: "From idea to a working product: API, database, auth, payments and a polished front end.",
    audiences: ["clients", "companies", "partners"],
  },
];

export const processSteps = [
  { title: "Discover", text: "We pin down the goal, the users and what success looks like." },
  { title: "Design", text: "Structure, flows and visuals agreed before a line of production code." },
  { title: "Build", text: "Short iterations with a live preview link you can check any time." },
  { title: "Launch & support", text: "Deploy, measure, fix and improve after go-live." },
] as const;
