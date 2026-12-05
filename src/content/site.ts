export const site = {
  name: "Yassa Fouad",
  role: "Full-Stack Developer",
  location: "Cairo, Egypt",
  reach: "Working remotely with teams across the GCC and worldwide",
  email: "yassayassa16@gmail.com",
  phone: "+20 120 316 0430",
  whatsappNumber: "+20 150 707 4279",
  whatsapp: "https://wa.me/201507074279",
  linkedin: "https://linkedin.com/in/yassa-fouad",
  github: "https://github.com/Yassafouad",
  /** Show real client names (MyHotels.SA, ATTC) on client work. */
  showClientNames: true,
  availability: "Available for new projects",
  headline: "I build web apps, desktop apps, online stores and 3D experiences that businesses run on.",
  /** Words that rotate in the hero headline: "I build ___ that businesses run on." */
  buildWords: ["web apps", "desktop apps", "online stores", "3D experiences"],
  /** Projects featured as chips beside the hero portrait. */
  heroShowcase: [
    { slug: "eg-tech", title: "EG TECH", caption: "Running in a real shop", icon: "store" },
    { slug: "neocity", title: "NeoCity", caption: "3D digital twin", icon: "buildings" },
    { slug: "saudi-travel-campaigns", title: "MyHotels.SA & ATTC", caption: "Saudi travel campaigns", icon: "airplane" },
  ],
  subline:
    "Full-stack developer in Cairo, working with startups, agencies and businesses across the GCC and beyond.",
  proof: [
    "10+ shipped projects",
    "2 Saudi travel brands served",
    "4 years teaching & leading dev communities",
    "Speaker — Cairo Dev Summit 2024",
  ],
  /** Static on purpose: the site is fully prerendered. */
  copyrightYear: 2026,
  education:"B.Sc. Computer Science, Modern Academy (2026)",
} as const;
